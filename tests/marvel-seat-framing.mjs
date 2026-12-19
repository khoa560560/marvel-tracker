// Run with node tests/marvel-seat-framing.mjs. No browser or video fixture needed.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
const src=readFileSync(new URL('../assets/marvel-hall.js',import.meta.url),'utf8')
const {seats,camera,project,screenSize}=runInNewContext(src.replaceAll('export function','function')+';({seats,camera,project,screenSize})')
assert.equal(seats.length,50)
const sizes=[[1920,1080],[1366,850],[2560,1080],[390,844],[844,390]]
const {width:span,top}=screenSize(true)
for(const [w,h] of sizes){
  for(const seat of seats){
    const p={solo:true,x:seat.x,z:seat.z-.1,seat,yaw:Math.atan2(-seat.x,seat.z),tilt:0,zoom:0}
    const cam=camera(p,w,h),plane={style:{}},pw=w===390?960:1920
    assert.equal(cam.eye[0],seat.x)
    assert(Math.abs(cam.eye[2]-seat.z)<.3)
    project(plane,cam,pw)
    const m=plane.style.transform.slice(9,-1).split(',').map(Number)
    const dot=(d,v)=>d.reduce((n,x,i)=>n+x*v[i],0)
    for(const u of [0,pw])for(const v of [0,pw*9/16]){
      const d=[u*span/pw-span/2,top-v*span/pw,0].map((x,i)=>x-cam.eye[i])
      const q=dot(d,cam.forward)
      const x=w/2+cam.ox+cam.f*dot(d,cam.right)/q
      const y=h/2-cam.oy-cam.f*dot(d,cam.up)/q
      assert(q>0&&x>0&&x<w&&y>0&&y<h,seat.id+' outside viewport')
      const z=m[3]*u+m[7]*v+m[15]
      assert(Math.abs(x-w/2-(m[0]*u+m[4]*v+m[12])/z)<1e-5)
      assert(Math.abs(y-h/2-(m[1]*u+m[5]*v+m[13])/z)<1e-5)
    }
  }
}
console.log('PASS',seats.length*sizes.length,'seat/viewport combinations, all screen corners')

