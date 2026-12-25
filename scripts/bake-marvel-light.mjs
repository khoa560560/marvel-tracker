// Path traces assets/marvel-hall-light.webp for the geometry in marvel-hall.js.
// Run after any change to the room, the seats or their lightmap charts:
//   npm i --no-save playwright-core && node scripts/bake-marvel-light.mjs [paths per texel]
// Four greyscale panels: house lamps, wall accents, screen, step LEDs.
import {Worker,isMainThread,workerData,parentPort} from 'node:worker_threads'
import {createHash} from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'

const hallFile=new URL('../assets/marvel-hall.js',import.meta.url)
export function stampOf({room,seat}) {
  const h=createHash('sha256')
  for(const m of [room,seat[0]])h.update(m.vertices).update(new Uint8Array(m.index.buffer))
  return h.digest('hex').slice(0,12)
}

// ------------------------------------------------------------- shared tracer
function tracer({nodes,tris,facts,lights,cdf}) {
  const stack=new Int32Array(64)
  // Returns the triangle hit, or -1. `any` stops at the first occluder.
  function cast(ox,oy,oz,dx,dy,dz,far,any,hit) {
    const ix=1/(dx||1e-12),iy=1/(dy||1e-12),iz=1/(dz||1e-12)
    let top=0,found=-1
    stack[top++]=0
    while(top){
      const n=stack[--top]*8
      const a=(nodes[n]-ox)*ix,b=(nodes[n+3]-ox)*ix,c=(nodes[n+1]-oy)*iy,d=(nodes[n+4]-oy)*iy,e=(nodes[n+2]-oz)*iz,f=(nodes[n+5]-oz)*iz
      const near=Math.max(Math.min(a,b),Math.min(c,d),Math.min(e,f),0),end=Math.min(Math.max(a,b),Math.max(c,d),Math.max(e,f),far)
      if(near>end)continue
      const first=nodes[n+6],count=nodes[n+7]
      if(count){
        for(let t=first;t<first+count;t++){
          const k=t*9,e1x=tris[k+3],e1y=tris[k+4],e1z=tris[k+5],e2x=tris[k+6],e2y=tris[k+7],e2z=tris[k+8]
          const px=dy*e2z-dz*e2y,py=dz*e2x-dx*e2z,pz=dx*e2y-dy*e2x,det=e1x*px+e1y*py+e1z*pz
          if(det>-1e-12&&det<1e-12)continue
          const inv=1/det,tx=ox-tris[k],ty=oy-tris[k+1],tz=oz-tris[k+2],u=(tx*px+ty*py+tz*pz)*inv
          if(u<0||u>1)continue
          const qx=ty*e1z-tz*e1y,qy=tz*e1x-tx*e1z,qz=tx*e1y-ty*e1x,v=(dx*qx+dy*qy+dz*qz)*inv
          if(v<0||u+v>1)continue
          const s=(e2x*qx+e2y*qy+e2z*qz)*inv
          if(s>1e-5&&s<far){far=s;found=t;if(any)return t}
        }
      }else{
        // Visit the nearer child first.
        const p=first*8,away=(nodes[p]+nodes[p+3]-nodes[p+8]-nodes[p+11])*dx+(nodes[p+1]+nodes[p+4]-nodes[p+9]-nodes[p+12])*dy+(nodes[p+2]+nodes[p+5]-nodes[p+10]-nodes[p+13])*dz>0?0:1
        stack[top++]=first+away;stack[top++]=first+1-away
      }
    }
    if(hit)hit.t=far
    return found
  }
  let seed=1
  const random=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)/4294967296}
  // Resampled importance sampling: weigh several emitter points, trace one.
  function direct(c,x,y,z,nx,ny,nz,m) {
    const list=lights[c],sums=cdf[c],total=sums[sums.length-1]
    let weight=0,kx=0,ky=0,kz=0,kr=0
    for(let i=0;i<m;i++){
      const pick=(i+random())/m*total
      let lo=0,hi=sums.length-1
      while(lo<hi){const mid=lo+hi>>1;if(sums[mid]<pick)lo=mid+1;else hi=mid}
      const k=lo*12;let u=random(),v=random();if(u+v>1){u=1-u;v=1-v}
      const dx=list[k]+list[k+3]*u+list[k+6]*v-x,dy=list[k+1]+list[k+4]*u+list[k+7]*v-y,dz=list[k+2]+list[k+5]*u+list[k+8]*v-z
      const r2=dx*dx+dy*dy+dz*dz,r=Math.sqrt(r2),cs=(dx*nx+dy*ny+dz*nz)/r,cl=-(dx*list[k+9]+dy*list[k+10]+dz*list[k+11])/r
      if(cs<=0||cl<=0)continue
      // House lamps are recessed: a tighter beam makes pools of light.
      const w=cs*cl*(c===0?cl*cl:1)/Math.max(r2,1e-3)
      weight+=w
      if(random()*weight<w){kx=dx/r;ky=dy/r;kz=dz/r;kr=r}
    }
    if(!weight||cast(x,y,z,kx,ky,kz,kr-.012,true)>=0)return 0
    return weight/m*total/Math.PI
  }
  const dir=[0,0,0]
  function scatter(nx,ny,nz,u,v) {
    const r=Math.sqrt(u),a=2*Math.PI*v,s=nz<0?-1:1,p=-1/(s+nz),q=nx*ny*p
    const x=r*Math.cos(a),y=r*Math.sin(a),z=Math.sqrt(1-u)
    dir[0]=x*(1+s*nx*nx*p)+y*q+z*nx;dir[1]=x*s*q+y*(s+ny*ny*p)+z*ny;dir[2]=-x*s*nx-y*ny+z*nz
  }
  return function gather(texel,x,y,z,nx,ny,nz,paths,out) {
    seed=Math.imul(texel+1,2654435761)|1;for(let i=0;i<4;i++)random()
    const hit={t:0},du=random(),dv=random();let buried=0
    out.fill(0)
    x+=nx*.004;y+=ny*.004;z+=nz*.004
    const shots=Math.max(6,paths>>2)
    for(let i=0;i<shots;i++)for(let c=0;c<4;c++)out[c]+=direct(c,x,y,z,nx,ny,nz,c===2?32:64)/shots
    for(let i=0;i<paths;i++){
      let px=x,py=y,pz=z,tone=1/paths
      scatter(nx,ny,nz,(i+.5+du*.99)/paths%1,(i*.6180339887+dv)%1)
      for(let depth=0;depth<3;depth++){
        const dx=dir[0],dy=dir[1],dz=dir[2],t=cast(px,py,pz,dx,dy,dz,60,false,hit)
        if(t<0)break
        const k=t*4,gx=facts[k],gy=facts[k+1],gz=facts[k+2]
        if(gx*dx+gy*dy+gz*dz>0){if(!depth&&hit.t<.10)buried++;break}
        tone*=facts[k+3]
        // Dark surfaces end most paths early; the survivors carry the difference.
        const keep=Math.min(1,facts[k+3]*4);if(random()>keep)break;tone/=keep
        px+=dx*hit.t+gx*.003;py+=dy*hit.t+gy*.003;pz+=dz*hit.t+gz*.003
        for(let c=0;c<4;c++)out[c]+=tone*direct(c,px,py,pz,gx,gy,gz,c===2?4:16)
        scatter(gx,gy,gz,random(),random())
      }
    }
    return buried/paths
  }
}

if(!isMainThread&&workerData?.bake){
  const {scene,texels,where,result,next,paths}=workerData,gather=tracer(scene),out=new Float64Array(4),n=where.length,block=256
  for(let i;(i=Atomics.add(next,0,block))<n;)for(let k=i;k<Math.min(n,i+block);k++){
    const o=6*k,buried=gather(k,texels[o],texels[o+1],texels[o+2],texels[o+3],texels[o+4],texels[o+5],paths,out)
    result.set(out,5*k);result[5*k+4]=buried
  }
  parentPort.postMessage('done')
}else if(process.argv[1]&&import.meta.filename===fs.realpathSync(process.argv[1])){
  const began=performance.now(),paths=+process.argv[2]||48,{buildHall}=await import(hallFile)
  const hall=buildHall(),{room,seat,seats,atlas,kinds,screen}=hall
  const shared=(T,n)=>new T(new SharedArrayBuffer(n*T.BYTES_PER_ELEMENT))
  // Flatten both halves of the room and every seat into world triangles.
  const soup=[],lamps=[[],[],[],[]]
  const lum=(m,i)=>{const s=k=>(m.paint[4*i+k]/255)**2;return .3*s(0)+.55*s(1)+.15*s(2)}
  function flatten(m,[x,y,z,side]) {
    const at=i=>[side*(m.at[3*i]+x),m.at[3*i+1]+y,m.at[3*i+2]+z]
    for(let k=0;k<m.index.length;k+=3){
      const [i,j,l]=side>0?m.index.subarray(k,k+3):[m.index[k],m.index[k+2],m.index[k+1]],a=at(i),b=at(j),c=at(l)
      const u=b.map((v,q)=>v-a[q]),v=c.map((w,q)=>w-a[q]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],area=Math.hypot(...n)
      if(area<1e-9)continue
      const unit=n.map(q=>q/area),kind=m.paint[4*i+3]
      const facing=[0,1,2].reduce((s,q)=>s+unit[q]*(q?m.normals[4*i+q]:side*m.normals[4*i]),0)<0?-1:1
      const channel=kind===kinds.LAMP?0:kind===kinds.ACCENT?1:kind===0?2:kind===kinds.STEP?3:-1
      const normal=unit.map(q=>q*facing)
      if(channel>=0)lamps[channel].push({a,u,v,n:normal,area:area/2})
      soup.push({a,u,v,n:normal,albedo:channel===2?.6:channel>=0?.4:Math.min(.8,lum(m,i)),c:a.map((q,w)=>q+(u[w]+v[w])/3),lo:a.map((q,w)=>Math.min(q,q+u[w],q+v[w])),hi:a.map((q,w)=>Math.max(q,q+u[w],q+v[w]))})
    }
  }
  flatten(room,[0,0,0,1]);flatten(room,[0,0,0,-1])
  const rise=.36,placeOf=s=>[Math.abs(s.x),s.row*rise,s.z,Math.sign(s.x)]
  for(const s of seats)flatten(seat[0],placeOf(s))
  // Median split BVH with a binned surface area heuristic.
  const nodes=[],order=[]
  const build=(node,list)=>{
    const lo=[1/0,1/0,1/0],hi=[-1/0,-1/0,-1/0],cl=[1/0,1/0,1/0],ch=[-1/0,-1/0,-1/0]
    for(const t of list)for(let q=0;q<3;q++){lo[q]=Math.min(lo[q],t.lo[q]);hi[q]=Math.max(hi[q],t.hi[q]);cl[q]=Math.min(cl[q],t.c[q]);ch[q]=Math.max(ch[q],t.c[q])}
    let best=null
    if(list.length>4)for(let q=0;q<3;q++){
      const span=ch[q]-cl[q];if(span<1e-6)continue
      const bins=Array.from({length:12},()=>({n:0,lo:[1/0,1/0,1/0],hi:[-1/0,-1/0,-1/0]})),slot=t=>Math.min(11,Math.floor((t.c[q]-cl[q])/span*12))
      for(const t of list){const b=bins[slot(t)];b.n++;for(let w=0;w<3;w++){b.lo[w]=Math.min(b.lo[w],t.lo[w]);b.hi[w]=Math.max(b.hi[w],t.hi[w])}}
      const area=b=>{const d=b.hi.map((v,w)=>Math.max(0,v-b.lo[w]));return d[0]*d[1]+d[1]*d[2]+d[2]*d[0]},join=(a,b)=>({n:a.n+b.n,lo:a.lo.map((v,w)=>Math.min(v,b.lo[w])),hi:a.hi.map((v,w)=>Math.max(v,b.hi[w]))})
      for(let k=1;k<12;k++){
        const l=bins.slice(0,k).reduce(join),r=bins.slice(k).reduce(join);if(!l.n||!r.n)continue
        const cost=l.n*area(l)+r.n*area(r);if(!best||cost<best.cost)best={cost,left:t=>slot(t)<k}
      }
    }
    if(!best){nodes[node]=[...lo,...hi,order.length,list.length];order.push(...list);return}
    const child=nodes.length;nodes.push(null,null)
    nodes[node]=[...lo,...hi,child,0]
    build(child,list.filter(best.left));build(child+1,list.filter(t=>!best.left(t)))
  }
  nodes.push(null);build(0,soup)
  const scene={nodes:shared(Float32Array,nodes.length*8),tris:shared(Float32Array,order.length*9),facts:shared(Float32Array,order.length*4),lights:[],cdf:[]}
  nodes.forEach((n,i)=>scene.nodes.set(n,8*i))
  order.forEach((t,i)=>{scene.tris.set([...t.a,...t.u,...t.v],9*i);scene.facts.set([...t.n,t.albedo],4*i)})
  for(const list of lamps){
    const l=shared(Float32Array,list.length*12),c=shared(Float64Array,list.length);let sum=0
    list.forEach((t,i)=>{l.set([...t.a,...t.u,...t.v,...t.n],12*i);c[i]=sum+=t.area})
    scene.lights.push(l);scene.cdf.push(c)
  }
  // Rasterise every chart in texture space to find what each texel shows.
  const size=atlas.size,covered=new Uint8Array(size*size),points=[],places=[],boxes=[]
  function chartTexels(m,[x,y,z],ou,ov) {
    const px=i=>m.chart[2*i]*size-.5,py=i=>m.chart[2*i+1]*size-.5
    for(const c of m.charts)boxes.push([c.x+ou,c.y+ov,c.w,c.h])
    const owned=new Set(m.charts.flatMap(c=>Array.from({length:c.n},(_,k)=>c.i+k)))
    for(let k=0;k<m.index.length;k+=3){
      const t=m.index.subarray(k,k+3);if(!owned.has(t[0]))continue
      const [ax,bx,cx]=[...t].map(px),[ay,by,cy]=[...t].map(py),det=(bx-ax)*(cy-ay)-(cx-ax)*(by-ay)
      if(Math.abs(det)<1e-9)continue
      for(let v=Math.ceil(Math.min(ay,by,cy)-.02);v<=Math.max(ay,by,cy)+.02;v++)for(let u=Math.ceil(Math.min(ax,bx,cx)-.02);u<=Math.max(ax,bx,cx)+.02;u++){
        const s=((u-ax)*(cy-ay)-(cx-ax)*(v-ay))/det,r=((bx-ax)*(v-ay)-(u-ax)*(by-ay))/det,q=1-s-r
        const at=(v+ov)*size+u+ou
        if(s<-.02||r<-.02||q<-.02||covered[at])continue
        covered[at]=1
        const mixed=(a,w,n)=>a[w*t[0]+n]*q+a[w*t[1]+n]*s+a[w*t[2]+n]*r,nn=[0,1,2].map(n=>mixed(m.normals,4,n)),l=Math.hypot(...nn)||1
        points.push(mixed(m.at,3,0)+x,mixed(m.at,3,1)+y,mixed(m.at,3,2)+z,nn[0]/l,nn[1]/l,nn[2]/l);places.push(at)
      }
    }
  }
  chartTexels(room,[0,0,0],0,0)
  for(const s of seats)if(s.x>0){
    const tile=s.row*atlas.columns+Math.floor((s.x-1.05)/.9)
    chartTexels(seat[0],placeOf(s),atlas.x+atlas.tile*(tile%atlas.columns),atlas.y+atlas.tile*Math.floor(tile/atlas.columns))
  }
  const texels=shared(Float32Array,points.length),where=shared(Uint32Array,places.length),result=shared(Float32Array,places.length*5),next=shared(Int32Array,1)
  texels.set(points);where.set(places)
  const threads=Math.max(1,Math.min(8,os.availableParallelism()-4))
  console.log(`${order.length} triangles, ${places.length} texels, ${paths} paths, ${threads} threads, setup ${((performance.now()-began)/1000).toFixed(1)} s`)
  await Promise.all(Array.from({length:threads},()=>new Promise((ok,no)=>new Worker(import.meta.filename,{workerData:{bake:true,scene,texels,where,result,next,paths}}).once('message',ok).once('error',no))))
  console.log(`traced in ${((performance.now()-began)/1000).toFixed(1)} s`)
  // Fill texels buried inside other parts, then smooth inside each chart.
  const planes=[0,1,2,3].map(()=>new Float32Array(size*size)),valid=new Uint8Array(size*size)
  places.forEach((at,k)=>{valid[at]=result[5*k+4]<.35?1:0;for(let c=0;c<4;c++)planes[c][at]=result[5*k+c]})
  for(const [x,y,w,h] of boxes){
    for(let pass=0;pass<24;pass++){
      const fill=[]
      for(let v=y;v<y+h;v++)for(let u=x;u<x+w;u++){
        if(valid[v*size+u])continue
        const near=[]
        for(let b=Math.max(y,v-1);b<=Math.min(y+h-1,v+1);b++)for(let a=Math.max(x,u-1);a<=Math.min(x+w-1,u+1);a++)if(valid[b*size+a])near.push(b*size+a)
        if(near.length)fill.push([v*size+u,planes.map(p=>near.reduce((s,i)=>s+p[i],0)/near.length)])
      }
      if(!fill.length)break
      for(const [i,v] of fill){valid[i]=1;planes.forEach((p,c)=>{p[i]=v[c]})}
    }
    // Wide surfaces take larger steps, so slow gradients come out clean.
    for(const p of planes)for(const step of w>14&&h>14?[1,2,4,1]:[1,1]){
      const old=[];for(let v=0;v<h;v++)for(let u=0;u<w;u++)old.push(Math.sqrt(p[(y+v)*size+x+u]))
      for(let v=0;v<h;v++)for(let u=0;u<w;u++){
        const mid=old[v*w+u];let sum=0,weight=0
        for(let b=v-step;b<=v+step;b+=step)for(let a=u-step;a<=u+step;a+=step){
          if(a<0||b<0||a>=w||b>=h)continue
          const s=old[b*w+a],k=(a===u?2:1)*(b===v?2:1)*Math.exp(-((s-mid)**2)/(.02+.05*mid*mid));sum+=s*k;weight+=k
        }
        p[(y+v)*size+x+u]=(sum/weight)**2
      }
    }
  }
  // One exposure per channel, measured where people actually are.
  const picked=places.filter((_,k)=>texels[6*k+4]>.6&&texels[6*k+1]<3.2&&result[5*k+4]<.35)
  const level=planes.map(p=>{const s=picked.map(i=>p[i]).sort((a,b)=>a-b);return s[Math.floor(s.length*.97)]}),white=[.75,.55,.75,.5]
  console.log('exposure',level.map(v=>+v.toPrecision(3)))
  const bytes=new Uint8Array(4*size*size)
  planes.forEach((p,c)=>{for(let v=0;v<size;v++)for(let u=0;u<size;u++)bytes[((c>>1)*size+v)*2*size+(c%2)*size+u]=Math.round(255*Math.sqrt(Math.min(1,p[v*size+u]/level[c]*white[c])))})
  const {chromium}=await import('playwright-core'),browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe'}),page=await browser.newPage()
  const webp=await page.evaluate(async({b64,n})=>{
    const raw=atob(b64),c=document.createElement('canvas');c.width=c.height=n
    const x=c.getContext('2d'),im=x.createImageData(n,n)
    for(let i=0;i<raw.length;i++){im.data[4*i]=im.data[4*i+1]=im.data[4*i+2]=raw.charCodeAt(i);im.data[4*i+3]=255}
    x.putImageData(im,0,0)
    const b=await new Promise(ok=>c.toBlob(ok,'image/webp',.9)),u=new Uint8Array(await b.arrayBuffer());let s=''
    for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768))
    return btoa(s)},{b64:Buffer.from(bytes).toString('base64'),n:2*size})
  await browser.close()
  const file=new URL('../assets/marvel-hall-light.webp',import.meta.url);fs.writeFileSync(file,Buffer.from(webp,'base64'))
  console.log(`marvel-hall-light.webp ${(fs.statSync(file).size/1024).toFixed(0)} KB, stamp ${stampOf(hall)}, ${((performance.now()-began)/1000).toFixed(1)} s`)
}
