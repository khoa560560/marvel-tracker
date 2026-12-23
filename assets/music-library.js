// No copies of commercial recordings. IDs refer to the provider's visible player.
// The last field is a title fragment expected from YouTube before playback.
const videos = [
  ['ApXoWvfEYVU', 'Sunflower', 'Post Malone, Swae Lee', 'Spider-Man: Into the Spider-Verse', 'sunflower'],
  ['JQbjS0_ZfJ0', 'All The Stars', 'Kendrick Lamar, SZA', 'Black Panther', 'all the stars'],
  ['Mx_OexsUI2M', 'Lift Me Up', 'Rihanna', 'Black Panther: Wakanda Forever', 'lift me up'],
  ['Eo-KmOd3i7s', 'Bye Bye Bye', '*NSYNC', 'Deadpool & Wolverine', 'bye bye bye'],
  ['xRQnJyP77tY', 'Shoot to Thrill', 'AC/DC', 'Iron Man 2', 'shoot to thrill'],
  ['pAgnJDJN4VA', 'Back In Black', 'AC/DC', 'Iron Man', 'back in black'],
  ['bc0KhhjJP98', 'Come and Get Your Love', 'Redbone', 'Guardians of the Galaxy', 'come and get your love'],
  ['s7dTBoW5H9k', 'Mr. Blue Sky', 'Electric Light Orchestra', 'Guardians of the Galaxy Vol. 2', 'blue sky'],
  ['1w7OgIMMRc4', "Sweet Child O' Mine", "Guns N’ Roses", 'Thor: Love and Thunder', 'sweet child'],
  ['P3Y8OWkiUts', 'Immigrant Song', 'Led Zeppelin', 'Thor: Ragnarok', 'immigrant song'],
  ['bWcASV2sey0', 'Holding Out for a Hero', 'Bonnie Tyler', 'Loki', 'holding out for a hero'],
  ['UDDYfO5dohA', 'A Man Without Love', 'Engelbert Humperdinck', 'Moon Knight', 'a man without love'],
  ['XNCQZ0wxphY', 'The Avengers', 'Alan Silvestri', 'The Avengers', 'the avengers'],
  ['wYIbH2I5GZk', 'The Avengers', 'Alan Silvestri', 'Avengers: Infinity War', 'the avengers'],
  ['F_mhWxOjxp4', 'Portals', 'Alan Silvestri', 'Avengers: Endgame', 'portals'],
  ['NeSI820D2vM', 'Doctor Doom', 'Alan Silvestri', 'Avengers: Doomsday', 'doctor doom'],
  ['Wi0uidHWFfw', 'Last Dance', 'Alan Silvestri', 'Avengers: Doomsday', 'last dance'],
]

// Rights-holder or official artist channel verified against the provider listing.
const publishers = ["Post Malone","Kendrick Lamar","Rihanna","NSYNC","AC/DC","AC/DC","Redbone","ELO","Guns N' Roses","Led Zeppelin","Bonnie Tyler","Engelbert Humperdinck","MarvelMusicVEVO","MarvelMusicVEVO","MarvelMusicVEVO","MarvelMusicVEVO","MarvelMusicVEVO"]
export const catalog = videos.map(([id, title, artist, film, match], i) =>
  ({id, title, artist, film, match, publisher:publishers[i], art:i+1}))

// Independent instrumentals, deliberately separate from the licensed soundtrack list.
export const studio = [
  {id:'orbit', title:'Neon Orbit', art:0},
  {id:'ember', title:'Afterglow', art:13},
  {id:'dusk', title:'Midnight Signal', art:14}
].map(t => ({...t, artist:'Mini Studio', film:'Nhạc riêng', original:true}))

// Original square sleeves. No thumbnail or poster requests, including in offline mode.
const palette = [
  ['20114e','ff506b','ffc47f'], ['093559','16c8bb','ffdc45'], ['221151','9156ec','ebc5ff'],
  ['053446','0181a0','ffe3ab'], ['4e0519','fd313a','ffc544'], ['7d1e0c','ed540d','ffe6a2'],
  ['060a15','353d53','ff474c'], ['3a2453','dc764b','ffdb83'], ['204ab0','51dafe','fffeb5'],
  ['5c0756','ff3389','64f7ff'], ['18366e','9b42db','fec649'], ['083c31','028466','ffd08a'],
  ['0c1021','6473aa','f9edd9'], ['4f1021','ff6125','ffec9d'], ['08124d','1259b2','65f5ea']
]
export function cover(n) {
  const [night,sky,sun]=palette[n%palette.length].map(c=>'#'+c)
  const rays=Array.from({length:16},(_,i)=>
    '<ellipse rx="7" ry="24" cy="-19" transform="rotate('+i*22.5+')" />').join('')
  const motif = n===1 ? `<g transform="translate(56 47)" fill="${sun}">${rays}<circle r="15" fill="${night}"/></g>`
    : n===5||n===6||n===9||n===10 ? `<path d="M60 6 18 57h27L32 95l53-57H57L78 6Z" fill="${sun}" />`
    : n===12 ? `<circle cx="51" cy="45" r="32" fill="${sun}"/><circle cx="63" cy="33" r="30" fill="${night}"/>`
    : `<circle cx="54" cy="47" r="26" fill="${sun}"/>
       <path stroke="${sky}" stroke-width="1.7" d="M20 48h64M20 53h64M20 58h64M20 63h64"/>
       <ellipse cx="54" cy="47" rx="48" ry="8" transform="rotate(-24 54 47)" fill="none" stroke="white"/>`
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <linearGradient id="a" x2="0" y2="1"><stop stop-color="${night}"/><stop offset=".7" stop-color="${sky}"/><stop offset="1" stop-color="${night}"/></linearGradient>
    <path fill="url(#a)" d="M0 0H100V100H0Z"/>
    <path fill="white" d="M11 26h1v1h-1ZM21 11h2v2h-2ZM82 24h1v1h-1ZM75 9h1v1h-1ZM34 22h1v1h-1ZM7 48h1v1H7Z"/>
    ${motif}
    <path fill="${night}" opacity=".8" d="m0 56 9 6 8-4 22 14 14-3 7 2 20-14 8 3 12-6v46H0Z"/>
    <path fill="#090819" d="M0 66 13 73 20 70 44 79 63 76 83 66 88 68 100 61V100H0Z"/>
    <path fill="${sky}" d="M53 77Q26 81 54 86T21 100H56Q82 91 58 86T53 77"/>
  </svg>`
  return 'data:image/svg+xml,'+encodeURIComponent(svg)
}
