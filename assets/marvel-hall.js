// Metres. The screen lies in the XY plane, +Z points towards the back row.
// Light is path traced offline (scripts/bake-marvel-light.mjs) into one atlas
// with four independent channels: house lamps, wall accents, screen, step LEDs.
const {sin, cos, abs, min, max, hypot, floor, ceil, sqrt, sign, PI} = Math
const clamp = (n, lo, hi) => max(lo, min(n, hi))
const mix = (a, b, t) => a+(b-a)*t
const ease = t => t*t*(3-2*t)
const screenSize = () => ({width:13.48,top:8.98})
const rows = [5, 6.9, 8.8, 10.7, 12.6, 14.5]
const sides = [-1, 1]
const pitch = 1.9, rise = .36, tread = .62, aisle = 1.02, flank = 6
const rear = 19.2, ceiling = 9.35, wallFace = 8.32, shell = 8.92
// Front edge of platform i. Platform 0 is the front floor, the last is the rear concourse.
const edge = i => rows[0]-1.2+pitch*i
const tier = z => clamp(floor((z-edge(0))/pitch+1e-6),0,rows.length)

// Real step heights for feet, and the smooth ramp a walker's body follows.
function ground(x,z) {
  const i=tier(z), step=i<rows.length && z>=edge(i+1)-tread && (abs(x)<aisle || abs(x)>flank)
  return rise*(i+(step ? .5 : 0))
}
function footing(z) {
  const i=tier(z)
  return rise*(i+(i<rows.length ? ease(clamp((z-edge(i)-1.1)/.8,0,1)) : 0))
}
const spawn = () => ({x:0,z:15.9,seat:null,sit:0,zoom:0,yaw:0,tilt:0,facing:0,step:0,gait:0})

// Physical seats only. These coordinates never reserve a Watch Party seat.
const seats=rows.flatMap((z,row)=>Array.from({length:10},(_,i)=>({
  id:'ABCDEF'[row]+String(i+1).padStart(2,'0'), row,
  x:sign(i-4.5)*(1.5+.9*(abs(i-4.5)-.5)), z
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
    const base=seat.row*rise
    for(const [z,lo,hi,r] of [[seat.z+.27,.40,1.26,.17],[seat.z-.10,.24,.54,.38]]){
      let near=.05,far=depth
      const center=[seat.x,base+(lo+hi)/2,z], half=[.42,(hi-lo)/2,r]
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
  const blocked = (x,z) => abs(x) > .72 && abs(x) < 5.9 &&
    rows.some(row => abs(z-row) < .76)
  // Never trap a walker who somehow starts inside a row.
  const stuck = blocked(p.x,p.z)
  const steps = max(1, ceil(hypot(dx,dz)/.08))
  let distance = 0
  for (let i=0; i<steps; i++) {
    const x = clamp(p.x+dx/steps,-7.85,7.85)
    const z = clamp(p.z+dz/steps,1.15,18.6)
    const ox = p.x, oz = p.z
    if (stuck || !blocked(x,p.z)) p.x=x
    if (stuck || !blocked(p.x,z)) p.z=z
    distance += hypot(p.x-ox,p.z-oz)
  }
  return distance
}

// ---------------------------------------------------------------- geometry
// Surface kinds. The vertex shader looks up their finish; 0 is the screen cutout.
const PAINT=1, CARPET=2, FABRIC=3, LEATHER=4, METAL=5, WOOD=6, TEXTILE=7
const LAMP=8, ACCENT=9, STEP=10, PRINT=11, SKIN=12, HAIR=13, SHIRT=14, DENIM=15, TRIM=16
const atlas={size:1024,tile:102,columns:5,x:0,y:412}

function sculptor(coarse=false) {
  const at=[],normals=[],paint=[],chart=[],index=[],charts=[]
  let count=0
  function vertex(p,n,color,kind,bone,s,t) {
    at.push(p[0],p[1],p[2]);normals.push(n[0],n[1],n[2],bone)
    paint.push(color>>16&255,color>>8&255,color&255,kind);chart.push(s,t)
    return count++
  }
  const less=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]]
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
  const unit=v=>{const l=hypot(...v)||1;return [v[0]/l,v[1]/l,v[2]/l]}
  // Corners run counter-clockwise seen from the lit side: a→b is U, a→d is V.
  function quad(a,b,c,d,color,kind=PAINT,density=15,bone=0) {
    const u=less(b,a),v=less(d,a),n=unit(cross(u,v)),i=count
    vertex(a,n,color,kind,bone,0,0);vertex(b,n,color,kind,bone,1,0)
    vertex(c,n,color,kind,bone,1,1);vertex(d,n,color,kind,bone,0,1)
    index.push(i,i+1,i+2,i,i+2,i+3)
    if(density)charts.push({i,n:4,w:clamp(ceil(hypot(...u)*density)+1,2,400),h:clamp(ceil(hypot(...v)*density)+1,2,400),quad:true})
    return i
  }
  // faces: t top, b bottom, f towards +z, n towards -z, l towards -x, r towards +x
  function box(x,y,z,w,h,d,color,kind=PAINT,faces='tfnlr',density=8,bone=0) {
    const l=x-w/2,r=x+w/2,b=y-h/2,t=y+h/2,n=z-d/2,f=z+d/2
    const put={
      f:[[l,b,f],[r,b,f],[r,t,f],[l,t,f]],n:[[r,b,n],[l,b,n],[l,t,n],[r,t,n]],
      t:[[l,t,f],[r,t,f],[r,t,n],[l,t,n]],b:[[l,b,n],[r,b,n],[r,b,f],[l,b,f]],
      r:[[r,b,f],[r,b,n],[r,t,n],[r,t,f]],l:[[l,b,n],[l,b,f],[l,t,f],[l,t,n]]}
    for(const k of faces)quad(...put[k],color,kind,density,bone)
  }
  // Loft elliptical rings [height, rx, rz, z offset, bone], optionally squared
  // for upholstery. Both detail levels share the same lightmap chart.
  function loft(rings,color,{n=16,power=1,place=(x,y,z)=>[x,y,z],kind=PAINT,density=0,bone=0}={}) {
    const curve=t=>power===1?t:sign(t)*abs(t)**power
    let run=0
    const full=rings.map((r,i)=>{
      const q=rings[i-1]
      if(q)run+=hypot(r[0]-q[0],max(abs(r[1]-q[1]),abs(r[2]-q[2]),abs((r[3]||0)-(q[3]||0))))
      return {r,t:run}
    })
    const kept=coarse&&full.length>4?full.filter((_,i)=>i%2===0||i===full.length-1):full
    const m=coarse?max(5,ceil(n/2)):n, first=count, grid=[]
    for(const {r,t} of kept)for(let i=0;i<=m;i++){
      const a=i*2*PI/m
      const p=place(curve(cos(a))*r[1],r[0],(r[3]||0)+curve(sin(a))*r[2])
      grid.push(p);vertex(p,[0,0,0],color,kind,r[4]??bone,i/m,run?t/run:0)
    }
    // Area weighted normals, merged across the seam and at closed ends.
    const sum=grid.map(()=>[0,0,0]),w=m+1
    const add=(i,j,k)=>{
      const f=cross(less(grid[j],grid[i]),less(grid[k],grid[i]))
      for(const q of [i,j,k])for(let c=0;c<3;c++)sum[q][c]+=f[c]
    }
    for(let j=1;j<kept.length;j++)for(let i=1;i<=m;i++){
      const a=(j-1)*w+i-1,b=a+1,c=j*w+i,d=c-1
      add(a,b,c);add(a,c,d)
      index.push(first+a,first+b,first+c,first+a,first+c,first+d)
    }
    let outward=0
    kept.forEach(({r},j)=>{
      const row=sum.slice(j*w,j*w+w), closed=r[1]<1e-6
      const merge=closed?row.reduce((a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]]):null
      const seam=[0,1,2].map(c=>row[0][c]+row[m][c]), middle=[0,1,2].map(c=>grid.slice(j*w,j*w+m).reduce((s,p)=>s+p[c],0)/m)
      for(let i=0;i<=m;i++){
        const v=unit(merge||(i%m?row[i]:seam)), q=j*w+i
        sum[q]=v
        if(!closed)outward+=(grid[q][0]-middle[0])*v[0]+(grid[q][1]-middle[1])*v[1]+(grid[q][2]-middle[2])*v[2]
      }
    })
    const flip=outward<0?-1:1
    sum.forEach((v,q)=>{for(let c=0;c<3;c++)normals[(first+q)*4+c]=v[c]*flip})
    if(density){
      const wide=max(...rings.map(r=>r[1]+r[2]))*PI
      charts.push({i:first,n:grid.length,w:clamp(ceil(wide*density),4,atlas.tile),h:clamp(ceil(run*density),3,atlas.tile)})
    }
  }
  // Shelf-pack the lightmap charts. Deterministic, so the baker and the
  // renderer agree on every texel without shipping any coordinates.
  function pack(regions,size) {
    const shelves=regions.map(([x,y,w,h])=>({x,y,right:x+w,bottom:y+h,left:x,line:0}))
    for(const c of charts.slice().sort((a,b)=>b.h-a.h||b.w-a.w||a.i-b.i)){
      const s=shelves.find(s=>{
        if(s.x+c.w<=s.right&&c.h<=s.line&&s.y+c.h<=s.bottom)return true
        if(s.left+c.w>s.right||s.y+s.line+c.h>s.bottom)return false
        s.y+=s.line;s.line=c.h;s.x=s.left
        return true
      })
      if(!s)throw Error('Lightmap atlas is full')
      c.x=s.x;c.y=s.y;s.x+=c.w
      for(let i=c.i;i<c.i+c.n;i++){
        chart[2*i]=(c.x+.5+chart[2*i]*(c.w-1))/size
        chart[2*i+1]=(c.y+.5+chart[2*i+1]*(c.h-1))/size
      }
    }
  }
  function finish() {
    const bytes=new ArrayBuffer(count*24),f=new Float32Array(bytes),u8=new Uint8Array(bytes),i8=new Int8Array(bytes),u16=new Uint16Array(bytes)
    for(let i=0;i<count;i++){
      for(let c=0;c<3;c++){f[6*i+c]=at[3*i+c];i8[24*i+16+c]=Math.round(normals[4*i+c]*127)}
      for(let c=0;c<4;c++)u8[24*i+12+c]=paint[4*i+c]
      i8[24*i+19]=Math.round(normals[4*i+3]*8)
      for(let c=0;c<2;c++)u16[12*i+10+c]=Math.round(clamp(chart[2*i+c],0,1)*65535)
    }
    return {count,vertices:u8,index:new Uint16Array(index),at,normals,paint,chart,charts}
  }
  return {quad,box,loft,vertex,pack,finish,setChart:(i,uv)=>uv.forEach((t,k)=>{chart[2*i+k]=t})}
}

// One premium recliner, facing the screen: tufted back, side bolsters, pillow,
// hard shell and the armrest shared with the neighbour nearer the aisle.
function armrest(loft,x,place) {
  const at=(u,v,w)=>place(x+u,v,w)
  loft([[.02,.05,.30],[.10,.055,.33],[.58,.055,.34],[.60,.05,.33]],0x1d1d22,{n:12,power:.35,place:at,kind:TEXTILE,density:22})
  loft([[.595,.066,.345],[.615,.078,.362],[.655,.078,.362],[.678,.062,.345],[.682,0,0]],0x5a1a23,{n:14,power:.42,place:at,kind:LEATHER,density:26})
  loft([[.676,.046,.046],[.690,.046,.046],[.690,.037,.037],[.655,.034,.034],[.655,0,0]],0x8d7a66,{n:12,place:(u,v,w)=>at(u,v,w-.25),kind:METAL,density:22})
}
function seatModel(coarse) {
  const s=sculptor(coarse),{loft}=s,red=0x7c1823,deep=0x69151f,shellColor=0x25252b
  loft([[0,.25,.22],[.03,.26,.24],[.25,.26,.24],[.28,.24,.22]],0x151518,{n:12,power:.3,density:20})
  loft([[.255,.28,.29],[.275,.335,.355],[.33,.352,.38],[.42,.352,.378],[.47,.338,.36],[.497,.30,.318],[.508,.22,.23],[.512,0,0]],red,
    {n:24,power:.4,place:(x,y,z)=>[x,y-.018*max(0,z+.05)/.35,z-.10],kind:LEATHER,density:34})
  // Horizontal channels are modelled so they catch the light of the film.
  const tufts=[[.455,.19,.03,.17],[.465,.262,.066,.17]]
  for(let k=0;k<4;k++)for(const [t,r] of [[.12,.070],[.5,.092],[.88,.070]])
    tufts.push([.47+(k+t)*.128,.27,r,.172+(k+t)*.0275])
  tufts.push([.99,.262,.058,.285],[1.0,0,0,.285])
  loft(tufts,red,{n:20,power:.42,kind:LEATHER,density:34})
  for(const side of sides)loft([[.45,.03,.07,.12],[.475,.058,.115,.115],[.62,.062,.125,.13],[.86,.06,.115,.19],[1.0,.052,.095,.235],[1.05,.028,.05,.255],[1.055,0,0,.255]],deep,
    {n:12,power:.62,place:(x,y,z)=>[side*.305+x,y,z],kind:LEATHER,density:24})
  loft([[1.0,.18,.03,.262],[1.012,.25,.072,.262],[1.06,.283,.096,.262],[1.13,.287,.10,.275],[1.19,.27,.085,.285],[1.222,.21,.05,.292],[1.23,0,0,.295]],red,
    {n:20,power:.5,kind:LEATHER,density:30})
  loft([[.24,.30,.03,.26],[.28,.345,.05,.265],[.60,.362,.055,.285],[1.0,.35,.052,.355],[1.16,.30,.042,.382],[1.205,.22,.024,.386],[1.21,0,0,.386]],shellColor,
    {n:20,power:.4,kind:TEXTILE,density:22})
  armrest(loft,-.45,(x,y,z)=>[x,y,z])
  s.pack([[0,0,atlas.tile,atlas.tile]],atlas.size)
  return s.finish()
}

// The half of the auditorium with x >= 0. A mirrored instance draws the rest,
// so both walls, floors and rows share one lightmap.
const lampSpots=[2.2,5.4], bays=8, bay=2.4
function roomModel() {
  const s=sculptor(),{quad,box,loft}=s,n=rows.length
  const rug=0x3d2a31,wool=0x3a3b43,black=0x131316,bronze=0xa07a4e
  const level=(x0,x1,z0,z1,y,kind=CARPET,color=rug,density=17)=>{
    const i=quad([x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0],color,kind,density)
    if(kind===CARPET)floors.push({i,x0,x1,z0,z1,y})
  }
  const riser=(x0,x1,z,y0,y1)=>quad([x1,y0,z],[x0,y0,z],[x0,y1,z],[x1,y1,z],0x33252b,CARPET,17)
  const floors=[]
  // Stadium floor: one flat platform per row, half steps in every aisle.
  level(0,shell,-.3,edge(1)-tread,0)
  level(aisle,flank,edge(1)-tread,edge(1),0)
  for(let i=1;i<n;i++){
    const h=i*rise
    level(aisle,flank,edge(i),edge(i+1),h)
    for(const [a,b] of [[0,aisle],[flank,shell]])level(a,b,edge(i),edge(i+1)-tread,h)
  }
  for(let i=0;i<n;i++){
    const h=i*rise,z=edge(i+1)
    riser(aisle,flank,z,h,h+rise)
    for(const [a,b] of [[0,aisle],[flank,shell]]){
      level(a,b,z-tread,z,h+rise/2)
      riser(a,b,z-tread,h,h+rise/2);riser(a,b,z,h+rise/2,h+rise)
      // Recessed LED under each nosing, with a slim metal edge.
      for(const [zz,y] of [[z-tread,h+rise/2],[z,h+rise]]){
        const w=b-a-.04,x=a?(a+b)/2:w/2
        box(x,y-.004,zz+.012,w,.012,.036,0x7d6a55,METAL,'tn',6)
        box(x,y-.020,zz-.006,w,.010,.010,0xffb066,STEP,'n',0)
      }
    }
    // Side faces where an aisle step stands above the seating platform.
    quad([aisle,h,z],[aisle,h,z-tread],[aisle,h+rise/2,z-tread],[aisle,h+rise/2,z],0x33252b,CARPET,17)
    quad([flank,h,z-tread],[flank,h,z],[flank,h+rise/2,z],[flank,h+rise/2,z-tread],0x33252b,CARPET,17)
    // Outer armrest of the last seat in the row.
    armrest(loft,rows.length?5.55:0,(x,y,zz)=>[x,y+h,zz+rows[i]])
  }
  level(0,shell,edge(n),rear,n*rise)
  // Raked acoustic panels. Each hides a light slot that washes the next one.
  for(let i=0;i<bays;i++){
    const z0=i*bay,z1=z0+bay,base=footing(clamp(z0+.8,0,rear)),x0=wallFace,x1=wallFace+.46
    const low=max(0,base-.4)
    quad([x0,low,z0],[x1,low,z1],[x1,8.62,z1],[x0,8.62,z0],wool,FABRIC,17)
    quad([shell,low,z0],[x0,low,z0],[x0,8.62,z0],[shell,8.62,z0],0x202228,PAINT,6)
    box(x0+.006,(low+8.62)/2,z0+.012,.022,8.62-low,.03,bronze,METAL,'lnf',5)
    box(x0+.30,(base+.5+8.3)/2,z0-.012,.045,7.8-base,.012,0xffc48a,ACCENT,'n',0)
    // Surround loudspeakers, angled down towards the seats.
    if(i%2===1)for(const [a,b,c,d,color,kind] of [
      [[7.98,base+4.2,z0+1.42],[7.98,base+4.2,z0+1.0],[8.08,base+4.78,z0+1.0],[8.08,base+4.78,z0+1.42],0x101012,TEXTILE],
      [[8.08,base+4.78,z0+1.0],[8.6,base+4.78,z0+1.0],[8.6,base+4.78,z0+1.42],[8.08,base+4.78,z0+1.42],0x19191c,PAINT],
      [[7.98,base+4.2,z0+1.42],[8.08,base+4.78,z0+1.42],[8.6,base+4.78,z0+1.42],[8.6,base+4.1,z0+1.42],0x19191c,PAINT],
      [[8.6,base+4.1,z0+1.0],[8.6,base+4.78,z0+1.0],[8.08,base+4.78,z0+1.0],[7.98,base+4.2,z0+1.0],0x19191c,PAINT],
      [[8.6,base+4.1,z0+1.42],[8.6,base+4.1,z0+1.0],[7.98,base+4.2,z0+1.0],[7.98,base+4.2,z0+1.42],0x19191c,PAINT]
    ])quad(a,d,c,b,color,kind,18)
  }
  // Slim handrail that follows the side steps.
  const rail=[]
  const railAt=z=>rise*min(n,(z-edge(0))/pitch)+.94
  for(const z of [edge(0)+.4,edge(3),edge(n),edge(n)+.7])rail.push([z,.019,.019])
  loft(rail,0x9a8468,{n:8,kind:METAL,density:10,place:(x,z,w)=>[8.12+x,railAt(z)+w,z]})
  for(let i=0;i<=n;i++){const z=edge(i)+.55;box(8.23,railAt(z)-.03,z,.22,.022,.022,0x9a8468,METAL,'tbfn',6)}
  // Dark ceiling, floating absorber rafts with recessed lamps and a light cove.
  quad([0,ceiling,-.3],[shell,ceiling,-.3],[shell,ceiling,rear],[0,ceiling,rear],0x1c1c20,PAINT,6)
  for(let i=0;i<bays;i++){
    const z=1.2+bay*i
    box(3.45,9.07,z,6.9,.10,1.92,0x2b2b31,FABRIC,'bfn',9)
    box(6.905,9.07,z,.012,.10,1.92,0x2b2b31,PAINT,'r',6)
    for(const x of lampSpots){
      loft([[9.021,.098,.098],[9.012,.098,.098],[9.012,.076,.076]],0x3b332b,{n:12,place:(u,y,w)=>[x+u,y,z+w],kind:METAL})
      loft([[9.016,.077,.077],[9.016,0,0]],0xffe2b8,{n:12,place:(u,y,w)=>[x+u,y,z+w],kind:LAMP})
    }
  }
  box((7.35+shell)/2,8.86,(rear-.3)/2,shell-7.35,.48,rear+.3,0x222226,PAINT,'bl',8)
  box(7.40,9.12,(rear-.3)/2,.05,.03,rear-.6,0xffbd80,ACCENT,'t',0)
  // Matte masking around the picture, set forward of a softly lit wall.
  const {width,top}=screenSize(),w=width/2,h=top-9*w/8
  quad([0,0,-.3],[shell,0,-.3],[shell,ceiling,-.3],[0,ceiling,-.3],0x24242a,FABRIC,11)
  const frame=.17
  box((w+frame/2),(top+h)/2,-.05,frame,top-h+2*frame,.16,0x09090b,PAINT,'flr',8)
  box(w/2,top+frame/2,-.05,w,frame,.16,0x09090b,PAINT,'ftb',8)
  box(w/2,h-frame/2,-.05,w,frame,.16,0x09090b,PAINT,'ftb',8)
  box(w+frame+.012,(top+h)/2,-.15,.012,top-h+.1,.03,0xffb277,ACCENT,'r',0)
  box(w/2,h-frame-.012,-.15,w,.012,.03,0xffb277,ACCENT,'b',0)
  quad([0,h,0],[w,h,0],[w,top,0],[0,top,0],0,0,0)
  // Lobby wall: flush double doors, wainscot, projection booth window.
  const deck=n*rise,back=(x0,x1,y0,y1,z,color,kind,density=13)=>quad([x1,y0,z],[x0,y0,z],[x0,y1,z],[x1,y1,z],color,kind,density)
  back(0,shell,deck,ceiling,rear,0x33353e,FABRIC)
  box(3.6,deck+1.42,rear-.05,2.62,2.84,.12,0x5b4a3a,METAL,'nlrt',10)
  for(const k of sides){
    box(3.6+k*.62,deck+1.36,rear-.13,1.21,2.70,.06,0x4a3227,WOOD,'nlr',16)
    box(3.6+k*.24,deck+1.55,rear-.166,.13,1.15,.012,0x0c0f14,METAL,'n',12)
    box(3.6+k*.20,deck+1.02,rear-.20,.035,.46,.035,0xb9a388,METAL,'nlrt',10)
  }
  box(.62,7.35,rear-.05,.95,.62,.10,0x111114,PAINT,'nlrtb',10)
  box(.62,7.35,rear-.105,.80,.47,.012,0x15181f,METAL,'n',10)
  for(const [x0,x1] of [[.12,2.1],[5.1,8.2]])box((x0+x1)/2,deck+.62,rear-.045,x1-x0,1.24,.09,0x4a3227,WOOD,'ntlr',14)
  s.pack([[0,0,1024,atlas.y],[atlas.tile*atlas.columns,atlas.y,1024-atlas.tile*atlas.columns,1024-atlas.y]],atlas.size)
  return {...s.finish(),floors}
}

// Lettering is not mirrored, so it is a small mesh of its own.
function signModel() {
  const s=sculptor(),deck=rows.length*rise
  const plate=(corners,u0,u1,v0,v1)=>{
    const i=s.quad(...corners,0xffffff,PRINT,0)
    ;[[u0,v0],[u1,v0],[u1,v1],[u0,v1]].forEach((uv,k)=>s.setChart(i+k,uv))
  }
  for(const side of sides){
    const x=side*3.6,y=deck+3.02,z=rear-.12
    plate([[x+.36,y,z],[x-.36,y,z],[x-.36,y+.2,z],[x+.36,y+.2,z]],0,.5,.02,.23)
    rows.forEach((row,i)=>{
      const u=.5+i/12,a=side*.985,h=i*rise+.40,zz=row-.02
      plate([[a,h,zz-side*.06],[a,h,zz+side*.06],[a,h+.12,zz+side*.06],[a,h+.12,zz-side*.06]],u+.004,u+1/12-.004,.02,.23)
    })
  }
  return s.finish()
}

// ------------------------------------------------------------------ viewers
// Bind pose: standing, arms down, facing -Z. The fraction of a bone number
// blends towards the next bone, so elbows, knees and wrists bend smoothly.
const CHEST=0,HEAD=1,ARM=[2,5],LEG=[8,11],BONES=14
const hipAt=.93,kneeAt=.505,ankleAt=.085,shoulderAt=1.405,elbowAt=1.13,wristAt=.885,hipX=.086,armX=.192
function joint(parent,x,y,z,angle=0,lean=0) {
  const ca=cos(angle),sa=sin(angle)
  return (u,v,w)=>parent(x+u+lean*v,y+v*ca-w*sa,z+w*ca+v*sa)
}
function viewerModel(coarse) {
  const s=sculptor(coarse)
  const piece=(frame,profile,color,n=10,power=1,kind=SHIRT,bone=CHEST)=>s.loft(profile,color,{n,power,place:frame,kind,bone})
  const patch=(frame,color,a,b,c,d,kind=TRIM,bone=HEAD)=>s.quad(frame(...a),frame(...b),frame(...c),frame(...d),color,kind,0,bone)
  const body=(x,y,z)=>[x,y,z], white=0xffffff
  // T-shirt with natural waist and shoulder line, neck rib and hem.
  piece(body,[[.875,.168,.118],[.885,.172,.122],[.95,.166,.116],[1.03,.160,.111],[1.12,.168,.114],[1.22,.182,.121,-.004],
    [1.31,.196,.120,-.006],[1.365,.200,.104],[1.40,.186,.090],[1.428,.150,.080],[1.452,.104,.076],[1.464,.074,.072]],white,20,.78)
  piece(body,[[.868,.166,.117],[.876,.1735,.1235],[.892,.1735,.1235]],0xb8b8b8,20,.78)
  piece(body,[[1.440,.104,.074],[1.462,.080,.073,-.002],[1.472,.070,.067,-.003],[1.455,.060,.060]],0xb0b0b0,14)
  piece(body,[[.80,.06,.06],[.835,.125,.095],[.90,.158,.112],[.98,.152,.108]],white,14,.8,DENIM)
  piece(body,[[1.43,.060,.060],[1.49,.053,.054,-.004],[1.56,.052,.056,-.012]],0xe6dcd6,12,1,SKIN,.4)
  // Head, scaled to a natural seven and a half heads of height.
  const head=(x,y,z)=>[x*.9,1.49+(y-.045)*.9,z*.9-.022], skin=white, shade=0xdfc4b8
  const hp=(frame,profile,color,n,power=1,kind=SKIN)=>piece(frame,profile,color,n,power,kind,HEAD)
  hp(head,[[.067,0,0,-.068],[.074,.036,.046,-.064],[.094,.065,.073,-.037],
    [.125,.086,.096,-.017],[.151,.097,.107,-.009],[.179,.097,.108,-.004],
    [.203,.099,.112,-.005],[.249,.097,.108],[.29,.06,.083],[.31,0,0]],skin,20,.86)
  hp(head,[[.133,0,0,-.119],[.139,.016,.011,-.117],[.147,.0115,.018,-.12],
    [.16,.0085,.012,-.115],[.192,.007,.006,-.111]],0xf6ddd3,8)
  for(const side of sides) {
    const f=(x,y,z)=>head(x*side,y,z)
    hp(joint(f,.099,.153,.001,0,.1),[[-.031,0,0],[-.02,.013,.014],[.012,.018,.022],[.03,.009,.015],[.032,0,0]],shade,8)
    patch(f,0xf4ece4,[.019,.175,-.1135],[.038,.168,-.1115],[.061,.178,-.0985],[.038,.183,-.1115])
    const eye=joint(f,.038,.176,-.111)
    hp(eye,[[-.008,0,0],[-.005,.007,.004],[.003,.008,.005],[.008,.005,.003]],0x2b1c1e,8,1,TRIM)
    patch(eye,0xffffff,[-.004,.002,-.006],[0,.002,-.006],[0,.006,-.006],[-.004,.006,-.006])
    patch(f,0x3a2526,[.018,.174,-.1145],[.038,.181,-.1165],[.041,.186,-.1145],[.029,.183,-.1145])
    patch(f,0x3a2526,[.038,.181,-.1165],[.061,.176,-.0995],[.066,.18,-.0975],[.041,.186,-.1145])
    patch(f,white,[.016,.195,-.1185],[.047,.2,-.1125],[.051,.21,-.1095],[.019,.205,-.1185],HAIR)
    patch(f,white,[.047,.2,-.1125],[.074,.196,-.0895],[.065,.204,-.0985],[.051,.21,-.1095],HAIR)
    patch(f,0xb56a60,[0,.103,-.1165],[.019,.106,-.1115],[.03,.113,-.1105],[0,.112,-.1185])
    patch(f,0x7c4240,[0,.109,-.1195],[.022,.11,-.1145],[.032,.115,-.1095],[0,.113,-.1195])
    hp(joint(head,side*.092,.2,-.041,0,-side*.08),[[-.042,.006,.008],[-.012,.013,.025],[.052,.016,.044],[.085,0,0]],0xd8d8d8,8,1,HAIR)
  }
  hp(head,[[.099,.052,.038,.048],[.124,.08,.053,.046],[.169,.102,.086,.032],[.213,.113,.11,.01],[.247,.115,.13,-.003],
    [.29,.099,.109],[.323,.063,.076],[.337,0,0]],0xe8e8e8,18,.87,HAIR)
  hp(joint(head,.008,.28,-.057,0,.48),[[-.047,0,0,-.048],[-.026,.084,.063,-.021],
    [.008,.11,.083],[.046,.092,.067,.009],[.065,.051,.047,.016],[.072,0,0,.028]],white,14,.86,HAIR)
  for(let i=0;i<4;i++)hp(joint(head,-.082+.036*i,.27,-.125+.005*abs(i-2),0,.64),
    [[-.054+.009*i,0,0],[-.012,.028,.021],[.023,.034,.028,.008],[.051,.024,.019,.043],[.069,0,0,.078]],i%2?white:0xf2f2f2,8,1,HAIR)
  sides.forEach((side,k)=>{
    const a=ARM[k],l=LEG[k]
    const arm=(x,y,z)=>[side*armX+x,y,z]
    piece(arm,[[1.30,.047,.050,0,a],[1.20,.044,.046,0,a],[1.165,.041,.043,0,a+.12],[1.13,.040,.042,.002,a+.5],[1.095,.041,.043,0,a+.88],
      [1.05,.041,.044,0,a+1],[.97,.034,.037,0,a+1],[.90,.026,.030,0,a+1],[.87,.024,.030,0,a+1.6]],white,12,1,SKIN)
    piece(arm,[[1.205,.058,.064],[1.212,.060,.067],[1.29,.056,.066],[1.35,.050,.062],[1.385,.040,.052],[1.408,.022,.034],[1.414,0,0]],white,14,.92,SHIRT,a)
    piece(arm,[[1.205,.0600,.0670],[1.222,.0608,.0680]],0x9c2730,14,.92,TRIM,a)
    // Relaxed mitten hand with separate fingers at close range.
    piece(arm,[[.80,.013,.034,-.002],[.825,.016,.040,-.002],[.86,.017,.037,0],[.885,.022,.029,0]],white,8,.8,SKIN,a+2)
    for(let i=0;i<4&&!coarse;i++)piece(joint(arm,-side*.004,.812,-.028+.0185*i,.10,side*.10),
      [[-.074+.007*abs(1.4-i),0,0],[-.066+.007*abs(1.4-i),.0075,.0075],[-.03,.0085,.0088],[.004,.0095,.0095]],white,6,1,SKIN,a+2)
    if(!coarse)piece(joint(arm,-side*.010,.852,-.034,.42),[[-.058,0,0],[-.05,.008,.009],[-.02,.010,.011],[.012,.012,.012]],white,6,1,SKIN,a+2)
    if(side<0){
      piece(arm,[[.897,.030,.034],[.921,.031,.036]],0x16171c,12,1,TRIM,a+1)
      piece(joint(arm,-.032,.909,0),[[-.02,.006,.019],[.02,.006,.019]],0x7d828e,8,.5,TRIM,a+1)
    }
    const leg=(x,y,z)=>[side*hipX+x,y,z]
    piece(leg,[[.985,.050,.060,.004,l],[.95,.078,.092,.004,l],[.87,.084,.098,.003,l],[.74,.076,.086,0,l],[.60,.063,.069,0,l],[.545,.060,.065,-.002,l+.15],
      [.505,.059,.064,-.003,l+.5],[.465,.057,.063,0,l+.85],[.38,.058,.068,.008,l+1],[.25,.052,.060,.006,l+1],[.13,.049,.056,.002,l+1],[.085,.052,.062,-.002,l+1]],white,14,.9,DENIM)
    piece(leg,[[.082,.050,.060,-.002],[.080,.054,.064,-.002],[.100,.053,.062,-.001]],0xbcbcbc,14,.9,DENIM,l+1)
    const shoe=(x,y,z)=>[side*hipX+x,y,z], f=l+2
    piece(shoe,[[0,0,0,-.05],[0,.046,.128,-.05],[.012,.050,.133,-.05],[.030,.050,.133,-.05]],0xe6e2dc,14,.7,TRIM,f)
    piece(shoe,[[.030,.049,.131,-.05],[.052,.048,.124,-.045],[.078,.047,.092,-.018],[.115,.044,.062,.006],[.12,0,0,.006]],0x1d212b,14,.7,TRIM,f)
    if(!coarse){
      piece(shoe,[[.031,.0505,.070,-.115],[.052,.049,.062,-.112],[.068,.034,.046,-.100],[.070,0,0,-.095]],0x363b4a,12,.8,TRIM,f)
      for(let i=0;i<3;i++)patch(shoe,0xe9e5df,[-.026,.073+.011*i,-.092+.018*i],[.026,.073+.011*i,-.092+.018*i],[.025,.078+.011*i,-.084+.018*i],[-.025,.078+.011*i,-.084+.018*i],TRIM,f)
    }
  })
  return s.finish()
}

// Rigid transforms as three rows of four, composed parent first.
const compose=(a,b)=>{
  const m=new Array(12)
  for(let r=0;r<3;r++){
    const [x,y,z,w]=[a[4*r],a[4*r+1],a[4*r+2],a[4*r+3]]
    for(let c=0;c<4;c++)m[4*r+c]=x*b[c]+y*b[4+c]+z*b[8+c]+(c===3?w:0)
  }
  return m
}
// Rotate about a bind pose pivot: pitch swings limbs forward, roll outward, yaw twists.
function hinge(parent,x,y,z,pitch=0,roll=0,yaw=0,dx=0,dy=0,dz=0) {
  const cp=cos(pitch),sp=sin(pitch),cr=cos(roll),sr=sin(roll),cy=cos(yaw),sy=sin(yaw)
  const r=[cy*cr-sy*sp*sr,-cy*sr-sy*sp*cr,-sy*cp, cp*sr,cp*cr,-sp, sy*cr+cy*sp*sr,-sy*sr+cy*sp*cr,cy*cp]
  const m=[]
  ;[x+dx,y+dy,z+dz].forEach((t,i)=>m.push(r[3*i],r[3*i+1],r[3*i+2],t-r[3*i]*x-r[3*i+1]*y-r[3*i+2]*z))
  return parent?compose(parent,m):m
}
// Two-link leg. Returns hip and knee angles that place the ankle exactly.
function bendLeg(dy,dz) {
  const a=hipAt-kneeAt,b=kneeAt-ankleAt,d=clamp(hypot(dy,dz),.22,(a+b)*.9995)
  const hip=Math.acos(clamp((a*a+d*d-b*b)/(2*a*d),-1,1)),knee=Math.acos(clamp((a*a+b*b-d*d)/(2*a*b),-1,1))
  return [Math.atan2(-dz,-dy)+hip,knee-PI]
}
const strideRate=4.19, reachStep=PI/strideRate/2
function poseViewer(p,out=new Float32Array(BONES*12)) {
  const t=ease(clamp(p.sit??(p.seat?1:0),0,1)),g=p.gait*(1-t),phase=p.step
  const c=cos(p.facing),s=sin(p.facing),base=footing(p.z)
  const floorY=mix(base,ground(p.x,p.z),t)
  // Hips dip as the feet part and settle into the cushion when seated.
  const dip=g*(.022+.018*cos(2*phase)),hipY=mix(hipAt-.012-dip,.635,t)
  const lean=mix(.05*g,-.15,t),sway=.014*g*sin(phase)
  const root=[c,0,-s,p.x+s*0, 0,1,0,floorY, s,0,c,p.z+.17*t]
  const chest=hinge(root,0,hipAt,0,-lean,0,.07*g*sin(phase),sway,hipY-hipAt,0)
  const bones=new Array(BONES)
  bones[CHEST]=chest
  bones[HEAD]=hinge(chest,0,1.50,-.01,lean*.9+.03*t,0,-.06*g*sin(phase))
  sides.forEach((side,k)=>{
    const swing=-side*sin(phase)*g, a=ARM[k], l=LEG[k]
    const upper=hinge(chest,side*armX,shoulderAt,0,mix(.04+.44*swing,.08,t),side*mix(.07,.29,t))
    const fore=hinge(upper,side*armX,elbowAt,0,mix(.20+.26*g+.20*max(0,swing)*g,1.17,t),side*mix(-.03,-.58,t))
    bones[a]=upper;bones[a+1]=fore;bones[a+2]=hinge(fore,side*armX,wristAt,0,mix(.08,-.12,t),side*mix(-.05,.05,t))
    // The support foot stays planted on the real step; the other swings through.
    const cycle=((phase/(2*PI)+(side>0?.5:0))%1+1)%1
    let z=0,lift=0,h=ground(p.x,p.z)-floorY
    if(g>0){
      const step=reachStep*g, level=d=>ground(p.x+s*d,p.z-c*d)-floorY
      if(cycle<.5){z=mix(-step,step,cycle*2);h=level(-z)}
      else{
        const q=cycle*2-1,from=level(-step),to=level(step),e=ease(q)
        z=mix(step,-step,e);h=mix(from,to,e);lift=sin(PI*q)*(.085*g+.5*abs(to-from))
      }
      h=mix(ground(p.x,p.z)-floorY,h,g)
    }
    z=mix(z,-.50,t);h=mix(h,0,t)
    const toe=g*(cycle>=.5?.45*sin(PI*(cycle*2-1))*(cycle<.75?-1:.5):0)
    const [hip,knee]=bendLeg(h+lift+ankleAt-hipY,z)
    const thigh=hinge(root,side*hipX,hipAt,0,hip,side*.05*t,0,sway,hipY-hipAt,0)
    const shin=hinge(thigh,side*hipX,kneeAt,0,knee,-side*.03*t)
    bones[l]=thigh;bones[l+1]=shin;bones[l+2]=hinge(shin,side*hipX,ankleAt,0,-hip-knee+toe)
  })
  bones.forEach((m,i)=>out.set(m,12*i))
  return out
}
// Skin, hair, shirt, trousers. Friends get a stable look from their id.
const looks=[[0xf4b292,0x35262a,0x2a2d38,0x3a4560],[0xd99a74,0x1d1719,0x47201f,0x2a2c33],[0xf0bfa0,0x5a3a26,0x23402f,0x454b57],
  [0xb77953,0x171214,0x26344f,0x30333c],[0xeab08e,0x6b4a2f,0x3b2a49,0x2c3a55],[0xc98a63,0x241a1a,0x4a4a50,0x23262e]]
function lookOf(p) {
  if(!p.remote)return looks[0]
  let h=0
  for(const c of String(p.id))h=(Math.imul(h,31)+c.charCodeAt(0))>>>0
  return looks[1+h%(looks.length-1)]
}

// One tiny, shared print sheet: the app's Marvel wordmark, exit sign and row letters.
function printSheet() {
  const tile=document.createElement('canvas')
  tile.width=512;tile.height=256
  const ctx=tile.getContext('2d')
  ctx.save();ctx.scale(2,2)
  ctx.fillStyle='#ed1d24';ctx.fillRect(0,8,123,48)
  ctx.save();ctx.translate(0,8);ctx.scale(123/1000,48/402.473)
  ctx.translate(215.19,86.608);ctx.fillStyle='#fff'
  ctx.fill(new Path2D("M631.063,7.184v-61.603H459.644l-28.191,205.803L403.557-54.418H341.74l6.925,54.915 c-7.14-14.068-32.449-54.915-88.146-54.915c-0.367-0.024-61.901,0-61.901,0l-0.237,299.974L153.324-54.418l-80.959-0.047 L25.753,256.349L25.777-54.42h-77.483l-27.933,174.585l-27.208-174.583h-77.508v337.906h61.036V120.618l27.764,162.866h32.449 l27.374-162.866v162.866H81.935l7.14-51.995h47.374l7.116,51.995l115.521,0.071h0.094v-0.071h0.072h0.072V173.799l14.162-2.063 l29.319,111.819h0.072h59.61h0.07l-0.024-0.071h0.106h0.072l-38.475-131.057c19.498-14.422,41.513-51.047,35.654-86.084V66.32 c0.07,0.474,36.316,217.38,36.316,217.38l71.065-0.216L515.83-22.8v306.285h115.236v-60.773h-54.7v-77.496h54.7V83.518h-54.7 V7.184H631.063z M96.265,177.905l16.758-144.461l17.4,144.461H96.265z M273.684,111.201c-4.697,2.278-9.595,3.417-14.363,3.417 V5.927c0.083,0,0.179-0.022,0.297-0.022c4.78-0.024,40.419,1.446,40.419,53.774C300.037,87.052,287.916,104.299,273.684,111.201 M754.044,222.665v60.772H641.63V-54.465h60.526v277.13H754.044z"));ctx.restore()
  ctx.fillStyle='#f5f5f5';ctx.fillRect(128,8,128,2);ctx.fillRect(128,54,128,2)
  ctx.font='700 48px Arial, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.fillText('STUDIOS',192,33,122)
  ctx.restore()
  ctx.fillStyle='#0c3b22';ctx.fillRect(0,192,256,64)
  ctx.fillStyle='#dffbe9';ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.font='700 40px Arial, sans-serif';ctx.fillText('LỐI RA  ➜',128,225,236)
  ctx.fillStyle='#17130f';ctx.fillRect(256,192,256,64);ctx.fillStyle='#ffdca6';ctx.font='700 46px Arial, sans-serif'
  rows.forEach((_,i)=>ctx.fillText('ABCDEF'[i],256+(i+.5)*512/12,226))
  return tile
}

// Tiling material detail, synthesised once: carpet pile, woven cloth, leather
// pebble and soft fibre noise in the four channels of one mipmapped texture.
function grainSheet(size=256) {
  const data=new Uint8Array(size*size*4)
  let seed=7
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  // Smooth noise over the whole tile, n cells wide.
  const noise=n=>{
    const v=Float32Array.from({length:n*n},random),out=new Float64Array(size*size)
    for(let y=0,i=0;y<size;y++)for(let x=0;x<size;x++){
      const fx=x*n/size,fy=y*n/size,l=floor(fx),t=floor(fy)*n,r=(l+1)%n,b=(t+n)%(n*n),u=ease(fx-l)
      out[i++]=mix(mix(v[t+l],v[t+r],u),mix(v[b+l],v[b+r],u),ease(fy-floor(fy)))
    }
    return out
  }
  const n8=noise(8),n24=noise(24),n64=noise(64),n128=noise(128),long=noise(32)
  const cells=22,points=Float64Array.from({length:2*cells*cells},random)
  for(let y=0,p=0;y<size;y++)for(let x=0;x<size;x++,p++){
    const i=4*p,loop=.5+.5*sin(x*2*PI*32/size+3*n24[p])*sin(y*2*PI*32/size+3*n24[x*size+y])
    data[i]=255*clamp(.16+.34*loop+.30*n128[p]+.22*n24[p],0,1)
    // Threads run over and under each other in turn.
    const over=(floor(x*32/size)+floor(y*32/size))%2,thread=.5+.5*cos(2*PI*(over?x:y)*32/size)
    data[i+1]=255*clamp(.22+.44*thread+.32*n64[p],0,1)
    // Distance to the nearest cell borders gives a natural pebbled hide.
    const px=x*cells/size,py=y*cells/size
    let a=9,b=9
    for(let cy=floor(py)-1;cy<=py+1;cy++)for(let cx=floor(px)-1;cx<=px+1;cx++){
      const q=2*((cy+cells)%cells*cells+(cx+cells)%cells),dx=cx+points[q]-px,dy=cy+points[q+1]-py,d=dx*dx+dy*dy
      if(d<a){b=a;a=d}else if(d<b)b=d
    }
    data[i+2]=255*clamp(.18+1.5*min(.42,sqrt(b)-sqrt(a))+.12*n128[p],0,1)
    data[i+3]=255*clamp(.45*n8[p]+.35*n24[p]+.2*long[y*size+x*7%size],0,1)
  }
  return data
}

let models
export function buildHall() {
  return models??={room:roomModel(),seat:[seatModel(false),seatModel(true)],viewer:[viewerModel(false),viewerModel(true)],signs:signModel(),seats,atlas,kinds:{LAMP,ACCENT,STEP},screen:screenSize()}
}
const seatTile=s=>s.row*atlas.columns+floor((abs(s.x)-1.05)/.9)

let sheets
const drawSheets=()=>({grain:grainSheet(),prints:printSheet()})

// The atlas ships as four greyscale panels in one WebP, two by two. The request resolves to its blob.
export async function loadLight(request) {
  try{
    const decoding=createImageBitmap(await request),n=atlas.size
    // The browser decodes on another thread once it has had a moment to hand the file over.
    // The room is built and its small textures are drawn meanwhile.
    decoding.catch(()=>{})
    await new Promise(r=>setTimeout(r,4))
    buildHall();sheets??=drawSheets()
    const picture=await decoding
    if(picture.width!==2*n||picture.height!==2*n)return null
    const canvas=document.createElement('canvas');canvas.width=canvas.height=2*n
    const ctx=canvas.getContext('2d',{willReadFrequently:true}),data=new Uint8Array(n*n*4)
    ctx.drawImage(picture,0,0);picture.close()
    const pixels=ctx.getImageData(0,0,2*n,2*n).data,right=4*n,below=8*n*n
    canvas.width=0
    for(let y=0,i=0;y<n;y++)for(let x=0,at=8*n*y;x<n;x++,at+=4){
      data[i++]=pixels[at];data[i++]=pixels[at+right];data[i++]=pixels[at+below];data[i++]=pixels[at+below+right]
    }
    return data
  }catch{return null}
}
// Without the baked atlas the hall stays usable under even, neutral light.
const flatLight=()=>new Uint8Array(atlas.size*atlas.size*4).fill(118)

// Bodies only need the light on the floor, so the whole atlas is not kept.
function floorLight(light,{floors,charts}) {
  return floors.map(f=>{
    const {x,y,w,h}=charts.find(c=>c.i===f.i),texels=new Uint8Array(w*h*4)
    for(let j=0;j<h;j++){const at=((y+j)*atlas.size+x)*4;texels.set(light.subarray(at,at+w*4),j*w*4)}
    return {...f,w,h,texels}
  })
}
// Light reaching a viewer's body, read from the floor or worked out for the screen.
function probeAt(floors,x,z) {
  const u=min(abs(x),shell-.05),f=floors.findLast(f=>u>=f.x0-1e-6&&u<=f.x1&&z>=f.z0-1e-6&&z<=f.z1)||floors[0]
  const s=clamp((u-f.x0)/(f.x1-f.x0),0,1),t=clamp((f.z1-z)/(f.z1-f.z0),0,1)
  const at=(floor(.5+t*(f.h-1))*f.w+floor(.5+s*(f.w-1)))*4,read=c=>(f.texels[at+c]/255)**2
  return [max(.16,read(0)),max(.10,read(1)),min(1,3.2/(1+.045*z*z)),.35*read(3)+.05]
}

// ------------------------------------------------------------------ renderer
// gloss, grain contrast, bump depth (mm) and grain channel per surface kind.
const finishes=[[0,0,0,0],[.18,.10,.1,3],[0,.62,2.2,0],[0,.30,.7,1],[.36,.22,.5,2],[.8,.05,0,3],[.38,.42,.12,3],[.10,.28,.35,1],
  [0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[.10,.05,0,3],[.10,.34,.25,3],[.02,.16,.25,1],[.02,.34,.3,1],[.25,.06,0,3]]
const vertexSource=`
  precision highp float;
  attribute vec3 point;
  attribute vec4 color, normal, place;
  attribute vec2 chart;
  uniform vec3 eye, right, up, forward;
  uniform vec2 scale, lens;
  uniform vec4 finishes[17], bones[42], tiles;
  uniform vec3 tint[4];
  uniform float actor;
  varying vec3 world, facing, texel;
  varying vec4 paint, finish;
  varying vec2 uv;
  void main(){
    vec3 p=point, n=normal.xyz, base=color.rgb;
    float kind=floor(color.a*255.+.5);
    texel=point;uv=chart;
    if(actor>.5){
      float bone=normal.w*127./8., first=floor(bone+.03), blend=bone-first;
      int k=int(first)*3;
      vec4 a=bones[k],b=bones[k+1],c=bones[k+2],h=vec4(p,1.);
      if(blend>.06){a=mix(a,bones[k+3],blend);b=mix(b,bones[k+4],blend);c=mix(c,bones[k+5],blend);}
      n=vec3(dot(a.xyz,n),dot(b.xyz,n),dot(c.xyz,n));
      p=vec3(dot(a,h),dot(b,h),dot(c,h));
      if(kind<15.5)base*=tint[int(kind)-12];
    }else{
      float side=sign(place.w), tile=abs(place.w)-2.;
      p+=place.xyz;p.x*=side;n.x*=side;texel=p;
      if(tile>-.5)uv+=tiles.xy+tiles.z*vec2(mod(tile,tiles.w),floor(tile/tiles.w+.01));
    }
    vec3 d=p-eye;
    float depth=dot(d,forward);
    gl_Position=vec4(scale*vec2(dot(d,right),dot(d,up))+lens*depth,depth*1.003-.10,depth);
    world=p;facing=n;paint=vec4(base,kind);finish=finishes[int(kind)];
  }`
const fragmentSource=derivatives=>`${derivatives?'#extension GL_OES_standard_derivatives : enable':''}
  precision highp float;
  varying vec3 world, facing, texel;
  varying vec4 paint, finish;
  varying vec2 uv;
  uniform vec3 eye;
  uniform mat4 lamps;
  uniform vec4 glow, probe, blobs[4];
  uniform float actor;
  uniform sampler2D light, grain, prints;
  // Filmic curve, display encoding and a half-step of noise against dark banding.
  void show(vec3 c){
    c=clamp(c*(2.51*c+.03)/(c*(2.43*c+.59)+.14),0.,1.);
    float noise=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    gl_FragColor=vec4(pow(c,vec3(.4545))+(noise-.5)/255.,1.);
  }
  void main(){
    float kind=paint.a;
    if(kind<.5){gl_FragColor=vec4(0.);return;}
    vec3 base=paint.rgb*paint.rgb;
    if(kind>7.5&&kind<11.5){
      if(kind>10.5){
        vec3 ink=texture2D(prints,uv).rgb;
        show(ink*ink*(uv.x<.5?glow.w:.10+.5*glow.y));
      }else show(base*(kind<8.5?glow.x:kind<9.5?glow.y:glow.z));
      return;
    }
    vec3 n=normalize(facing), view=eye-world;
    float range=length(view);view/=range;
    // One mipmapped fetch, planar mapped along the dominant axis.
    vec3 a=abs(n);
    vec2 at=a.y>.62?texel.xz:a.x>.58?texel.zy:texel.xy;
    if(kind>5.5&&kind<6.5)at*=vec2(1.,.09);
    vec4 cloth=texture2D(grain,at*(kind<2.5&&kind>1.5?1.9:kind<3.5?2.6:kind<4.5?2.9:3.4));
    float h=finish.w<.5?cloth.r:finish.w<1.5?cloth.g:finish.w<2.5?cloth.b:cloth.a;
    base*=1.+(h-.5)*finish.y*2.;
    vec4 lit;
    if(actor>.5){
      lit=probe*vec4(.46+.50*n.y+.16*n.z,.55+.45*abs(n.x),max(0.,.42-.58*n.z),.6-.4*n.y);
      if(kind>13.5&&kind<14.5){
        vec2 logo=vec2(texel.x*sign(texel.z)/.27+.5,.5+.5*(texel.y-1.215)/.0675);
        if(abs(texel.z)>.05&&logo.x>0.&&logo.x<1.&&logo.y>.5&&logo.y<1.){
          vec4 mark=texture2D(prints,logo);
          base=mix(base,mark.rgb*mark.rgb*.8,mark.a);
        }
      }
    }else{
      lit=texture2D(light,uv);lit*=lit;
    }
    if(kind>1.5&&kind<2.5){
      // Broad woven pattern plus soft contact shadows under nearby viewers.
      vec4 broad=texture2D(grain,at*.23);
      base*=.72+.56*broad.a;
      float shade=1.;
      for(int i=0;i<4;i++){
        vec3 d=world-blobs[i].xyz;
        float q=max(0.,1.-dot(d*vec3(1.,.7,1.),d)*4.6);
        shade*=1.-blobs[i].w*q*q;
      }
      lit*=shade;
    }else if(kind>2.5&&kind<3.5&&a.y<.5){
      // Upholstered panel joints on the acoustic walls.
      float seam=abs(fract(world.y/1.436+.02)-.5)*1.436;
      base*=1.-.62*(1.-smoothstep(.006,.012+range*.0011,.718-seam))*(1.-smoothstep(9.,26.,range));
    }
    vec3 bumped=n;
    ${derivatives?`if(finish.z>0.&&range<9.){
      float height=h*finish.z*.001*(1.-range/9.);
      vec3 px=dFdx(world),py=dFdy(world),r1=cross(py,n),r2=cross(n,px);
      float det=dot(px,r1);
      vec3 slope=sign(det)*(dFdx(height)*r1+dFdy(height)*r2);
      bumped=normalize(abs(det)*n-slope*1.4);
      lit*=clamp(1.+1.5*dot(bumped-n,vec3(0.,.62,-.78)),.5,1.6);
    }`:''}
    vec3 color=base*(lamps*lit).rgb;
    float facingEye=clamp(dot(bumped,view),0.,1.), rim=1.-facingEye;
    if(finish.x>.04){
      // Glossy reflections of the picture and lamps, found by plane intersection.
      vec3 r=reflect(-view,bumped);
      float rough=1.15-finish.x, fresnel=.035+.35*finish.x*finish.x+.6*rim*rim*rim*rim*rim;
      vec3 tone=mix(vec3(1.),base*3.,step(4.5,kind)*step(kind,5.5));
      if(r.z<-.02){
        float t=-world.z/r.z, soft=.35+rough*rough*t*.75;
        vec2 hit=abs(world.xy+r.xy*t-vec2(0.,5.19))-vec2(6.74,3.79);
        color+=lamps[2].rgb*tone*fresnel*finish.x*min(1.,lit.z*5.)*(1.-smoothstep(-soft,soft,max(hit.x,hit.y)))*.62;
      }
      if(r.y>.05&&lamps[0].x>.001){
        float t=(9.-world.y)/r.y, soft=.14+rough*rough*t*.46;
        vec2 hit=world.xz+r.xz*t;
        vec2 d=vec2(abs(abs(hit.x)-3.8)-1.6,(fract((hit.y-1.2)/2.4+.5)-.5)*2.4);
        float q=dot(d,d)/(soft*soft);
        color+=lamps[0].rgb*tone*fresnel*finish.x*min(1.,lit.x*3.)*.6/(1.+q*q);
      }
    }else color*=1.+.55*rim*rim*rim;
    show(color);
  }`

function renderer(gl,light) {
  const hall=buildHall(),program=gl.createProgram()
  const instancing=gl.getExtension('ANGLE_instanced_arrays'),derivatives=gl.getExtension('OES_standard_derivatives')
  for(const [type,source] of [[gl.VERTEX_SHADER,vertexSource],[gl.FRAGMENT_SHADER,fragmentSource(derivatives)]]) {
    const sh=gl.createShader(type)
    gl.shaderSource(sh,source);gl.compileShader(sh);gl.attachShader(program,sh);gl.deleteShader(sh)
  }
  gl.linkProgram(program)
  const {grain,prints}=sheets||drawSheets(),floors=floorLight(light,hall.room)
  sheets=null
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)) {
    const why=gl.getProgramInfoLog(program)
    gl.deleteProgram(program)
    throw Error('Không thể khởi tạo shader '+(why||''))
  }
  gl.useProgram(program)
  gl.enable(gl.DEPTH_TEST)
  const uniforms={},names=gl.getProgramParameter(program,gl.ACTIVE_UNIFORMS)
  for(let i=0;i<names;i++){const name=gl.getActiveUniform(program,i).name;uniforms[name.replace('[0]','')]=gl.getUniformLocation(program,name)}
  const slot={}
  for(const name of ['point','color','normal','chart','place'])slot[name]=gl.getAttribLocation(program,name)
  for(const name of ['point','color','normal','chart'])gl.enableVertexAttribArray(slot[name])
  function texture(unit,upload,{repeat=false,mips=false}={}) {
    const t=gl.createTexture()
    gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t)
    upload()
    const wrap=repeat?gl.REPEAT:gl.CLAMP_TO_EDGE
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,wrap);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,wrap)
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mips?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR)
    if(mips){
      gl.generateMipmap(gl.TEXTURE_2D)
      const sharp=gl.getExtension('EXT_texture_filter_anisotropic')
      if(sharp)gl.texParameterf(gl.TEXTURE_2D,sharp.TEXTURE_MAX_ANISOTROPY_EXT,4)
    }
    return t
  }
  const pixels=(data,n)=>()=>gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,n,n,0,gl.RGBA,gl.UNSIGNED_BYTE,data)
  const textures=[
    texture(0,pixels(light,atlas.size)),
    texture(1,pixels(grain,256),{repeat:true,mips:true}),
    texture(2,()=>{
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true)
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,prints)
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false)
    },{mips:true})]
  ;['light','grain','prints'].forEach((name,i)=>gl.uniform1i(uniforms[name],i))
  gl.uniform4fv(uniforms.finishes,finishes.flat())
  gl.uniform4f(uniforms.tiles,atlas.x/atlas.size,atlas.y/atlas.size,atlas.tile/atlas.size,atlas.columns)
  const buffers=[]
  function buffer(target,data,usage=gl.STATIC_DRAW) {
    const b=gl.createBuffer();buffers.push(b)
    gl.bindBuffer(target,b);gl.bufferData(target,data,usage)
    return b
  }
  const upload=m=>({vertices:buffer(gl.ARRAY_BUFFER,m.vertices),index:buffer(gl.ELEMENT_ARRAY_BUFFER,m.index),size:m.index.length})
  const mesh={room:upload(hall.room),signs:upload(hall.signs),seat:hall.seat.map(upload),viewer:hall.viewer.map(upload)}
  const places=new Float32Array(seats.length*4),placeBuffer=buffer(gl.ARRAY_BUFFER,places.byteLength,gl.DYNAMIC_DRAW)
  function use(m) {
    gl.bindBuffer(gl.ARRAY_BUFFER,m.vertices)
    gl.vertexAttribPointer(slot.point,3,gl.FLOAT,false,24,0)
    gl.vertexAttribPointer(slot.color,4,gl.UNSIGNED_BYTE,true,24,12)
    gl.vertexAttribPointer(slot.normal,4,gl.BYTE,true,24,16)
    gl.vertexAttribPointer(slot.chart,2,gl.UNSIGNED_SHORT,true,24,20)
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,m.index)
  }
  function draw(m,list) {
    use(m)
    if(instancing&&list.length>2){
      places.set(list.flat())
      gl.bindBuffer(gl.ARRAY_BUFFER,placeBuffer)
      gl.bufferSubData(gl.ARRAY_BUFFER,0,places.subarray(0,list.length*4))
      gl.enableVertexAttribArray(slot.place)
      gl.vertexAttribPointer(slot.place,4,gl.FLOAT,false,16,0)
      instancing.vertexAttribDivisorANGLE(slot.place,1)
      instancing.drawElementsInstancedANGLE(gl.TRIANGLES,m.size,gl.UNSIGNED_SHORT,0,list.length)
      gl.disableVertexAttribArray(slot.place)
    }else for(const place of list){
      gl.vertexAttrib4fv(slot.place,place)
      gl.drawElements(gl.TRIANGLES,m.size,gl.UNSIGNED_SHORT,0)
    }
  }
  const bones=new Float32Array(BONES*12),tint=new Float32Array(12),blobs=new Float32Array(16)
  const seatPlaces=seats.map(s=>[abs(s.x),s.row*rise,s.z,sign(s.x)*(seatTile(s)+2)])
  return {
    frame(viewers,cam,lamps,coarse=false) {
      gl.viewport(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight)
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
      for(const name of ['eye','right','up','forward'])gl.uniform3fv(uniforms[name],cam[name])
      gl.uniform2f(uniforms.scale,2*cam.f/cam.width,2*cam.f/cam.height)
      gl.uniform2f(uniforms.lens,2*cam.ox/cam.width,2*cam.oy/cam.height)
      gl.uniformMatrix4fv(uniforms.lamps,false,lamps.matrix)
      gl.uniform4fv(uniforms.glow,lamps.glow)
      const shown=viewers.filter(v=>inView(cam,v.x,footing(v.z)+.9,v.z,1.1))
      blobs.fill(0)
      shown.slice(0,4).forEach((v,i)=>blobs.set([v.x,footing(v.z),v.z,.62*(1-.6*(v.sit||0))],4*i))
      gl.uniform4fv(uniforms.blobs,blobs)
      // Near objects first: early depth rejection saves most hidden shading.
      gl.uniform1f(uniforms.actor,1)
      for(const v of shown){
        const range=hypot(v.x-cam.eye[0],v.z-cam.eye[2])
        gl.uniform4fv(uniforms.bones,poseViewer(v,bones))
        lookOf(v).forEach((c,i)=>tint.set([(c>>16&255)/255,(c>>8&255)/255,(c&255)/255],3*i))
        gl.uniform3fv(uniforms.tint,tint)
        gl.uniform4fv(uniforms.probe,probeAt(floors,v.seat||v.sit>.5?.5:v.x,v.z))
        draw(mesh.viewer[coarse||range>7?1:0],[[0,0,0,1]])
      }
      gl.uniform1f(uniforms.actor,0)
      const near=[],far=[]
      seats.forEach((s,i)=>{
        if(!inView(cam,s.x,s.row*rise+.62,s.z,.85))return
        const range=hypot(s.x-cam.eye[0],s.row*rise+.8-cam.eye[1],s.z-cam.eye[2])
        ;(coarse||range>4.2?far:near).push([range,seatPlaces[i]])
      })
      ;[near,far].forEach((list,i)=>{if(list.length)draw(mesh.seat[i],list.sort((a,b)=>a[0]-b[0]).map(q=>q[1]))})
      draw(mesh.room,[[0,0,0,1],[0,0,0,-1]])
      draw(mesh.signs,[[0,0,0,1]])
    },
    dispose() {
      buffers.forEach(b=>gl.deleteBuffer(b))
      textures.forEach(t=>gl.deleteTexture(t))
      gl.useProgram(null)
      gl.deleteProgram(program)
    }
  }
}

// ------------------------------------------------------------------- cameras
function inView(cam,x,y,z,r) {
  const d=[x-cam.eye[0],y-cam.eye[1],z-cam.eye[2]],dot=v=>v[0]*d[0]+v[1]*d[1]+v[2]*d[2]
  const depth=dot(cam.forward)
  if(depth<-r)return false
  const u=cam.width/2/cam.f,v=cam.height/2/cam.f,ox=cam.ox/cam.f,oy=cam.oy/cam.f
  return abs(dot(cam.right)+ox*depth)<u*max(depth,0)+r*(1+u)&&abs(dot(cam.up)+oy*depth)<v*max(depth,0)+r*(1+v)
}

// Seated view: just high enough to clear a viewer in the row ahead, no boom. A small lens shift
// fits all four corners even at A01/A10 without excessive keystone distortion.
function seatedView(p,width,height) {
  const {width:span,top}=screenSize(), bottom=top-span*9/16
  const eye=[p.x,p.seat.row*rise+1.42,p.seat.z-.06]
  const center=Math.atan2(-p.x,p.seat.z)
  const yaw=center*.08, pitch=Math.atan2((top+bottom)/2-eye[1],hypot(p.x,eye[2]))*.08
  const sy=sin(yaw),cy=cos(yaw),sp=sin(pitch),cp=cos(pitch)
  let left=Infinity,right=-Infinity,low=Infinity,high=-Infinity
  for(const side of sides)for(const y of [top,bottom]){
    const x=side*span/2-eye[0],dy=y-eye[1]
    const z=x*sy+eye[2]*cy,depth=z*cp+dy*sp
    const u=(x*cy-eye[2]*sy)/depth,v=(dy*cp-z*sp)/depth
    left=min(left,u);right=max(right,u);low=min(low,v);high=max(high,v)
  }
  // Front rows fill more of the field of view. Preserve room around the
  // screen and subtitles, with the same projection on CPU, GPU and DOM.
  const fill=.89-.014*(p.seat.z-5)
  const f=min(width/(right-left),height/(high-low))*fill*(1+.28*p.zoom)
  return {eye,yaw:yaw+(p.yaw-center),pitch:p.tilt-pitch,f,
    ox:-f*(right+left)/2,oy:-f*(high+low)/2+height*.022,boom:0}
}

// Walking view: an eye-level boom over the shoulder that shortens at walls
// and becomes a true first-person view when zoomed in.
function walkingView(p,width,height) {
  const near=max(0,p.zoom),far=max(0,-p.zoom)
  const angle=clamp(.15-.08*near+p.tilt,-1.1,1.3)
  const s=sin(p.yaw),c=cos(p.yaw),y=footing(p.z)+mix(1.74,1.64,near)
  const back=[-s*cos(angle),sin(angle),c*cos(angle)]
  const reach=(at,dir,lo,hi)=>abs(dir)<1e-4?Infinity:((dir>0?hi:lo)-at)/dir
  const boom=max(0,min(3.3*(1-near)+3.4*far,reach(p.x,back[0],-8,8),reach(p.z,back[2],.6,18.9),reach(y,back[1],-9,8.4)))
  const z=p.z+back[2]*boom
  // Stay above the seat backs of the higher rows behind. Zooming out also
  // widens the lens, so it still works with the rear wall right behind.
  return {eye:[p.x+back[0]*boom,max(y+back[1]*boom,footing(z)+1.42),z],
    yaw:p.yaw,pitch:angle-.10*(1-near),f:min(height*.92,width*1.05)*(1-.3*far),ox:0,oy:0,boom}
}

function camera(p,width,height) {
  const t=ease(clamp(p.sit??(p.seat?1:0),0,1))
  let v
  if(t<=0)v=walkingView(p,width,height)
  else if(t>=1)v=seatedView(p.seat?p:p.chair,width,height)
  else{
    // Move between standing and sitting in one continuous motion.
    const a=walkingView(p.seat?p.stood:p,width,height),b=seatedView(p.seat?p:p.chair,width,height),m=k=>mix(a[k],b[k],t)
    v={eye:a.eye.map((n,i)=>mix(n,b.eye[i],t)),yaw:a.yaw+t*Math.atan2(sin(b.yaw-a.yaw),cos(b.yaw-a.yaw)),
      pitch:m('pitch'),f:m('f'),ox:m('ox'),oy:m('oy'),boom:m('boom')}
  }
  const s=sin(v.yaw),c=cos(v.yaw),cp=cos(v.pitch),sp=sin(v.pitch)
  return {width,height,f:v.f,ox:v.ox,oy:v.oy,eye:v.eye,boom:v.boom,right:[c,0,s],up:[s*sp,cp,-c*sp],forward:[s*cp,-sp,-c*cp]}
}

// CSS and GL use the same camera. The DOM plane retains audio, origin,
// permissions and iframe/video identity even when behind the camera.
function project(screen,{eye,right,up,forward,f,ox=0,oy=0},planeWidth=960) {
  const {width:screenWidth,top:screenTop}=screenSize()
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

// -------------------------------------------------------------------- lights
// `house` runs from 0 (film) to 1 (doors open). The picture colour is linear.
function lampState(house,picture) {
  const h=house*house, accent=.035+.965*house, step=.42+.58*house, k=1.15+.55*(1-house)
  const matrix=new Float32Array(16)
  matrix.set([2.5*h*k,2.02*h*k,1.58*h*k,0, 1.7*accent*k,1.1*accent*k,.62*accent*k,0,
    picture[0]*3.7*k,picture[1]*3.7*k,picture[2]*3.7*k,0, 1.5*step*k,.88*step*k,.42*step*k,0])
  return {matrix,glow:new Float32Array([.02+3.2*h,.05+1.5*accent,.9*step,.55+.35*house])}
}
// Average linear colour of a 16x9 picture. Reading pixels waits for the GPU for
// tens of milliseconds, so this runs in a worker and never holds up the film.
const readerSource=`const c=new OffscreenCanvas(16,9).getContext('2d',{willReadFrequently:true})
onmessage=({data})=>{
  c.drawImage(data,0,0);data.close()
  const p=c.getImageData(0,0,16,9).data,s=[0,0,0]
  for(let i=0;i<p.length;i+=4)for(let k=0;k<3;k++)s[k]+=(p[i+k]/255)**2.2/144
  postMessage(s)
}`
function pictureReader() {
  const url=URL.createObjectURL(new Blob([readerSource],{type:'text/javascript'}))
  const worker=new Worker(url)
  URL.revokeObjectURL(url)
  return worker
}
const standbyPicture=[.030,.012,.012], filmPicture=[.26,.29,.34]

export function startHall(canvas,screen,stick,fail,onSeat,canSeat=()=>true,guestSpawn=false,light=null,level='auto',look=1) {
  // Avoid paying for multisampling on dense displays and smaller devices.
  const antialias=level!=='low' && navigator.hardwareConcurrency>=8 && devicePixelRatio<=1
  const gl=canvas.getContext('webgl',{alpha:true,antialias,powerPreference:'low-power'})
  canvas.dataset.renderer=gl?'WebGL':'CPU'
  canvas.dataset.light=light?'baked':'flat'
  let gpu
  const atlasData=light||flatLight()
  try { gpu=gl ? renderer(gl,atlasData) : softwareHall(canvas,atlasData) }
  catch (error) {
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    throw error
  }
  const p=spawn(),keys=new Set(),events=new AbortController()
  if(guestSpawn){p.x=(Math.random()-.5)*3;p.z=16+Math.random()*1.6}
  const peers=new Map()
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  // Desktop projects a Full HD plane; keep phones lightweight.
  const hdPlane=matchMedia('(min-width: 761px) and (pointer: fine)')
  let request=0,last=0,tuned=1,slow=0,calm=0,patience=240,motionUntil=0,restoreTimer=0,lightTimer=0
  let suspended=false,disposed=false,drag,joystick,jx=0,jy=0,dirty=true
  const on=(el,type,fn)=>el.addEventListener(type,fn,{signal:events.signal})
  const schedule=()=>{
    dirty=true
    if(!request&&!disposed&&!suspended&&!document.hidden) request=requestAnimationFrame(frame)
  }

  // Lamp levels glide to their targets; the picture adds its own light.
  const glide={house:1,picture:standbyPicture.slice()}
  let houseTarget=1,pictureTarget=standbyPicture,playing=false,sampler=0
  let reader=null,probing=0
  const blockedSources=new Set()
  function settle(dt) {
    let busy=false
    const step=(now,to,rate,near=.004)=>{
      if(reduced||abs(to-now)<near)return to
      busy=true
      return mix(now,to,1-Math.exp(-dt*rate))
    }
    glide.house=step(glide.house,houseTarget,2.1)
    // A seated viewer gets few frames, whose steps are larger than this last one, so the faint end is skipped.
    glide.picture=glide.picture.map((v,i)=>step(v,pictureTarget[i],5,watching()?.012:.004))
    return busy
  }
  // Average colour of the picture, a few times a second, only when the browser
  // allows reading it (same-origin files, CORS or a shared tab). Protected or
  // embedded sources keep a steady neutral light instead.
  async function samplePicture() {
    // A newer call always replaces the loop that is still running.
    const turn=++probing
    clearTimeout(sampler)
    if(disposed||suspended||!playing||!gl||level==='low'||document.hidden)return
    const video=screen.querySelector('video'),source=video?.currentSrc||video?.srcObject
    if(video&&video.readyState>=2&&video.videoWidth&&!blockedSources.has(source)&&!(video.paused&&pictureTarget!==filmPicture)){
      try{
        const small=await createImageBitmap(video,{resizeWidth:16,resizeHeight:9,resizeQuality:'low'})
        if(disposed||turn!==probing)return small.close()
        reader??=pictureReader()
        const sum=await new Promise((resolve,reject)=>{
          reader.onmessage=e=>resolve(e.data);reader.onerror=reject
          reader.postMessage(small,[small])
        })
        const next=sum.map(v=>.012+.95*v)
        if(turn===probing&&playing&&next.some((v,i)=>abs(v-pictureTarget[i])>.025)){pictureTarget=next;glow()}
      }catch(error){
        // InvalidStateError only means no frame yet. Anything else, usually a
        // cross-origin source without CORS, will not change: leave it alone.
        if(error.name!=='InvalidStateError'){
          blockedSources.add(source)
          if(turn===probing&&playing){pictureTarget=filmPicture;glow()}
        }
      }
    }
    if(turn===probing&&playing&&!suspended&&!disposed)sampler=setTimeout(samplePicture,400)
  }
  // Light-only changes need far fewer frames than motion. A seated viewer is
  // watching the film, so the dim room around it gets by with even less.
  const watching=()=>playing&&p.sit===1
  const glow=(ms=watching()?110:66)=>{if(!lightTimer&&!request)lightTimer=setTimeout(()=>{lightTimer=0;schedule()},ms)}

  function toggleSeat(target) {
    // A viewer who loses the seat gives it up even while the film is enlarged.
    if(!onSeat||suspended&&!p.seat)return
    const midway=p.sit>0&&p.sit<1
    if(p.seat){
      // Stand in the clear legroom in front of the chair, never inside a row.
      // Changing your mind on the way returns to where you came from.
      p.chair={x:p.x,seat:p.seat,yaw:p.yaw,tilt:p.tilt,zoom:p.zoom}
      Object.assign(p,{seat:null,z:p.seat.z-.95,yaw:0,tilt:0,facing:0,gait:0,step:0,zoom:p.stood?.zoom??0},midway?p.stood:null)
    }else{
      const back=midway&&!target&&p.chair&&canSeat(p.chair.seat.id)
      const seat=target||(back?p.chair.seat:nearestSeat(p,canSeat))
      if(!seat||!canSeat(seat.id))return
      const {x,z,yaw,tilt,zoom,facing}=p
      p.stood={x,z,yaw,tilt,zoom,facing}
      Object.assign(p,{seat,x:seat.x,z:seat.z-.1,yaw:Math.atan2(-seat.x,seat.z),
        facing:0,tilt:0,zoom:0,gait:0,step:0},back?{yaw:p.chair.yaw,tilt:p.chair.tilt,zoom:p.chair.zoom}:null)
    }
    if(reduced)p.sit=p.seat?1:0
    canvas.parentElement.style.cursor=''
    onSeat(p.seat?.id||'')
    release()
  }

  // Glide each friend between network poses instead of jumping at packet rate.
  function movePeers(now,dt) {
    let busy=false,visible=false
    for(const q of peers.values()){
      const t=q.span?min(1,(now-q.since)/q.span):1
      const x=mix(q.from.x,q.to.x,t),z=mix(q.from.z,q.to.z,t),moved=hypot(x-q.x,z-q.z)
      const turn=Math.atan2(sin(q.to.facing-q.facing),cos(q.to.facing-q.facing))
      const sit=q.to.seat?1:0,facing=abs(turn)<.004?q.to.facing:q.facing+turn*min(1,dt*10)
      const walking=!q.to.seat&&t<1&&hypot(q.to.x-q.from.x,q.to.z-q.from.z)>.02
      const gait=clamp(q.gait+(walking?1:-1)*dt*6,0,1)
      const next=reduced?sit:clamp(q.sit+sign(sit-q.sit)*dt/.7,min(q.sit,sit),max(q.sit,sit))
      if(moved||facing!==q.facing||gait!==q.gait||next!==q.sit){
        if(cam&&inView(cam,x,footing(z)+.9,z,1.3))visible=true
        busy=true
      }
      Object.assign(q,{x,z,facing,gait,sit:next,step:q.step+moved*strideRate,seat:q.to.seat})
      if(t<1)busy=true
    }
    return {busy,visible}
  }

  let cam=null
  function frame(now) {
    request=0
    if(disposed||suspended||document.hidden)return
    try {
      const gap=last?now-last:16
      const dt=min(.085,gap/1000)
      last=now
      const x=+keys.has('KeyD')-keys.has('KeyA')+jx
      const z=+keys.has('KeyS')-keys.has('KeyW')+jy
      const speed=dt*2/max(1,hypot(x,z))
      const dx=(x*cos(p.yaw)-z*sin(p.yaw))*speed
      const dz=(x*sin(p.yaw)+z*cos(p.yaw))*speed
      const distance=walk(p,dx,dz)
      if(!p.seat&&(x||z)) {
        const turn=Math.atan2(dx,-dz)-p.facing
        p.facing+=Math.atan2(sin(turn),cos(turn))*(reduced?1:min(1,dt*11))
      }
      p.step+=distance*strideRate
      p.gait=clamp(p.gait+(distance?1:-1)*dt*7,0,1)
      const goal=p.seat?1:0,sitting=p.sit!==goal
      if(sitting)p.sit=reduced?goal:clamp(p.sit+sign(goal-p.sit)*dt/.75,min(p.sit,goal),max(p.sit,goal))
      const friends=movePeers(now,dt)
      const fading=settle(dt)
      const moving=Boolean(distance||p.gait||drag?.moved||sitting)
      // Adapt to sustained frame time with hysteresis; recovery is cautious.
      if(moving&&level==='auto'){
        // Battery savers cap at 30 fps; fewer pixels would not help there.
        slow=gap>38 ? slow+1 : max(0,slow-.34)
        calm=gap>22 ? 0 : calm+1
        if(slow>=8&&tuned>.5){tuned=max(.5,tuned*.8);slow=calm=0;patience=min(3000,patience*2)}
        else if(calm>patience&&tuned<1){tuned=min(1,tuned*1.25);calm=0}
      }
      const width=canvas.clientWidth,height=canvas.clientHeight
      if(!width||!height)return
      // The Full HD DOM video never shares this framebuffer, so the picture
      // stays sharp at every graphics level. A short hold avoids reallocating
      // the framebuffer between quick taps.
      if(gl&&moving)motionUntil=now+240
      const motion=Boolean(gl)&&now<motionUntil
      clearTimeout(restoreTimer);restoreTimer=0
      if(motion&&!moving)restoreTimer=setTimeout(schedule,max(16,motionUntil-now+8))
      const budget={low:[.62e6,.9e6],medium:[1.3e6,1.8e6],high:[2.1e6,3.2e6],auto:[1.05e6*tuned,2.1e6]}[level]
      const pixels=gl?min(budget[motion?0:1],watching()&&level!=='high'?1.1e6:Infinity):moving?.28e6:1.15e6
      const low=level==='low',ratio=low?.8:min(devicePixelRatio,1.5)
      const scale=min(moving||motion ? ratio*(level==='auto'?sqrt(tuned):1) : low?ratio:max(ratio,antialias&&level!=='high'?1:1.35),sqrt(pixels/(width*height)))
      const w=Math.round(width*scale),h=Math.round(height*scale)
      // Resizing clears the canvas, so this frame must be drawn.
      if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;dirty=true}
      cam=camera(p,width,height)
      project(screen,cam,hdPlane.matches ? 1920 : 960)
      if(dirty||moving||fading||friends.visible){
        dirty=false
        // Hide the player's own body once the camera reaches the head.
        const leap=p.stood&&p.seat&&hypot(p.stood.x-p.x,p.stood.z-p.z)>1.6
        const own=cam.boom>.75&&!(p.sit>0&&leap)&&p.sit<.55
        gpu.frame(own?[p,...peers.values()]:[...peers.values()],cam,lampState(glide.house,glide.picture),low)
      }
      if(moving||friends.busy&&!watching()){if(!request)request=requestAnimationFrame(frame)}
      // Fading lamps look continuous at 30 frames a second on any display.
      else if(friends.busy||abs(glide.house-houseTarget)>.004)glow(28)
      else if(fading)glow()
      else last=0
    } catch(error) {console.error(error);fail()}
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
  on(window,'keyup',e=>{if(keys.delete(e.code))schedule()})
  on(window,'blur',release)
  on(document,'visibilitychange',()=>{release();if(!document.hidden&&playing)samplePicture()})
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
    // A deliberate mouse and a quicker thumb.
    const mouse=e.pointerType==='mouse'
    p.yaw-=(e.clientX-drag.x)*look*(mouse ? .0022 : .006)
    p.tilt=clamp(p.tilt-(e.clientY-drag.y)*look*(mouse ? .0014 : .003),-.8,.8)
    if(p.seat){
      // Enough to turn towards the friend in the next seat.
      const center=Math.atan2(-p.x,p.seat.z)
      p.yaw=clamp(p.yaw,center-1.25,center+1.25)
      p.tilt=clamp(p.tilt,-.45,.5)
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
  on(canvas,'webglcontextlost',e=>{e.preventDefault();if(!disposed)fail()})
  const resize=new ResizeObserver(schedule)
  resize.observe(canvas)
  schedule()
  return {
    cycle(){p.zoom=p.zoom>.5?-.55:p.zoom<0?0:1;schedule()},
    toggleSeat,
    getPose(){const round=n=>Math.round(n*1000)/1000;return {x:round(p.x),z:round(p.z),facing:round(p.facing%(2*PI)),step:round(p.step%(2*PI)),gait:round(p.gait),seat:p.seat?.id||''}},
    setPeers(next){
      const now=performance.now(),ids=new Set(next.map(q=>q.id))
      let changed=false
      for(const id of peers.keys())if(!ids.has(id)){peers.delete(id);changed=true}
      for(const q of next){
        const old=peers.get(q.id)
        if(old&&['x','z','facing','seat'].every(k=>old.to[k]===q[k]))continue
        changed=true
        const to={x:q.x,z:q.z,facing:q.facing,seat:q.seat}
        if(!old||hypot(q.x-old.x,q.z-old.z)>4){
          peers.set(q.id,{...q,to,from:to,since:now,arrived:now,span:0,sit:q.seat?1:0,gait:0,step:0})
          continue
        }
        // Spread the move over the observed packet spacing plus a little slack.
        const spacing=clamp(now-old.arrived,120,320)
        Object.assign(old,{from:{x:old.x,z:old.z},to,since:now,arrived:now,span:spacing*1.2})
      }
      canvas.dataset.peers=String(peers.size)
      if(changed)schedule()
    },
    reset(){Object.assign(p,spawn(),{stood:null,chair:null});onSeat?.('');release()},
    // focus: picture fills the window. house: lamp level. film: a picture is showing.
    update(focus,house,film=false){
      suspended=focus;houseTarget=house
      if(film!==playing){
        playing=film
        pictureTarget=film?filmPicture:standbyPicture
      }
      if(focus){
        clearTimeout(restoreTimer);clearTimeout(lightTimer);restoreTimer=lightTimer=0
        motionUntil=0
        // Nobody sees the hall now, so the lamps finish their fade at once.
        glide.house=house;glide.picture=pictureTarget.slice()
        release()
        // The projected video remains mounted; the invisible 3D framebuffer
        // does not need to hold a full-resolution colour/depth surface.
        canvas.width=1;canvas.height=1;gpu.suspend?.()
      }else{
        schedule()
        if(playing)samplePicture()
      }
    },
    tune(nextLevel,nextLook){
      look=nextLook
      if(nextLevel===level)return
      level=nextLevel;tuned=1;slow=calm=0
      if(playing&&level==='low')pictureTarget=filmPicture
      schedule()
      if(playing)samplePicture()
    },
    dispose(){
      disposed=true
      cancelAnimationFrame(request)
      for(const t of [restoreTimer,lightTimer,sampler])clearTimeout(t)
      resize.disconnect()
      events.abort()
      peers.clear()
      reader?.terminate()
      gpu.dispose()
      gl?.getExtension('WEBGL_lose_context')?.loseContext()
    }
  }
}

// For desktops without WebGL, rasterize the same hall with the same baked light.
function softwareHall(canvas,light) {
  const ctx=canvas.getContext('2d'),hall=buildHall(),n=atlas.size,floors=floorLight(light,hall.room)
  const flat=[],shade=[]
  let image,depth,width,height,colours,mood=''
  const read=(u,v)=>{
    const i=(clamp(floor(v*n),0,n-1)*n+clamp(floor(u*n),0,n-1))*4
    return [0,1,2,3].map(c=>(light[i+c]/255)**2)
  }
  const lin=v=>(v/255)**2
  function put(corners,color,kind,lit) {
    for(const c of corners)flat.push(...c)
    shade.push(lin(color[0]),lin(color[1]),lin(color[2]),...lit,kind)
  }
  function add(m,place) {
    const side=sign(place[3]),tile=abs(place[3])-2
    const du=tile>=0?(atlas.x+atlas.tile*(tile%atlas.columns))/n:0,dv=tile>=0?(atlas.y+atlas.tile*floor(tile/atlas.columns))/n:0
    const at=i=>[side*(m.at[3*i]+place[0]),m.at[3*i+1]+place[1],m.at[3*i+2]+place[2]]
    const uv=i=>[m.chart[2*i]+du,m.chart[2*i+1]+dv],wide=new Set()
    // Large surfaces are divided so the baked gradients survive flat shading.
    for(const c of m.charts)if(c.quad&&max(c.w,c.h)>14){
      wide.add(c.i)
      const q=[0,1,2,3].map(k=>at(c.i+k)),t=[0,1,2,3].map(k=>uv(c.i+k)),nu=min(14,ceil(c.w/11)),nv=min(14,ceil(c.h/11))
      const lerp=(s,a,b)=>s[0].map((_,k)=>mix(mix(s[0][k],s[1][k],a),mix(s[3][k],s[2][k],a),b))
      const color=m.paint.slice(4*c.i,4*c.i+4)
      for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){
        const p=(a,b)=>lerp(q,(i+a)/nu,(j+b)/nv),lit=read(...lerp(t,(i+.5)/nu,(j+.5)/nv))
        put([p(0,0),p(1,0),p(1,1)],color,color[3],lit);put([p(0,0),p(1,1),p(0,1)],color,color[3],lit)
      }
    }
    for(let k=0;k<m.index.length;k+=3){
      const [a,b,c]=m.index.subarray(k,k+3)
      if(wide.has(a))continue
      const s=[uv(a),uv(b),uv(c)]
      put([at(a),at(b),at(c)],m.paint.slice(4*a,4*a+4),m.paint[4*a+3],read((s[0][0]+s[1][0]+s[2][0])/3,(s[0][1]+s[1][1]+s[2][1])/3))
    }
  }
  add(hall.room,[0,0,0,1]);add(hall.room,[0,0,0,-1])
  for(const s of seats)add(hall.seat[1],[abs(s.x),s.row*rise,s.z,sign(s.x)*(seatTile(s)+2)])
  const room=new Float32Array(flat),finish=new Float32Array(shade)
  flat.length=shade.length=0
  const show=c=>{c=clamp(c*(2.51*c+.03)/(c*(2.43*c+.59)+.14),0,1);return 255*c**.4545}
  function light3(s,o,lamps,out,k) {
    const kind=s[o+7],m=lamps.matrix
    if(kind>=LAMP&&kind<PRINT)for(let c=0;c<3;c++)out[k+c]=show(s[o+c]*lamps.glow[kind-LAMP])
    else for(let c=0;c<3;c++)out[k+c]=show(s[o+c]*(m[c]*s[o+3]+m[4+c]*s[o+4]+m[8+c]*s[o+5]+m[12+c]*s[o+6]))
    out[k+3]=kind?255:0
  }
  function triangle(a,b,c,r,g,blue,alpha) {
    if(a[1]>b[1]) [a,b]=[b,a]
    if(b[1]>c[1]) [b,c]=[c,b]
    if(a[1]>b[1]) [a,b]=[b,a]
    const stop=min(height,ceil(c[1])),bytes=image.data
    for(let y=max(0,ceil(a[1]));y<stop;y++){
      const lo=y<b[1]?a:b, hi=y<b[1]?b:c
      const t=(y-a[1])/(c[1]-a[1]),u=(y-lo[1])/(hi[1]-lo[1])
      let x0=a[0]+t*(c[0]-a[0]),x1=lo[0]+u*(hi[0]-lo[0])
      let d0=a[2]+t*(c[2]-a[2]),d1=lo[2]+u*(hi[2]-lo[2])
      if(x1<x0){[x1,x0]=[x0,x1];[d1,d0]=[d0,d1]}
      const left=max(0,ceil(x0)),right=min(width,ceil(x1))
      if(left>=right)continue
      const dd=(d1-d0)/(x1-x0)
      let d=d0+dd*(left-x0)
      for(let i=width*y+left,end=width*y+right;i<end;i++,d+=dd) {
        if(d<=depth[i])continue
        depth[i]=d
        const k=4*i
        bytes[k]=r;bytes[k+1]=g;bytes[k+2]=blue;bytes[k+3]=alpha
      }
    }
  }
  function draw(points,tones,cam) {
    const {right,up,forward,eye}=cam,f=cam.f*width/cam.width,near=.05
    for(let i=0,k=0;i<points.length;i+=9,k+=4){
      const corner=[]
      for(let j=i;j<i+9;j+=3){
        const a=points[j]-eye[0],b=points[j+1]-eye[1],c=points[j+2]-eye[2]
        corner.push([a*right[0]+c*right[2],a*up[0]+b*up[1]+c*up[2],a*forward[0]+b*forward[1]+c*forward[2]])
      }
      const poly=[]
      for(let j=0;j<3;j++){
        const a=corner[j],b=corner[(j+1)%3]
        if(a[2]>=near)poly.push(a.slice())
        if((a[2]>=near)!==(b[2]>=near)){
          const u=(near-a[2])/(b[2]-a[2])
          poly.push([a[0]+u*(b[0]-a[0]),a[1]+u*(b[1]-a[1]),near])
        }
      }
      if(poly.length<3)continue
      for(const v of poly){
        v[2]=1/v[2]
        v[0]=width/2+cam.ox*width/cam.width+f*v[0]*v[2]
        v[1]=height/2-cam.oy*height/cam.height-f*v[1]*v[2]
      }
      for(let j=2;j<poly.length;j++)triangle(poly[0],poly[j-1],poly[j],tones[k],tones[k+1],tones[k+2],tones[k+3])
    }
  }
  // The same bones as the GPU path, applied on the CPU to the light model.
  function drawViewer(v,cam,lamps) {
    const m=hall.viewer[1],bones=poseViewer(v),look=lookOf(v),probe=probeAt(floors,v.sit>.5?.5:v.x,v.z)
    const points=new Float32Array(m.index.length*3),tones=new Uint8ClampedArray(m.index.length/3*4),s=new Float32Array(8)
    const move=(i,o)=>{
      const bone=m.normals[4*i+3],first=floor(bone+.03),blend=bone-first
      for(let r=0;r<3;r++){
        const row=b=>{const q=12*b+4*r;return bones[q]*m.at[3*i]+bones[q+1]*m.at[3*i+1]+bones[q+2]*m.at[3*i+2]+bones[q+3]}
        points[o+r]=blend>.06?mix(row(first),row(first+1),blend):row(first)
      }
    }
    for(let k=0;k<m.index.length;k+=3){
      const a=m.index[k],kind=m.paint[4*a+3],own=kind<TRIM?look[kind-SKIN]:0xffffff
      for(let j=0;j<3;j++)move(m.index[k+j],3*(k+j))
      const up=m.normals[4*a+1]
      s.set([16,8,0].map((b,c)=>lin(m.paint[4*a+c]*(own>>b&255)/255)))
      s.set([probe[0]*(.62+.38*up),probe[1]*.8,probe[2]*.35,probe[3]*.6,kind],3)
      light3(s,0,lamps,tones,k/3*4)
    }
    draw(points,tones,cam)
  }
  return {
    frame(viewers,cam,lamps){
      if(width!==canvas.width||height!==canvas.height||!image){
        width=canvas.width;height=canvas.height
        image=ctx.createImageData(width,height)
        depth=new Float32Array(width*height)
      }
      depth.fill(0)
      image.data.fill(0)
      const key=[...lamps.matrix].map(v=>v.toFixed(2)).join()
      if(key!==mood){
        mood=key;colours??=new Uint8ClampedArray(finish.length/2)
        for(let o=0,k=0;o<finish.length;o+=8,k+=4)light3(finish,o,lamps,colours,k)
      }
      draw(room,colours,cam)
      for(const v of viewers)if(inView(cam,v.x,footing(v.z)+.9,v.z,1.1))drawViewer(v,cam,lamps)
      ctx.putImageData(image,0,0)
    },
    suspend(){image=depth=null;width=height=0},
    dispose(){image=depth=colours=null}
  }
}
