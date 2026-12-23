const asset=file=>new URL(file+new URL(import.meta.url).search,import.meta.url)
const {catalog,studio,cover}=await import(asset('music-library.js'))

const paths={
  play:'M7 4v16l13-8Z', pause:'M6 5h4v14H6zM14 5h4v14h-4z',
  prev:'M5 5v14M19 5v14L8 12Z',next:'M19 5v14M5 5v14l11-7Z',
  repeat:'M3 11V9a4 4 0 0 1 4-4h13l-3-3m3 3-3 3M21 13v2a4 4 0 0 1-4 4H4l3 3m-3-3 3-3',
  shuffle:'M3 6h2c6 0 7 12 13 12h3l-3 3m3-3-3-3M3 18h2q3 0 5-4m4-5q2-3 4-3h3l-3-3m3 3-3 3',
  heart:'M12 21 3.8 13C-2 6.2 6 .6 12 7c6-6.4 14-.8 8.2 6Z',
  volume:'M3 9h4l5-4v14l-5-4H3zM16 9q3 3 0 6m3-9q6 6 0 12',
  find:'M18 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
  add:'M12 4v16M4 12h16', down:'M5 9l7 7 7-7',
  wave:'M3 10v4M7.5 6v12M12 3v18M16.5 7v10M21 10v4'
}
const icon=name=>`<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="${['play','pause','prev','next'].includes(name)?'currentColor':'none'}" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`
const button=(id,label,shape=id)=>`<button type="button" data-action="${id}" aria-label="${label}" title="${label}">${icon(shape)}</button>`
const fmt=s=>Number.isFinite(s)?Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'):'–:––'
const normal=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replaceAll('đ','d')
const key='marvel.music.v1.'
function read(k,fallback){
  try{return JSON.parse(localStorage.getItem(key+k))??fallback}catch{return fallback}
}
function save(k,v){
  try{localStorage.setItem(key+k,JSON.stringify(v))}catch{/* Private browsing: session only. */}
}

// Load the official API only on an explicit video request. Never extract audio.
let api
function youtube(){
  if(window.YT?.Player)return Promise.resolve(window.YT)
  if(!api)api=new Promise((resolve,reject)=>{
    const tag=document.createElement('script')
    const previous=window.onYouTubeIframeAPIReady
    const timer=setTimeout(fail,12000)
    function cleanup(){
      clearTimeout(timer)
      window.onYouTubeIframeAPIReady=previous
    }
    function fail(){cleanup();tag.remove();api=null;reject(Error('YouTube'))}
    window.onYouTubeIframeAPIReady=()=>{
      cleanup()
      resolve(window.YT)
      previous?.()
    }
    tag.src='https://www.youtube.com/iframe_api'
    tag.onerror=fail
    document.head.append(tag)
  })
  return api
}

export function mount(panel,disc,close){
  // Static markup only. Metadata and local file names are assigned via textContent.
  panel.innerHTML=`
    <header><strong>${icon('wave')}Marvel Music <b>MINI</b></strong>
      ${button('add','Tệp nhạc và chuyển thư viện')}${button('down','Thu gọn')}
      <input type="file" accept="audio/*" multiple hidden>
    </header>
    <div class="mm-files" hidden>
      <button type="button" data-file="open">Chọn tệp nhạc trên máy</button>
      <button type="button" data-file="export">Xuất danh sách yêu thích</button>
      <button type="button" data-file="import">Nhập thêm bài yêu thích</button>
      <input type="file" accept="application/json,.json" hidden>
    </div>
    <div class="mm-now">
      <div class="mm-screen" hidden></div>
      <div class="mm-meta"><img width="74" height="74" alt="">
        <div class="mm-info"><small></small><h2></h2><p></p></div>
        ${button('like','Yêu thích bài này','heart')}
      </div>
      <div class="mm-time"><span></span><input aria-label="Vị trí phát" type="range" min="0" max="1" step="0.1" value="0"><span></span></div>
      <div class="mm-keys">
        ${button('shuffle','Ngẫu nhiên')}${button('prev','Bài trước')}${button('play','Phát')}${button('next','Bài tiếp')}${button('repeat','Lặp bài')}
      </div>
      <label class="mm-sound">${icon('volume')}<input type="range" aria-label="Âm lượng" min="0" max="100"><output></output></label>
      <p role="status" hidden></p>
    </div>
    <div class="mm-tools">
      <label>${icon('find')}<input type="search" placeholder="Tìm bài hát, nghệ sĩ…" aria-label="Tìm nhạc"></label>
      <select aria-label="Lọc theo phim"></select>
    </div>
    <div class="mm-heading"><span>Thư viện</span><small></small><button type="button" data-action="favorites">${icon('heart')} Yêu thích</button></div>
    <div class="mm-list"></div>`
  const $=s=>panel.querySelector(s), action=s=>$('[data-action="'+s+'"]')
  const search=$('[type=search]'),filter=$('select'),list=$('.mm-list'),screen=$('.mm-screen')
  const picker=$('[type=file]'),volume=$('.mm-sound input'),seek=$('.mm-time input'),status=$('[role=status]')
  const files=$('.mm-files'),transfer=$('.mm-files input')
  action('add').setAttribute('aria-expanded',false)
  function menu(open){
    files.hidden=!open
    action('add').setAttribute('aria-expanded',open)
  }
  const tracks=[studio[0],...catalog,...studio.slice(1)]
  const saved=read('favorites',[])
  const last=read('last','')
  const favorites=new Set(Array.isArray(saved)?saved.filter(id=>tracks.some(t=>t.id===id)):[])
  let track=tracks.find(t=>t.id===last)||tracks[0]
  let shuffle=false,repeat=false,likedOnly=false,playing=false,loading=false
  let audio,objectUrl,worker,video,tick,timeout,generation=0,position=0,duration=0
  const events=new AbortController()
  const listen=(el,type,fn)=>el.addEventListener(type,fn,{signal:events.signal})
  const channel=window.BroadcastChannel?new BroadcastChannel('marvel.music.v1'):null
  const covers=new Map()
  function sleeve(t){
    if(!covers.has(t.art))covers.set(t.art,cover(t.art))
    return covers.get(t.art)
  }
  function message(text=''){
    status.hidden=!text
    delete status.dataset.providerError
    status.textContent=text
  }
  function filtered(){
    const q=normal(search.value.trim())
    return tracks.filter(t=>(!likedOnly||favorites.has(t.id))&&(!filter.value||filter.value===t.film)
      &&normal([t.title,t.artist,t.film].join(' ')).includes(q))
  }
  function renderList(){
    const items=filtered()
    $('.mm-heading small').textContent=items.length
    action('favorites').setAttribute('aria-pressed',likedOnly)
    list.replaceChildren()
    for(const t of items){
      const row=document.createElement('button')
      row.type='button'
      row.dataset.track=t.id
      row.setAttribute('aria-current',t===track)
      row.innerHTML='<img width="39" height="39" alt=""><span><b></b><small></small></span><em></em>'
      row.firstChild.src=sleeve(t)
      row.querySelector('b').textContent=t.title
      row.querySelector('small').textContent=t.artist
      row.title=t.title+' · '+t.film
      row.lastChild.textContent=t.match?'YouTube':t.file?'Tệp':'Studio'
      if(favorites.has(t.id))row.lastChild.insertAdjacentHTML('afterbegin',icon('heart'))
      list.append(row)
    }
    if(!items.length)list.textContent=likedOnly?'Chưa có bài yêu thích phù hợp.':'Không tìm thấy bài hát.'
  }
  let shown
  function render(){
    shown=track
    $('.mm-meta img').src=sleeve(track)
    $('.mm-info small').textContent=track.film
    $('.mm-info h2').textContent=track.title
    $('.mm-info p').textContent=track.artist
    $('.mm-meta').title=[track.title,track.artist,track.film].join(' · ')
    action('like').setAttribute('aria-pressed',favorites.has(track.id))
    action('shuffle').setAttribute('aria-pressed',shuffle)
    action('repeat').setAttribute('aria-pressed',repeat)
    renderList()
  }
  function time(at,total){
    position=Number.isFinite(at)?at:0
    duration=Number.isFinite(total)?total:0
    seek.disabled=!duration
    seek.max=duration||1
    seek.value=position
    seek.style.setProperty('--level',(duration?100*position/duration:0)+'%')
    $('.mm-time span').textContent=fmt(position)
    $('.mm-time span:last-child').textContent=fmt(duration||NaN)
  }
  function state(active,pending=false){
    if(playing===active&&loading===pending)return
    if(active&&!playing)channel?.postMessage('pause')
    playing=active
    loading=pending
    disc.classList.toggle('mm-playing',active)
    const btn=action('play')
    const label=pending?'Hủy tải':active?'Tạm dừng':'Phát'
    btn.setAttribute('aria-label',label)
    btn.title=label
    btn.innerHTML=icon(active||pending?'pause':'play')
    btn.setAttribute('aria-busy',pending)
    clearInterval(tick)
    if(active&&video)tick=setInterval(()=>time(video.getCurrentTime(),video.getDuration()),500)
  }
  function stop(){
    generation++
    clearTimeout(timeout)
    state(false)
    worker?.terminate()
    worker=null
    if(audio){
      audio.onplaying=audio.onpause=audio.onended=audio.onerror=audio.ontimeupdate=audio.onloadedmetadata=null
      audio.pause()
      audio.removeAttribute('src')
      audio.load()
      audio=null
      URL.revokeObjectURL(objectUrl)
    }
    video?.destroy()
    video=null
    screen.replaceChildren()
    screen.hidden=true
    message()
  }
  function pause(){
    if(loading||track.match)stop()
    else audio?.pause()
    state(false)
  }
  function failed(reason){
    stop()
    message(reason)
    if(track.match){
      const link=document.createElement('a')
      link.href='https://www.youtube.com/watch?v='+track.id
      link.textContent='Mở YouTube ↗'
      link.target='_blank'
      link.rel='noopener noreferrer'
      status.append(' ',link)
    }
  }
  function advance(direction,ended=false){
    if(ended&&repeat){time(0,duration);start(track);return}
    const queue=filtered().filter(t=>!ended||!!t.match===!!track.match)
    if(!queue.length){if(ended){stop();time(0,duration)}return}
    const i=queue.indexOf(track)
    const shift=shuffle&&i>=0&&queue.length>1?1+Math.floor(Math.random()*(queue.length-1)):direction
    const next=queue[i<0?(direction>0?0:queue.length-1):(i+shift+queue.length)%queue.length]
    time(0,0)
    start(next)
  }
  async function playVideo(token){
    if(panel.hidden||document.hidden)return stop()
    if(panel.clientHeight<300||panel.clientWidth<260)return failed('Mở rộng cửa sổ để xem video.')
    message('Đang kết nối YouTube…')
    const yt=await youtube()
    if(token!==generation)return
    if(document.hidden||panel.hidden)return stop()
    screen.hidden=false
    panel.scrollTop=0
    // Explicit client identity: localhost and Pages must both send the origin referrer.
    const frame=document.createElement('iframe')
    frame.title=track.title+' – YouTube'
    frame.referrerPolicy='strict-origin-when-cross-origin'
    frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen'
    frame.allowFullscreen=true
    const query=new URLSearchParams({enablejsapi:'1',origin:location.origin,playsinline:'1',autoplay:'0'})
    frame.src='https://www.youtube.com/embed/'+track.id+'?'+query
    screen.append(frame)
    const unavailable=(code='timeout')=>{
      if(token!==generation)return
      failed(code===101||code===150?'YouTube không cho phát nhúng bài này.':'Video chưa khả dụng.')
      status.dataset.providerError=String(code)
    }
    timeout=setTimeout(unavailable,15000)
    let verified=false
    video=new yt.Player(frame,{
      width:'100%',height:'100%',videoId:track.id,
      playerVars:{origin:location.origin,playsinline:1,autoplay:0},
      events:{
        onError:({data})=>unavailable(data??'unknown'),
        onReady:({target})=>{
          if(token!==generation)return
          target.setVolume(+volume.value)
          target.cueVideoById({videoId:track.id,startSeconds:position})
        },
        onAutoplayBlocked:()=>{
          if(token!==generation)return
          state(false)
          message('Bấm phát trên video YouTube.')
        },
        onStateChange:({data,target})=>{
          if(token!==generation)return
          if(panel.hidden||document.hidden)return stop()
          if(data===5||data===1){
            const meta=target.getVideoData?.()
            // Metadata may be empty during CUED; don't reject an exact embed ID before playback.
            if((meta?.video_id&&meta.video_id!==track.id)||(meta?.title&&!normal(meta.title).includes(track.match)))return unavailable('metadata-mismatch')
            clearTimeout(timeout)
            message('YouTube sẽ dừng khi thu gọn.')
            if(data===5&&!verified){verified=true;target.playVideo();return}
          }
          if(data===1)state(true)
          if(data===2)state(false)
          if(data===3)state(false,true)
          if(data===0)advance(1,true)
        }
      }
    })
  }
  function playAudio(blob,token){
    if(token!==generation)return
    worker?.terminate()
    worker=null
    objectUrl=URL.createObjectURL(blob)
    audio=new Audio(objectUrl)
    audio.volume=volume.value/100
    audio.onplaying=()=>{if(token===generation)state(true)}
    audio.onpause=()=>{if(token===generation)state(false)}
    audio.onloadedmetadata=()=>{
      if(token!==generation)return
      if(position&&position<audio.duration)audio.currentTime=position
      time(audio.currentTime,audio.duration)
    }
    audio.ontimeupdate=()=>{if(token===generation&&!panel.hidden)time(audio.currentTime,audio.duration)}
    audio.onended=()=>{if(token===generation)advance(1,true)}
    audio.onerror=()=>{if(token===generation)failed('Tệp nhạc không đọc được.')}
    resume()
  }
  function resume(){
    if(video){video.playVideo();return}
    if(!audio)return start(track)
    const token=generation
    state(false,true)
    audio.play().catch(()=>{if(token===generation)failed('Không phát được. Hãy thử lại hoặc chọn tệp khác.')})
  }
  function start(t){
    stop()
    if(track!==t)time(0,0)
    track=t
    if(!t.file)save('last',t.id)
    menu(false)
    if(!panel.hidden&&shown!==track)render()
    state(false,true)
    const token=generation
    if(t.match){
      playVideo(token).catch(()=>{if(token===generation)failed('Không kết nối được YouTube.')})
    }else if(t.file)playAudio(t.file,token)
    else{
      try{
        worker=new Worker(asset('music-studio.js'),{type:'module'})
        worker.onmessage=e=>playAudio(e.data,token)
        worker.onerror=()=>{if(token===generation)failed('Không tải được nhạc riêng.')}
        worker.postMessage(t.id)
      }catch{failed('Trình duyệt chưa hỗ trợ nhạc riêng.')}
    }
  }
  function adjust(){
    if(audio)audio.volume=volume.value/100
    video?.setVolume?.(+volume.value)
    volume.style.setProperty('--level',volume.value+'%')
    $('output').textContent=volume.value+'%'
  }
  volume.value=read('volume',55)
  adjust()
  listen(volume,'input',adjust)
  listen(volume,'change',()=>save('volume',+volume.value))
  listen(seek,'input',()=>{
    if(audio)audio.currentTime=+seek.value
    video?.seekTo?.(+seek.value,true)
    time(+seek.value,duration)
  })
  listen(action('down'),'click',close)
  const ids=()=>tracks.filter(t=>!t.file&&favorites.has(t.id)).map(t=>t.id)
  listen(action('add'),'click',()=>menu(files.hidden))
  listen(files,'click',e=>{
    const type=e.target.dataset.file
    if(!type)return
    menu(false)
    if(type==='open')picker.click()
    if(type==='import')transfer.click()
    if(type==='export'){
      const a=document.createElement('a')
      const data=JSON.stringify({format:'marvel-music-v1',favorites:ids()})
      a.download='marvel-music.json'
      a.href=URL.createObjectURL(new Blob([data],{type:'application/json'}))
      a.click()
      setTimeout(()=>URL.revokeObjectURL(a.href),1000)
    }
  })
  listen(transfer,'change',async()=>{
    const file=transfer.files[0]
    transfer.value=''
    if(!file)return
    try{
      if(file.size>16384)throw Error()
      const data=JSON.parse(await file.text())
      if(data.format!=='marvel-music-v1'||!Array.isArray(data.favorites))throw Error()
      const before=favorites.size
      for(const t of tracks)if(!t.file&&data.favorites.includes(t.id))favorites.add(t.id)
      save('favorites',ids())
      render()
      message('Đã thêm '+(favorites.size-before)+' bài vào danh sách yêu thích.')
    }catch{message('Hãy chọn danh sách xuất từ Marvel Music Mini.')}
  })
  listen(picker,'change',()=>{
    const files=Array.from(picker.files).filter(f=>f.type.startsWith('audio/'))
    picker.value=''
    if(!files.length){message('Hãy chọn tệp âm thanh.');return}
    const film='Trên máy'
    if(!tracks.some(t=>t.file))filter.add(new Option(film,film))
    for(const file of files){
      if(tracks.some(t=>t.file?.name===file.name&&t.file.size===file.size&&t.file.lastModified===file.lastModified))continue
      const [artist,...name]=file.name.replace(/\.[^.]+$/,'').split(' - ')
      tracks.push({id:'file-'+tracks.length,title:name.join(' - ')||artist,artist:name.length?artist:'Nhạc của bạn',film,file,art:tracks.length%15})
    }
    search.value=''
    likedOnly=false
    filter.value=film
    renderList()
    list.scrollTop=0
    message('Tệp và yêu thích trên máy chỉ dùng trong phiên này.')
  })
  listen(action('play'),'click',()=>{
    if(video&&playing)video.pauseVideo()
    else if(playing||loading)pause()
    else resume()
  })
  listen(action('prev'),'click',()=>advance(-1))
  listen(action('next'),'click',()=>advance(1))
  listen(action('like'),'click',()=>{
    if(!favorites.delete(track.id))favorites.add(track.id)
    save('favorites',ids())
    render()
  })
  listen(action('favorites'),'click',()=>{likedOnly=!likedOnly;renderList()})
  listen(action('shuffle'),'click',()=>{shuffle=!shuffle;action('shuffle').setAttribute('aria-pressed',shuffle)})
  listen(action('repeat'),'click',()=>{repeat=!repeat;action('repeat').setAttribute('aria-pressed',repeat)})
  listen(list,'click',e=>{
    const t=tracks.find(t=>t.id===e.target.closest('button')?.dataset.track)
    if(t)start(t)
  })
  filter.add(new Option('Tất cả phim',''))
  for(const name of [...new Set(tracks.map(t=>t.film))].sort())filter.add(new Option(name,name))
  listen(filter,'change',()=>{renderList();list.scrollTop=0})
  listen(search,'input',()=>{renderList();list.scrollTop=0})
  listen(document,'keydown',e=>{if(!panel.hidden&&e.key==='Escape')close()})
  listen(document,'pointerdown',e=>{
    if(!panel.hidden&&!panel.contains(e.target)&&!disc.contains(e.target))close()
  })
  // A provider video must stay visible, including on short landscape screens.
  const visibility=new IntersectionObserver(([entry])=>{
    if(video&&!screen.hidden&&entry.intersectionRatio<.6&&entry.boundingClientRect.height)pause()
  },{threshold:.6})
  visibility.observe(screen)
  listen(document,'visibilitychange',()=>{if(document.hidden&&track.match)stop()})
  listen(window,'pagehide',stop)
  if(channel)channel.onmessage=pause
  return {
    expand(){
      if(audio)time(audio.currentTime,audio.duration)
      else time(position,duration)
      if(shown!==track)render()
    },
    collapse(){menu(false);if(track.match)stop()},
    suspend(){
      if(audio)time(audio.currentTime,audio.duration)
      stop()
    },
    destroy(){
      visibility.disconnect()
      events.abort()
      channel?.close()
      stop()
      panel.replaceChildren()
    }
  }
}
