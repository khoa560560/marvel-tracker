// Original 16-bar miniatures. Render only the selected score into one mono PCM buffer.
// A small wavetable keeps synthesis deterministic, including on offline desktops.
const scores = {
  orbit: [108, [50,46,53,48], [0,7,14,15,19,15,14,7], [24,26,31,29,26,22,24,19]],
  ember: [86, [48,52,45,43], [12,7,4,7,12,16,14,7], [28,26,24,19,21,19,16,24]],
  dusk: [122, [45,48,41,43], [0,12,7,19,24,19,12,7], [31,28,26,24,19,24,26,28]]
}
const rate=22050
const wave=Float32Array.from({length:4096},(_,i)=>Math.sin(i*Math.PI/2048))

export function recording(id) {
  const [bpm,bass,arp,lead] = scores[id]
  const beat=60/bpm
  const frames=Math.round((beat*64+2)*rate)
  const mix=new Float32Array(frames)
  function note(pitch,start,length,gain,soft=false){
    const step=440*4096/rate*2**((pitch-69)/12)
    const offset=Math.round(start*rate*beat), n=Math.min(frames-offset,Math.round(length*beat*rate))
    const decay=0.01**(1/n),attack=1/(rate*(soft?.19:.012))
    for(let i=0,level=gain;i<n;i++,level*=decay){
      const phase=(i*step)|0
      mix[offset+i]+=Math.min(i*attack,1,(n-i)/250)*level*
        (wave[phase&4095]+.18*wave[(phase*2)&4095]+.09*wave[(phase*3)&4095])
    }
  }
  for(let bar=0;bar<16;bar++){
    const root=bass[bar%4], time=bar*4
    const third=[45,50,52].includes(root)?3:4
    note(root-12,time,6,.32,true)
    for(const p of [0,third,7])note(root+p,time,7,.135,true)
    arp.forEach((v,i)=>note(root+(v===15?12+third:v),time+i/2,1.75,i%2?.095:.16))
    if(bar>=4&&bar<15)for(let i=0;i<2;i++){
      const p=bass[0]+lead[(bar*2+i)%8]
      note(p,time+2*i,3,.18)
      note(p,time+2*i+.75,2,.054)
    }
    if(bar>=8&&bar<14)for(let i=0;i<4;i++){
      note(34,time+i,.55,.3)
      note(91,time+i+.5,.12,.042)
    }
  }
  const header=new DataView(new ArrayBuffer(44))
  const tag=(offset,str)=>[...str].forEach((c,i)=>header.setUint8(offset+i,c.charCodeAt(0)))
  tag(0,'RIFF');tag(8,'WAVEfmt ');tag(36,'data')
  for(const [i,v] of [[4,36+frames*2],[16,16],[24,rate],[28,rate*2],[40,frames*2]])header.setUint32(i,v,true)
  for(const [i,v] of [[20,1],[22,1],[32,2],[34,16]])header.setUint16(i,v,true)
  const pcm=Int16Array.from(mix,v=>Math.round(30000*Math.min(1,Math.max(-1,v))))
  return new Blob([header,pcm],{type:'audio/wav'})
}

self.onmessage=({data})=>self.postMessage(recording(data))
