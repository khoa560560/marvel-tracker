
const _APP_VERSION="2026.12.26-marvelhall.33";
// Clean up legacy Workbox SW caches without touching localStorage/IndexedDB user data
try{
  if(typeof navigator!=="undefined"&&"serviceWorker"in navigator){
    navigator.serviceWorker.getRegistrations().then(rs=>rs.forEach(r=>r.unregister().catch(()=>{}))).catch(()=>{});
  }
  if(typeof caches!=="undefined"&&caches.keys){
    caches.keys().then(ks=>ks.forEach(k=>{if(/workbox|precache/i.test(k))caches.delete(k).catch(()=>{})})).catch(()=>{});
  }
}catch{}
const _MV_STONES=[
  {id:"space",name:"Space",vi:"Không Gian",color:"#3b82f6"},
  {id:"mind",name:"Mind",vi:"Tâm Trí",color:"#facc15"},
  {id:"reality",name:"Reality",vi:"Thực Tại",color:"#ef4444"},
  {id:"power",name:"Power",vi:"Sức Mạnh",color:"#a855f7"},
  {id:"time",name:"Time",vi:"Thời Gian",color:"#22c55e"},
  {id:"soul",name:"Soul",vi:"Linh Hồn",color:"#f97316"}
];
/* === T1 ESPORTS 3D CINEMA — ULTIMATE CHAMPIONSHIP EXPERIENCE === */
const _T1_LIGHT_MODES={
  standby:{id:"standby",label:"Chờ chiếu",accent:"#E4002B",glow:"rgba(228,0,43,0.34)",spot:"rgba(228,0,43,0.22)",bg:d=>`radial-gradient(ellipse at 50% 24%, rgba(228,0,43,${(d*0.0026).toFixed(2)}), #0d0d11 54%, #080809 100%)`},
  playing:{id:"playing",label:"Đang chiếu",accent:"#222328",glow:"rgba(228,0,43,0.16)",spot:"rgba(228,0,43,0.08)",bg:()=>`radial-gradient(ellipse at 50% 28%, rgba(228,0,43,0.09), #09090b 52%, #060608 100%)`},
  championship:{id:"championship",label:"Championship",accent:"#D4AF37",glow:"rgba(212,175,55,0.38)",spot:"rgba(212,175,55,0.24)",bg:d=>`radial-gradient(ellipse at 50% 22%, rgba(212,175,55,${(d*0.0028).toFixed(2)}), rgba(228,0,43,${(d*0.0018).toFixed(2)}) 46%, #080809 84%)`},
  focus:{id:"focus",label:"Focus",accent:"#F4F4F5",glow:"rgba(255,255,255,0.06)",spot:"transparent",bg:()=>`#060608`},
  lowspec:{id:"lowspec",label:"Máy yếu",accent:"#71717a",glow:"transparent",spot:"transparent",bg:()=>`#080809`}
};

const _T1_WORLDS_HISTORY=[
  {year:2013,title:"WORLDS 2013",era:"SK Telecom T1",venue:"Los Angeles, USA",finals:"SKT T1 3–0 Royal Club",mvp:"Faker (Mid)",roster:["Impact","Bengi","Faker","Piglet","PoohManDu"],poster:"./assets/t1-2013.jpg?v=2",glow:"#E4002B",note:"Chức vô địch Thế giới đầu tiên — khởi đầu kỷ nguyên thống trị của SKT T1."},
  {year:2015,title:"WORLDS 2015",era:"SK Telecom T1",venue:"Berlin, Germany",finals:"SKT T1 3–1 KOO Tigers",mvp:"MaRin (Top)",roster:["MaRin","Bengi","Faker / Easyhoon","Bang","Wolf"],poster:"./assets/t1-2015.jpg?v=2",glow:"#FF1744",note:"Hành trình áp đảo bậc nhất lịch sử CKTG với chỉ 1 ván thua suốt cả giải."},
  {year:2016,title:"WORLDS 2016",era:"SK Telecom T1",venue:"Los Angeles, USA",finals:"SKT T1 3–2 Samsung Galaxy",mvp:"Faker (Mid)",roster:["Duke","Bengi / Blank","Faker","Bang","Wolf"],poster:"./assets/t1-2016.jpg?v=2",glow:"#D4AF37",note:"Đội tuyển đầu tiên bảo vệ thành công ngôi vương Worlds sau 5 ván kinh điển."},
  {year:2023,title:"WORLDS 2023",era:"T1",venue:"Seoul, South Korea",finals:"T1 3–0 Weibo Gaming",mvp:"Zeus (Top)",roster:["Zeus","Oner","Faker","Gumayusi","Keria"],poster:"./assets/t1-2023.jpg?v=2",glow:"#E4002B",note:"Trở lại đỉnh thế giới ngay trên sân nhà Gocheok Sky Dome sau 7 năm chờ đợi."},
  {year:2024,title:"WORLDS 2024",era:"T1",venue:"London, UK",finals:"T1 3–2 Bilibili Gaming",mvp:"Faker (Mid)",roster:["Zeus","Oner","Faker","Gumayusi","Keria"],poster:"./assets/t1-2024.jpg?v=2",glow:"#D4AF37",note:"Ngôi sao thứ 5 tại O2 Arena — Faker trở thành tuyển thủ đầu tiên 5 lần vô địch."},
  {year:2025,title:"WORLDS 2025",era:"T1",venue:"Chengdu, China",finals:"T1 3–2 KT Rolster",mvp:"Gumayusi (Bot)",roster:["Doran","Oner","Faker","Gumayusi","Keria"],poster:"./assets/t1-2025.jpg?v=2",glow:"#FF1744",note:"Hoàn tất cú 3-Peat lịch sử (2023–2024–2025) và ngôi sao thứ 6 của T1."}
];

const _T1_LEGENDS_ERA=[
  {name:"Faker",real:"Lee Sang-hyeok",role:"MID",era:"2013 – Hiện tại",badge:"6× WORLDS",accent:"#D4AF37",ach:"6× Vô địch Worlds (2013, 2015, 2016, 2023, 2024, 2025) · Hall of Legends đầu tiên"},
  {name:"Bengi",real:"Bae Seong-woong",role:"JUNGLE",era:"2013 – 2016",badge:"3× WORLDS",accent:"#E4002B",ach:"3× Vô địch Worlds (2013, 2015, 2016) · 'The Right Hand of God'"},
  {name:"MaRin",real:"Jang Gyeong-hwan",role:"TOP",era:"2013 – 2015",badge:"WORLDS MVP",accent:"#D4AF37",ach:"Vô địch Worlds 2015 & Finals MVP · Đội trưởng SKT T1 2015"},
  {name:"Bang",real:"Bae Jun-sik",role:"BOT",era:"2013 – 2018",badge:"2× WORLDS",accent:"#E4002B",ach:"2× Vô địch Worlds (2015, 2016) · 2× Vô địch MSI (2016, 2017)"},
  {name:"Wolf",real:"Lee Jae-wan",role:"SUPPORT",era:"2013 – 2018",badge:"2× WORLDS",accent:"#E4002B",ach:"2× Vô địch Worlds (2015, 2016) · MSI 2017 Finals MVP"},
  {name:"Duke",real:"Lee Ho-seong",role:"TOP",era:"2016",badge:"WORLDS 2016",accent:"#C0C0C0",ach:"Vô địch Worlds 2016 & MSI 2016 cùng SKT T1"},
  {name:"Huni",real:"Heo Seung-hoon",role:"TOP",era:"2017",badge:"MSI 2017",accent:"#C0C0C0",ach:"Vô địch LCK Mùa Xuân 2017 & MSI 2017 · Á quân Worlds 2017"},
  {name:"Peanut",real:"Han Wang-ho",role:"JUNGLE",era:"2017",badge:"MSI 2017",accent:"#C0C0C0",ach:"Vô địch LCK Mùa Xuân 2017 & MSI 2017 cùng SKT T1"},
  {name:"Zeus",real:"Choi Woo-je",role:"TOP",era:"2020 – 2024",badge:"2× WORLDS",accent:"#D4AF37",ach:"2× Vô địch Worlds (2023, 2024) · Worlds 2023 Finals MVP"},
  {name:"Oner",real:"Mun Hyeon-jun",role:"JUNGLE",era:"2020 – Hiện tại",badge:"3× WORLDS",accent:"#D4AF37",ach:"3× Vô địch Worlds liên tiếp (2023, 2024, 2025) · Trụ cột rừng T1"},
  {name:"Gumayusi",real:"Lee Min-hyeong",role:"BOT",era:"2018 – 2025",badge:"3× WORLDS",accent:"#D4AF37",ach:"3× Vô địch Worlds (2023, 2024, 2025) · Worlds 2025 Finals MVP"},
  {name:"Keria",real:"Ryu Min-seok",role:"SUPPORT",era:"2020 – Hiện tại",badge:"3× WORLDS",accent:"#D4AF37",ach:"3× Vô địch Worlds liên tiếp (2023, 2024, 2025) · Support thiên tài LCK"}
];

const _T1_CURRENT_ROSTER=[
  {name:"Doran",real:"Choi Hyeon-jun",role:"TOP",tag:"2026 ACTIVE",ach:"Vô địch Worlds 2025 cùng T1 · Nhiều lần vô địch LCK"},
  {name:"Oner",real:"Mun Hyeon-jun",role:"JUNGLE",tag:"2026 ACTIVE",ach:"3× Vô địch Worlds liên tiếp (2023 · 2024 · 2025)"},
  {name:"Faker",real:"Lee Sang-hyeok",role:"MID",tag:"CAPTAIN · 6★",ach:"6× Vô địch Worlds · Đội trưởng huyền thoại của T1"},
  {name:"Peyz",real:"Kim Su-hwan",role:"BOT",tag:"2026 ACTIVE",ach:"Gia nhập đội hình chính T1 mùa giải 2026 · Vô địch MSI 2024"},
  {name:"Keria",real:"Ryu Min-seok",role:"SUPPORT",tag:"2026 ACTIVE",ach:"3× Vô địch Worlds liên tiếp (2023 · 2024 · 2025)"}
];

const _T1_REACTIONS=["T1 FIGHTING!","Faker!","ACE!","PENTAKILL!","WORLD CHAMPIONS!","LET'S GO T1!"];

function _T1FxOverlay({activeFx,onClear}){
  if(!activeFx||!activeFx.fx)return null;
  const id=activeFx.fx.id;
  const col=activeFx.fx.color||"#E4002B";
  return C.jsxs("div",{
    key:activeFx.uid,
    style:{position:"absolute",inset:0,zIndex:26,pointerEvents:"none",overflow:"hidden",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"},
    children:[
      // 1. T1 CHAMPIONSHIP RED
      id==="championship_red"&&C.jsxs("div",{style:{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center"},children:[
        C.jsx("div",{style:{position:"absolute",inset:0,background:"radial-gradient(ellipse at 50% 45%, rgba(228,0,43,0.46), rgba(8,8,8,0.18) 60%, transparent 82%)"}}),
        C.jsx("div",{className:"t1-spotlight-sweep",style:{position:"absolute",top:"-10%",left:"18%",width:"26%",height:"125%",background:"linear-gradient(180deg, rgba(255,23,68,0.48), transparent 80%)",filter:"blur(10px)"}}),
        C.jsx("div",{className:"t1-spotlight-sweep",style:{position:"absolute",top:"-10%",right:"18%",width:"26%",height:"125%",background:"linear-gradient(180deg, rgba(228,0,43,0.45), transparent 80%)",filter:"blur(10px)",animationDelay:"0.8s"}}),
        C.jsxs("div",{className:"text-center",style:{zIndex:2},children:[
          C.jsx("img",{src:"./assets/t1-logo.svg",alt:"T1",style:{height:"58px",width:"auto",margin:"0 auto",filter:"drop-shadow(0 0 28px #E4002B)"}}),
          C.jsx("div",{className:"mt-2 text-lg font-black uppercase tracking-[0.3em] text-white sm:text-2xl",style:{textShadow:"0 0 24px #E4002B, 0 0 42px #FF1744"},children:"T1 CHAMPIONSHIP RED"})
        ]})
      ]}),

      // 2. WORLDS VICTORY (Fireworks, Red & Gold Confetti, Trophy)
      id==="worlds_victory"&&C.jsxs("div",{style:{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center"},children:[
        C.jsx("div",{style:{position:"absolute",inset:0,background:"radial-gradient(circle at 50% 42%, rgba(212,175,55,0.34), rgba(228,0,43,0.22) 52%, transparent 78%)"}}),
        [0,1,2].map(i=>C.jsx("div",{className:"t1-firework-ring",style:{position:"absolute",top:(16+i*18)+"%",left:(22+i*28)+"%",width:"130px",height:"130px",borderRadius:"999px",border:"2px solid "+(i%2===0?"#D4AF37":"#FF1744"),boxShadow:"0 0 24px "+(i%2===0?"#D4AF37":"#E4002B"),animationDelay:(i*0.45)+"s"}},i)),
        Array.from({length:22}).map((_,i)=>C.jsx("span",{className:"t1-confetti-piece",style:{position:"absolute",top:"-18px",left:(3+i*4.4)+"%",width:i%2===0?"8px":"6px",height:i%2===0?"16px":"11px",borderRadius:"2px",background:i%3===0?"#D4AF37":i%3===1?"#E4002B":"#FFFFFF",boxShadow:"0 0 8px "+(i%3===0?"#D4AF37":"#FF1744"),animationDelay:(i%7)*0.24+"s"}},i)),
        C.jsxs("div",{className:"t1-trophy-glow text-center",style:{zIndex:2},children:[
          C.jsxs("svg",{viewBox:"0 0 120 120",style:{width:"84px",height:"84px",margin:"0 auto"},children:[
            C.jsx("path",{d:"M34 22 H86 V48 C86 68 74 80 60 84 C46 80 34 68 34 48 Z",fill:"url(#t1GoldGrad)",stroke:"#fff6d6",strokeWidth:"2"}),
            C.jsx("path",{d:"M34 28 H20 C20 48 26 58 36 58",fill:"none",stroke:"#D4AF37",strokeWidth:"4",strokeLinecap:"round"}),
            C.jsx("path",{d:"M86 28 H100 C100 48 94 58 84 58",fill:"none",stroke:"#D4AF37",strokeWidth:"4",strokeLinecap:"round"}),
            C.jsx("rect",{x:"52",y:"82",width:"16",height:"14",fill:"#D4AF37"}),
            C.jsx("rect",{x:"38",y:"96",width:"44",height:"10",rx:"3",fill:"#b8891e",stroke:"#f5e3a3",strokeWidth:"1.5"}),
            C.jsxs("defs",{children:[C.jsxs("linearGradient",{id:"t1GoldGrad",x1:"0",y1:"0",x2:"1",y2:"1",children:[C.jsx("stop",{offset:"0%",stopColor:"#fff2b2"}),C.jsx("stop",{offset:"48%",stopColor:"#D4AF37"}),C.jsx("stop",{offset:"100%",stopColor:"#8f6b10"})]})]})
          ]}),
          C.jsx("p",{style:{color:"#D4AF37",letterSpacing:"0.32em"},className:"mt-1 text-[10px] font-black uppercase",children:"★ ★ ★ ★ ★ ★   6× WORLD CHAMPIONS"}),
          C.jsx("div",{className:"mt-0.5 text-xl font-black uppercase tracking-[0.22em] text-white sm:text-3xl",style:{textShadow:"0 0 22px #D4AF37, 0 0 38px #E4002B"},children:"WORLDS VICTORY"})
        ]})
      ]}),

      // 3. FAKER LEGENDARY MOMENT
      id==="faker_moment"&&C.jsxs("div",{style:{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"},children:[
        C.jsx("div",{style:{position:"absolute",inset:0,background:"radial-gradient(ellipse at 50% 42%, rgba(255,255,255,0.22), rgba(228,0,43,0.18) 38%, rgba(4,4,6,0.72) 78%)"}}),
        C.jsx("div",{className:"t1-holo-scan",style:{position:"absolute",left:0,right:0,height:"22%",background:"linear-gradient(180deg, transparent, rgba(212,175,55,0.22), transparent)"}}),
        C.jsxs("div",{className:"text-center",style:{zIndex:2,padding:"0 1rem"},children:[
          C.jsx("p",{style:{color:"#D4AF37",letterSpacing:"0.38em",fontFamily:"monospace"},className:"text-[10px] font-black uppercase",children:"HALL OF LEGENDS · MID LANE · #1"}),
          C.jsx("div",{className:"mt-1 text-2xl font-black uppercase tracking-[0.24em] text-white sm:text-4xl",style:{textShadow:"0 0 26px rgba(255,255,255,0.75), 0 0 44px #E4002B"},children:"FAKER"}),
          C.jsx("p",{style:{color:"#E4002B",letterSpacing:"0.26em",textShadow:"0 0 18px rgba(228,0,43,0.85)"},className:"mt-1 text-xs font-black uppercase sm:text-sm",children:"THE UNKILLABLE DEMON KING"})
        ]})
      ]}),

      // 4. T1 ENERGY SURGE
      id==="energy_surge"&&C.jsxs("div",{style:{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center"},children:[
        C.jsx("div",{style:{position:"absolute",inset:0,background:"radial-gradient(ellipse at 50% 50%, rgba(255,23,68,0.28), transparent 72%)"}}),
        [0,1].map(side=>C.jsxs("div",{style:{position:"absolute",top:0,bottom:0,[side===0?"left":"right"]:"0",width:"14%",overflow:"hidden"},children:[
          C.jsx("div",{className:"t1-energy-wave",style:{position:"absolute",left:0,right:0,height:"45%",background:"linear-gradient(180deg, transparent, rgba(255,23,68,0.88), rgba(212,175,55,0.55), transparent)",filter:"blur(6px)"}}),
          C.jsx("div",{className:"t1-energy-wave",style:{position:"absolute",left:0,right:0,height:"38%",background:"linear-gradient(180deg, transparent, rgba(228,0,43,0.8), transparent)",filter:"blur(4px)",animationDelay:"0.8s"}})
        ]},side)),
        C.jsxs("div",{className:"text-center",style:{zIndex:2},children:[
          C.jsx("div",{className:"text-lg font-black uppercase tracking-[0.34em] text-white sm:text-2xl",style:{textShadow:"0 0 26px #FF1744"},children:"T1 ENERGY SURGE"}),
          C.jsx("div",{className:"t1-led-beam mx-auto mt-2 h-1 w-48 rounded-full",style:{background:"linear-gradient(90deg, transparent, #FF1744, #D4AF37, #FF1744, transparent)",boxShadow:"0 0 18px #FF1744"}})
        ]})
      ]}),

      // 5. CHAMPIONSHIP GOLDEN AURA
      id==="golden_aura"&&C.jsxs("div",{style:{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center"},children:[
        C.jsx("div",{style:{position:"absolute",inset:0,boxShadow:"inset 0 0 70px rgba(212,175,55,0.58), inset 0 0 140px rgba(228,0,43,0.22)",border:"2px solid rgba(212,175,55,0.68)"}}),
        C.jsxs("div",{className:"t1-trophy-glow text-center",style:{zIndex:2},children:[
          C.jsx("img",{src:"./assets/t1-logo.svg",alt:"T1",style:{height:"54px",width:"auto",margin:"0 auto",filter:"drop-shadow(0 0 24px #D4AF37)"}}),
          C.jsx("p",{style:{color:"#D4AF37",letterSpacing:"0.34em"},className:"mt-2 text-xs font-black uppercase",children:"CHAMPIONSHIP GOLDEN AURA · 6★"})
        ]})
      ]}),

      // 6. ARENA ENTRANCE
      id==="arena_entrance"&&C.jsxs("div",{style:{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:"radial-gradient(ellipse at 50% 45%, rgba(228,0,43,0.34), rgba(5,5,7,0.88) 70%)"},children:[
        C.jsx("div",{className:"t1-led-beam",style:{position:"absolute",left:0,right:0,top:"50%",height:"2px",background:"linear-gradient(90deg, transparent, #E4002B, #FFFFFF, #E4002B, transparent)",boxShadow:"0 0 24px #E4002B"}}),
        C.jsx("img",{src:"./assets/t1-logo.svg",alt:"T1",style:{position:"relative",zIndex:2,height:"62px",width:"auto",filter:"drop-shadow(0 0 28px #E4002B)"}}),
        C.jsx("p",{style:{position:"relative",zIndex:2,color:"#D4AF37",letterSpacing:"0.36em"},className:"mt-3 text-xs font-black uppercase",children:"T1 CHAMPIONSHIP ARENA · LIVE"})
      ]}),

      // Fallback for legacy T1 effects (oxygen, lightstick)
      (id!=="championship_red"&&id!=="worlds_victory"&&id!=="faker_moment"&&id!=="energy_surge"&&id!=="golden_aura"&&id!=="arena_entrance")&&C.jsxs("div",{style:{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:`radial-gradient(circle, ${col}33, transparent 70%)`},children:[
        C.jsx("div",{className:"fc-glow",style:{fontSize:"4.2rem",lineHeight:1,filter:`drop-shadow(0 0 26px ${col})`},children:activeFx.fx.icon})
      ]}),

      // Compact Caption + Deactivate Button
      C.jsxs("div",{
        className:"fc-banner rounded-xl px-4 py-1.5 backdrop-blur-md",
        style:{position:"absolute",bottom:"14px",pointerEvents:"auto",background:"rgba(8,8,10,0.9)",border:"1px solid "+col,boxShadow:`0 0 22px ${col}55`,display:"flex",alignItems:"center",gap:"10px"},
        children:[
          C.jsxs("div",{className:"text-left",children:[
            C.jsx("p",{style:{color:col},className:"text-[9px] font-black uppercase tracking-widest",children:activeFx.fx.rarity||"T1 SIGNATURE FX"}),
            C.jsxs("p",{className:"text-xs font-bold text-white",children:[activeFx.sender," · ",activeFx.fx.name]})
          ]}),
          onClear&&C.jsx("button",{type:"button",onClick:onClear,className:"rounded-lg border border-white/15 bg-white/10 px-2.5 py-1 text-[10px] font-bold text-zinc-200 hover:bg-[#E4002B] hover:text-white",children:"Tắt"})
        ]
      })
    ]
  });
}

function _T1OpeningOverlay({onDone}){
  const [phase,setPhase]=ve.useState(0);
  ve.useEffect(()=>{
    const t1=setTimeout(()=>setPhase(1),380);
    const t2=setTimeout(()=>setPhase(2),1050);
    const t3=setTimeout(()=>setPhase(3),1800);
    const t4=setTimeout(()=>setPhase(4),2850);
    const t5=setTimeout(()=>onDone(),3550);
    return()=>{clearTimeout(t1);clearTimeout(t2);clearTimeout(t3);clearTimeout(t4);clearTimeout(t5)};
  },[onDone]);
  return C.jsxs("div",{
    style:{
      position:"absolute",inset:0,zIndex:60,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",
      background:phase===0?"#040405":phase===1?"radial-gradient(ellipse at 50% 50%, rgba(228,0,43,0.18), #050507 65%)":"radial-gradient(ellipse at 50% 45%, rgba(228,0,43,0.34), #08080a 68%)",
      transition:"background 0.65s ease, opacity 0.55s ease",
      opacity:phase>=4?0:1
    },
    children:[
      // Side Arena LED strips lighting up
      C.jsx("div",{style:{position:"absolute",top:"12%",bottom:"12%",left:"24px",width:"3px",borderRadius:"999px",background:"linear-gradient(180deg, transparent, #E4002B, #FF1744, #E4002B, transparent)",boxShadow:"0 0 22px #E4002B",opacity:phase>=2?0.95:0,transition:"opacity 0.65s ease"}}),
      C.jsx("div",{style:{position:"absolute",top:"12%",bottom:"12%",right:"24px",width:"3px",borderRadius:"999px",background:"linear-gradient(180deg, transparent, #E4002B, #FF1744, #E4002B, transparent)",boxShadow:"0 0 22px #E4002B",opacity:phase>=2?0.95:0,transition:"opacity 0.65s ease"}}),
      // Red horizontal light streak
      C.jsx("div",{style:{position:"absolute",left:"8%",right:"8%",top:"50%",height:"2px",background:"linear-gradient(90deg, transparent, #E4002B, #FFFFFF, #E4002B, transparent)",boxShadow:"0 0 24px #FF1744",transform:phase>=1?"scaleX(1)":"scaleX(0)",opacity:phase===1?1:phase>=2?0.28:0,transition:"transform 0.55s cubic-bezier(0.22,1,0.36,1), opacity 0.5s ease"}}),
      // T1 Logo reveal
      C.jsx("div",{style:{position:"relative",zIndex:2,transform:phase>=2?"scale(1)":"scale(0.55)",opacity:phase>=2?1:0,transition:"transform 0.6s cubic-bezier(0.22,1,0.36,1), opacity 0.55s ease"},children:
        C.jsx("img",{src:"./assets/t1-logo.svg",alt:"T1",style:{height:"64px",width:"auto",filter:"drop-shadow(0 0 32px rgba(228,0,43,0.9))"}})
      }),
      // Title reveal
      C.jsxs("div",{style:{position:"relative",zIndex:2,marginTop:"1.15rem",textAlign:"center",opacity:phase>=3?1:0,transform:phase>=3?"translateY(0)":"translateY(12px)",transition:"all 0.6s ease"},children:[
        C.jsx("p",{style:{color:"#D4AF37",letterSpacing:"0.36em"},className:"text-[10px] font-black uppercase",children:"★ ★ ★ ★ ★ ★   6× WORLD CHAMPIONS"}),
        C.jsx("h2",{style:{color:"#FFFFFF",letterSpacing:"0.24em",textShadow:"0 0 24px #E4002B, 0 0 42px rgba(212,175,55,0.4)"},className:"mt-1.5 text-xl font-black uppercase sm:text-3xl",children:"T1 CHAMPIONSHIP CINEMA"}),
        C.jsx("p",{className:"mt-1 text-xs font-semibold text-zinc-400",children:"Esports Championship Arena đã sẵn sàng"})
      ]}),
      C.jsx("button",{
        type:"button",onClick:onDone,
        style:{position:"absolute",bottom:"20px",right:"20px",border:"1px solid rgba(228,0,43,0.45)",background:"rgba(8,8,10,0.8)"},
        className:"rounded-lg px-3.5 py-1.5 text-xs font-bold text-zinc-200 hover:bg-[#E4002B] hover:text-white",
        children:"Bỏ qua →"
      })
    ]
  });
}

function _T1ShowcaseModal({open,initialTab,focusYear,onClose}){
  const [tab,setTab]=ve.useState(initialTab||"hof");
  const [selYear,setSelYear]=ve.useState(focusYear||2025);
  ve.useEffect(()=>{if(open){if(initialTab)setTab(initialTab);if(focusYear)setSelYear(focusYear)}},[open,initialTab,focusYear]);
  if(!open)return null;
  const curWorld=_T1_WORLDS_HISTORY.find(w=>w.year===selYear)||_T1_WORLDS_HISTORY[5];
  return C.jsx("div",{
    style:{position:"fixed",inset:0,zIndex:75,background:"rgba(4,4,6,0.86)",display:"flex",alignItems:"center",justifyContent:"center",padding:"1rem",backdropFilter:"blur(8px)"},
    onClick:onClose,
    role:"dialog","aria-modal":"true","aria-label":"T1 Championship Hall of Fame & Legends",
    children:C.jsxs("div",{
      onClick:e=>e.stopPropagation(),
      style:{width:"100%",maxWidth:"52rem",maxHeight:"86vh",display:"flex",flexDirection:"column",background:"linear-gradient(180deg,#121013,#080809)",border:"1px solid rgba(228,0,43,0.48)",boxShadow:"0 28px 90px rgba(0,0,0,0.9), 0 0 40px rgba(228,0,43,0.18)"},
      className:"overflow-hidden rounded-2xl",
      children:[
        // Header
        C.jsxs("div",{style:{borderBottom:"1px solid rgba(255,255,255,0.08)",background:"rgba(17,17,20,0.92)"},className:"flex flex-wrap items-center justify-between gap-3 px-5 py-3.5",children:[
          C.jsxs("div",{className:"flex items-center gap-3",children:[
            C.jsx("img",{src:"./assets/t1-logo.svg",alt:"T1",style:{height:"22px",width:"auto"}}),
            C.jsxs("div",{children:[
              C.jsx("p",{style:{color:"#D4AF37",letterSpacing:"0.26em"},className:"text-[9px] font-black uppercase",children:"T1 ESPORTS · LEGACY ARCHIVE"}),
              C.jsx("h3",{className:"text-base font-black tracking-wide text-white",children:"CHAMPIONSHIP HALL OF FAME & LEGENDS"})
            ]})
          ]}),
          C.jsxs("div",{className:"flex items-center gap-1.5",children:[
            [
              {id:"hof",label:"🏆 6× Worlds"},
              {id:"legends",label:"⭐ Legendary Era"},
              {id:"roster",label:"⚔️ Đội hình 2026"}
            ].map(t=>C.jsx("button",{
              type:"button",onClick:()=>setTab(t.id),
              style:{
                border:"1px solid "+(tab===t.id?"#E4002B":"rgba(255,255,255,0.12)"),
                background:tab===t.id?"rgba(228,0,43,0.26)":"rgba(255,255,255,0.04)",
                color:tab===t.id?"#fff":"#a1a1aa"
              },
              className:"rounded-lg px-3 py-1.5 text-[11px] font-black transition hover:text-white",
              children:t.label
            },t.id)),
            C.jsx("button",{type:"button",onClick:onClose,"aria-label":"Đóng",className:"ml-1 rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white",children:C.jsx(dy,{className:"h-5 w-5"})})
          ]})
        ]}),

        // Body
        C.jsx("div",{style:{flex:1,overflowY:"auto"},className:"p-5",children:
          tab==="hof"
            ? C.jsxs("div",{className:"space-y-4",children:[
                // 6 Worlds Milestone Selector Cards
                C.jsx("div",{className:"grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-6",children:_T1_WORLDS_HISTORY.map(w=>{
                  const act=w.year===curWorld.year;
                  return C.jsxs("button",{
                    type:"button",onClick:()=>setSelYear(w.year),
                    style:{
                      border:act?"1.5px solid #D4AF37":"1px solid rgba(255,255,255,0.1)",
                      background:act?"linear-gradient(160deg,rgba(212,175,55,0.2),rgba(228,0,43,0.16))":"rgba(255,255,255,0.03)",
                      boxShadow:act?"0 0 22px rgba(212,175,55,0.32)":"none"
                    },
                    className:"group relative overflow-hidden rounded-xl p-2 text-center transition hover:border-[#D4AF37]/70",
                    children:[
                      C.jsx("div",{className:"aspect-[4/3] w-full overflow-hidden rounded-lg bg-black/60",children:
                        C.jsx("img",{src:w.poster,alt:w.title,loading:"lazy",className:"h-full w-full object-cover transition duration-300 group-hover:scale-105"})
                      }),
                      C.jsxs("div",{className:"mt-2 flex items-center justify-center gap-1",children:[
                        C.jsx("span",{style:{color:"#D4AF37"},className:"text-xs",children:"🏆"}),
                        C.jsx("span",{className:"text-sm font-black text-white",children:w.year})
                      ]}),
                      C.jsx("p",{className:"text-[9px] font-bold uppercase tracking-wider text-zinc-400",children:w.era})
                    ]
                  },w.year);
                })}),
                // Spotlight Detail Card for Selected Worlds Year
                C.jsxs("div",{
                  style:{border:"1px solid rgba(212,175,55,0.36)",background:"linear-gradient(135deg, rgba(228,0,43,0.12), rgba(17,17,20,0.95) 55%, rgba(212,175,55,0.1))"},
                  className:"grid grid-cols-1 gap-4 rounded-2xl p-4 sm:grid-cols-12",
                  children:[
                    C.jsx("div",{className:"sm:col-span-5 overflow-hidden rounded-xl border border-white/10 bg-black",children:
                      C.jsx("img",{src:curWorld.poster,alt:curWorld.title,className:"h-full w-full object-cover",style:{maxHeight:"220px"}})
                    }),
                    C.jsxs("div",{className:"sm:col-span-7 flex flex-col justify-between gap-2.5",children:[
                      C.jsxs("div",{children:[
                        C.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[
                          C.jsx("span",{style:{background:"rgba(212,175,55,0.18)",border:"1px solid rgba(212,175,55,0.5)",color:"#D4AF37"},className:"rounded-md px-2 py-0.5 text-[10px] font-black uppercase tracking-widest",children:"🏆 "+curWorld.title}),
                          C.jsx("span",{className:"rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-bold text-zinc-300",children:curWorld.venue})
                        ]}),
                        C.jsx("h4",{className:"mt-2 text-lg font-black text-white",children:curWorld.finals}),
                        C.jsx("p",{className:"mt-1 text-xs leading-relaxed text-zinc-300",children:curWorld.note})
                      ]}),
                      C.jsxs("div",{className:"space-y-2 border-t border-white/10 pt-2.5",children:[
                        C.jsxs("p",{className:"text-[11px] font-bold text-zinc-400",children:["Finals MVP: ",C.jsx("span",{style:{color:"#D4AF37"},className:"font-black",children:curWorld.mvp})]}),
                        C.jsxs("div",{className:"flex flex-wrap gap-1.5",children:curWorld.roster.map(pl=>C.jsx("span",{style:{border:"1px solid rgba(228,0,43,0.4)",background:"rgba(228,0,43,0.14)"},className:"rounded-lg px-2.5 py-1 text-[11px] font-black text-white",children:pl},pl))})
                      ]})
                    ]})
                  ]
                })
              ]})
          : tab==="legends"
            ? C.jsxs("div",{className:"space-y-3",children:[
                C.jsx("p",{className:"text-xs text-zinc-400",children:"Tôn vinh 12 biểu tượng qua các thế hệ SKT T1 & T1 Esports. Thông tin thành tích được giữ đúng theo từng thời kỳ."}),
                C.jsx("div",{className:"grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3",children:_T1_LEGENDS_ERA.map(p=>C.jsxs("div",{
                  style:{border:"1px solid rgba(255,255,255,0.1)",background:"linear-gradient(155deg, rgba(24,24,28,0.92), rgba(10,10,12,0.96))"},
                  className:"relative overflow-hidden rounded-xl p-3.5 transition hover:border-[#E4002B]/70",
                  children:[
                    C.jsx("div",{style:{position:"absolute",top:0,right:0,width:"64px",height:"64px",background:`radial-gradient(circle at top right, ${p.accent}30, transparent 70%)`,pointerEvents:"none"}}),
                    C.jsxs("div",{className:"flex items-center justify-between gap-2",children:[
                      C.jsx("span",{style:{background:"rgba(228,0,43,0.2)",border:"1px solid rgba(228,0,43,0.45)",color:"#ff6b81"},className:"rounded px-1.5 py-0.5 text-[9px] font-black tracking-wider",children:p.role}),
                      C.jsx("span",{style:{color:p.accent,border:"1px solid "+p.accent+"55"},className:"rounded px-1.5 py-0.5 text-[9px] font-black uppercase",children:p.badge})
                    ]}),
                    C.jsx("h4",{className:"mt-2 text-base font-black tracking-wide text-white",children:p.name}),
                    C.jsxs("p",{className:"text-[11px] font-medium text-zinc-400",children:[p.real," · ",p.era]}),
                    C.jsx("p",{className:"mt-2 text-[11px] leading-snug text-zinc-300",children:p.ach})
                  ]
                },p.name))})
              ]})
            : C.jsxs("div",{className:"space-y-3",children:[
                C.jsxs("div",{style:{border:"1px solid rgba(228,0,43,0.35)",background:"rgba(228,0,43,0.08)"},className:"flex flex-wrap items-center justify-between gap-2 rounded-xl px-4 py-2.5",children:[
                  C.jsx("span",{className:"text-xs font-black uppercase tracking-wider text-white",children:"Đội hình chính thức T1 — Mùa giải 2026"}),
                  C.jsx("span",{style:{color:"#D4AF37"},className:"text-[11px] font-bold",children:"Doran · Oner · Faker · Peyz · Keria"})
                ]}),
                C.jsx("div",{className:"grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5",children:_T1_CURRENT_ROSTER.map(p=>C.jsxs("div",{
                  style:{border:"1px solid rgba(212,175,55,0.28)",background:"linear-gradient(170deg, rgba(228,0,43,0.14), rgba(14,14,17,0.96) 55%)"},
                  className:"flex flex-col justify-between rounded-xl p-3.5 transition hover:border-[#D4AF37]",
                  children:[
                    C.jsxs("div",{children:[
                      C.jsxs("div",{className:"flex items-center justify-between",children:[
                        C.jsx("span",{style:{background:"#E4002B"},className:"rounded px-1.5 py-0.5 text-[9px] font-black text-white",children:p.role}),
                        C.jsx("span",{style:{color:"#D4AF37"},className:"text-[9px] font-black",children:p.tag})
                      ]}),
                      C.jsx("h4",{className:"mt-3 text-lg font-black tracking-wide text-white",children:p.name}),
                      C.jsx("p",{className:"text-[11px] text-zinc-400",children:p.real})
                    ]}),
                    C.jsx("p",{className:"mt-3 border-t border-white/10 pt-2 text-[11px] leading-snug text-zinc-300",children:p.ach})
                  ]
                },p.name))})
              ]})
        })
      ]
    })
  });
}
/* === END T1 ESPORTS 3D CINEMA COMPONENTS === */
(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))l(c);new MutationObserver(c=>{for(const h of c)if(h.type==="childList")for(const d of h.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&l(d)}).observe(document,{childList:!0,subtree:!0});function s(c){const h={};return c.integrity&&(h.integrity=c.integrity),c.referrerPolicy&&(h.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?h.credentials="include":c.crossOrigin==="anonymous"?h.credentials="omit":h.credentials="same-origin",h}function l(c){if(c.ep)return;c.ep=!0;const h=s(c);fetch(c.href,h)}})();var nh={exports:{}},es={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rm;function Gb(){if(rm)return es;rm=1;var r=Symbol.for("react.transitional.element"),a=Symbol.for("react.fragment");function s(l,c,h){var d=null;if(h!==void 0&&(d=""+h),c.key!==void 0&&(d=""+c.key),"key"in c){h={};for(var g in c)g!=="key"&&(h[g]=c[g])}else h=c;return c=h.ref,{$$typeof:r,type:l,key:d,ref:c!==void 0?c:null,props:h}}return es.Fragment=a,es.jsx=s,es.jsxs=s,es}var sm;function Pb(){return sm||(sm=1,nh.exports=Gb()),nh.exports}var C=Pb(),ah={exports:{}},re={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var lm;function Vb(){if(lm)return re;lm=1;var r=Symbol.for("react.transitional.element"),a=Symbol.for("react.portal"),s=Symbol.for("react.fragment"),l=Symbol.for("react.strict_mode"),c=Symbol.for("react.profiler"),h=Symbol.for("react.consumer"),d=Symbol.for("react.context"),g=Symbol.for("react.forward_ref"),v=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),p=Symbol.for("react.lazy"),b=Symbol.for("react.activity"),w=Symbol.for("react.view_transition"),T=Symbol.iterator;function j(E){return E===null||typeof E!="object"?null:(E=T&&E[T]||E["@@iterator"],typeof E=="function"?E:null)}var U={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},D=Object.assign,L={};function I(E,B,Q){this.props=E,this.context=B,this.refs=L,this.updater=Q||U}I.prototype.isReactComponent={},I.prototype.setState=function(E,B){if(typeof E!="object"&&typeof E!="function"&&E!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,E,B,"setState")},I.prototype.forceUpdate=function(E){this.updater.enqueueForceUpdate(this,E,"forceUpdate")};function H(){}H.prototype=I.prototype;function ne(E,B,Q){this.props=E,this.context=B,this.refs=L,this.updater=Q||U}var Te=ne.prototype=new H;Te.constructor=ne,D(Te,I.prototype),Te.isPureReactComponent=!0;var F=Array.isArray;function $(){}var se={H:null,A:null,T:null,S:null},Me=Object.prototype.hasOwnProperty;function ot(E,B,Q){var Z=Q.ref;return{$$typeof:r,type:E,key:B,ref:Z!==void 0?Z:null,props:Q}}function Et(E,B){return ot(E.type,B,E.props)}function At(E){return typeof E=="object"&&E!==null&&E.$$typeof===r}function Vn(E){var B={"=":"=0",":":"=2"};return"$"+E.replace(/[=:]/g,function(Q){return B[Q]})}var wa=/\/+/g;function Ye(E,B){return typeof E=="object"&&E!==null&&E.key!=null?Vn(""+E.key):B.toString(36)}function P(E){switch(E.status){case"fulfilled":return E.value;case"rejected":throw E.reason;default:switch(typeof E.status=="string"?E.then($,$):(E.status="pending",E.then(function(B){E.status==="pending"&&(E.status="fulfilled",E.value=B)},function(B){E.status==="pending"&&(E.status="rejected",E.reason=B)})),E.status){case"fulfilled":return E.value;case"rejected":throw E.reason}}throw E}function te(E,B,Q,Z,me){var ye=typeof E;(ye==="undefined"||ye==="boolean")&&(E=null);var be=!1;if(E===null)be=!0;else switch(ye){case"bigint":case"string":case"number":be=!0;break;case"object":switch(E.$$typeof){case r:case a:be=!0;break;case p:return be=E._init,te(be(E._payload),B,Q,Z,me)}}if(be)return me=me(E),be=Z===""?"."+Ye(E,0):Z,F(me)?(Q="",be!=null&&(Q=be.replace(wa,"$&/")+"/"),te(me,B,Q,"",function(Sn){return Sn})):me!=null&&(At(me)&&(me=Et(me,Q+(me.key==null||E&&E.key===me.key?"":(""+me.key).replace(wa,"$&/")+"/")+be)),B.push(me)),1;be=0;var X=Z===""?".":Z+":";if(F(E))for(var ie=0;ie<E.length;ie++)Z=E[ie],ye=X+Ye(Z,ie),be+=te(Z,B,Q,ye,me);else if(ie=j(E),typeof ie=="function")for(E=ie.call(E),ie=0;!(Z=E.next()).done;)Z=Z.value,ye=X+Ye(Z,ie++),be+=te(Z,B,Q,ye,me);else if(ye==="object"){if(typeof E.then=="function")return te(P(E),B,Q,Z,me);throw B=String(E),Error("Objects are not valid as a React child (found: "+(B==="[object Object]"?"object with keys {"+Object.keys(E).join(", ")+"}":B)+"). If you meant to render a collection of children, use an array instead.")}return be}function ae(E,B,Q){if(E==null)return E;var Z=[],me=0;return te(E,Z,"","",function(ye){return B.call(Q,ye,me++)}),Z}function Ce(E){if(E._status===-1){var B=E._result,Q=B();Q.then(function(Z){(E._status===0||E._status===-1)&&(E._status=1,E._result=Z,Q.status===void 0&&(Q.status="fulfilled",Q.value=Z))},function(Z){(E._status===0||E._status===-1)&&(E._status=2,E._result=Z,Q.status===void 0&&(Q.status="rejected",Q.reason=Z))}),E._status===-1&&(E._status=0,E._result=Q)}if(E._status===1)return E._result.default;throw E._result}var we=typeof reportError=="function"?reportError:function(E){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var B=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof E=="object"&&E!==null&&typeof E.message=="string"?String(E.message):String(E),error:E});if(!window.dispatchEvent(B))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",E);return}console.error(E)};function Xt(E){var B=se.T,Q={};Q.types=B!==null?B.types:null,se.T=Q;try{var Z=E(),me=se.S;me!==null&&me(Q,Z),typeof Z=="object"&&Z!==null&&typeof Z.then=="function"&&Z.then($,we)}catch(ye){we(ye)}finally{B!==null&&Q.types!==null&&(B.types=Q.types),se.T=B}}function wn(E){var B=se.T;if(B!==null){var Q=B.types;Q===null?B.types=[E]:Q.indexOf(E)===-1&&Q.push(E)}else Xt(wn.bind(null,E))}var Sa={map:ae,forEach:function(E,B,Q){ae(E,function(){B.apply(this,arguments)},Q)},count:function(E){var B=0;return ae(E,function(){B++}),B},toArray:function(E){return ae(E,function(B){return B})||[]},only:function(E){if(!At(E))throw Error("React.Children.only expected to receive a single React element child.");return E}};return re.Activity=b,re.Children=Sa,re.Component=I,re.Fragment=s,re.Profiler=c,re.PureComponent=ne,re.StrictMode=l,re.Suspense=v,re.ViewTransition=w,re.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=se,re.__COMPILER_RUNTIME={__proto__:null,c:function(E){return se.H.useMemoCache(E)}},re.addTransitionType=wn,re.cache=function(E){return function(){return E.apply(null,arguments)}},re.cacheSignal=function(){return null},re.cloneElement=function(E,B,Q){if(E==null)throw Error("The argument must be a React element, but you passed "+E+".");var Z=D({},E.props),me=E.key;if(B!=null)for(ye in B.key!==void 0&&(me=""+B.key),B)!Me.call(B,ye)||ye==="key"||ye==="__self"||ye==="__source"||ye==="ref"&&B.ref===void 0||(Z[ye]=B[ye]);var ye=arguments.length-2;if(ye===1)Z.children=Q;else if(1<ye){for(var be=Array(ye),X=0;X<ye;X++)be[X]=arguments[X+2];Z.children=be}return ot(E.type,me,Z)},re.createContext=function(E){return E={$$typeof:d,_currentValue:E,_currentValue2:E,_threadCount:0,Provider:null,Consumer:null},E.Provider=E,E.Consumer={$$typeof:h,_context:E},E},re.createElement=function(E,B,Q){var Z,me={},ye=null;if(B!=null)for(Z in B.key!==void 0&&(ye=""+B.key),B)Me.call(B,Z)&&Z!=="key"&&Z!=="__self"&&Z!=="__source"&&(me[Z]=B[Z]);var be=arguments.length-2;if(be===1)me.children=Q;else if(1<be){for(var X=Array(be),ie=0;ie<be;ie++)X[ie]=arguments[ie+2];me.children=X}if(E&&E.defaultProps)for(Z in be=E.defaultProps,be)me[Z]===void 0&&(me[Z]=be[Z]);return ot(E,ye,me)},re.createRef=function(){return{current:null}},re.forwardRef=function(E){return{$$typeof:g,render:E}},re.isValidElement=At,re.lazy=function(E){return{$$typeof:p,_payload:{_status:-1,_result:E},_init:Ce}},re.memo=function(E,B){return{$$typeof:m,type:E,compare:B===void 0?null:B}},re.startTransition=Xt,re.unstable_useCacheRefresh=function(){return se.H.useCacheRefresh()},re.use=function(E){return se.H.use(E)},re.useActionState=function(E,B,Q){return se.H.useActionState(E,B,Q)},re.useCallback=function(E,B){return se.H.useCallback(E,B)},re.useContext=function(E){return se.H.useContext(E)},re.useDebugValue=function(){},re.useDeferredValue=function(E,B){return se.H.useDeferredValue(E,B)},re.useEffect=function(E,B){return se.H.useEffect(E,B)},re.useEffectEvent=function(E){return se.H.useEffectEvent(E)},re.useId=function(){return se.H.useId()},re.useImperativeHandle=function(E,B,Q){return se.H.useImperativeHandle(E,B,Q)},re.useInsertionEffect=function(E,B){return se.H.useInsertionEffect(E,B)},re.useLayoutEffect=function(E,B){return se.H.useLayoutEffect(E,B)},re.useMemo=function(E,B){return se.H.useMemo(E,B)},re.useOptimistic=function(E,B){return se.H.useOptimistic(E,B)},re.useReducer=function(E,B,Q){return se.H.useReducer(E,B,Q)},re.useRef=function(E){return se.H.useRef(E)},re.useState=function(E){return se.H.useState(E)},re.useSyncExternalStore=function(E,B,Q){return se.H.useSyncExternalStore(E,B,Q)},re.useTransition=function(){return se.H.useTransition()},re.version="19.3.1",re}var om;function Oh(){return om||(om=1,ah.exports=Vb()),ah.exports}var ve=Oh(),ih={exports:{}},ts={},rh={exports:{}},sh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var um;function $b(){return um||(um=1,(function(r){function a(P,te){var ae=P.length;P.push(te);e:for(;0<ae;){var Ce=ae-1>>>1,we=P[Ce];if(0<c(we,te))P[Ce]=te,P[ae]=we,ae=Ce;else break e}}function s(P){return P.length===0?null:P[0]}function l(P){if(P.length===0)return null;var te=P[0],ae=P.pop();if(ae!==te){P[0]=ae;e:for(var Ce=0,we=P.length,Xt=we>>>1;Ce<Xt;){var wn=2*(Ce+1)-1,Sa=P[wn],E=wn+1,B=P[E];if(0>c(Sa,ae))E<we&&0>c(B,Sa)?(P[Ce]=B,P[E]=ae,Ce=E):(P[Ce]=Sa,P[wn]=ae,Ce=wn);else if(E<we&&0>c(B,ae))P[Ce]=B,P[E]=ae,Ce=E;else break e}}return te}function c(P,te){var ae=P.sortIndex-te.sortIndex;return ae!==0?ae:P.id-te.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var h=performance;r.unstable_now=function(){return h.now()}}else{var d=Date,g=d.now();r.unstable_now=function(){return d.now()-g}}var v=[],m=[],p=1,b=null,w=3,T=!1,j=!1,U=!1,D=!1,L=typeof setTimeout=="function"?setTimeout:null,I=typeof clearTimeout=="function"?clearTimeout:null,H=typeof setImmediate<"u"?setImmediate:null;function ne(P){for(var te=s(m);te!==null;){if(te.callback===null)l(m);else if(te.startTime<=P)l(m),te.sortIndex=te.expirationTime,a(v,te);else break;te=s(m)}}function Te(P){if(U=!1,ne(P),!j)if(s(v)!==null)j=!0,F||(F=!0,At());else{var te=s(m);te!==null&&Ye(Te,te.startTime-P)}}var F=!1,$=-1,se=5,Me=-1;function ot(){return D?!0:!(r.unstable_now()-Me<se)}function Et(){if(D=!1,F){var P=r.unstable_now();Me=P;var te=!0;try{e:{j=!1,U&&(U=!1,I($),$=-1),T=!0;var ae=w;try{t:{for(ne(P),b=s(v);b!==null&&!(b.expirationTime>P&&ot());){var Ce=b.callback;if(typeof Ce=="function"){b.callback=null,w=b.priorityLevel;var we=Ce(b.expirationTime<=P);if(P=r.unstable_now(),typeof we=="function"){b.callback=we,ne(P),te=!0;break t}b===s(v)&&l(v),ne(P)}else l(v);b=s(v)}if(b!==null)te=!0;else{var Xt=s(m);Xt!==null&&Ye(Te,Xt.startTime-P),te=!1}}break e}finally{b=null,w=ae,T=!1}te=void 0}}finally{te?At():F=!1}}}var At;if(typeof H=="function")At=function(){H(Et)};else if(typeof MessageChannel<"u"){var Vn=new MessageChannel,wa=Vn.port2;Vn.port1.onmessage=Et,At=function(){wa.postMessage(null)}}else At=function(){L(Et,0)};function Ye(P,te){$=L(function(){P(r.unstable_now())},te)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(P){P.callback=null},r.unstable_forceFrameRate=function(P){0>P||125<P?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):se=0<P?Math.floor(1e3/P):5},r.unstable_getCurrentPriorityLevel=function(){return w},r.unstable_next=function(P){switch(w){case 1:case 2:case 3:var te=3;break;default:te=w}var ae=w;w=te;try{return P()}finally{w=ae}},r.unstable_requestPaint=function(){D=!0},r.unstable_runWithPriority=function(P,te){switch(P){case 1:case 2:case 3:case 4:case 5:break;default:P=3}var ae=w;w=P;try{return te()}finally{w=ae}},r.unstable_scheduleCallback=function(P,te,ae){var Ce=r.unstable_now();switch(typeof ae=="object"&&ae!==null?(ae=ae.delay,ae=typeof ae=="number"&&0<ae?Ce+ae:Ce):ae=Ce,P){case 1:var we=-1;break;case 2:we=250;break;case 5:we=1073741823;break;case 4:we=1e4;break;default:we=5e3}return we=ae+we,P={id:p++,callback:te,priorityLevel:P,startTime:ae,expirationTime:we,sortIndex:-1},ae>Ce?(P.sortIndex=ae,a(m,P),s(v)===null&&P===s(m)&&(U?(I($),$=-1):U=!0,Ye(Te,ae-Ce))):(P.sortIndex=we,a(v,P),j||T||(j=!0,F||(F=!0,At()))),P},r.unstable_shouldYield=ot,r.unstable_wrapCallback=function(P){var te=w;return function(){var ae=w;w=te;try{return P.apply(this,arguments)}finally{w=ae}}}})(sh)),sh}var cm;function Kb(){return cm||(cm=1,rh.exports=$b()),rh.exports}var lh={exports:{}},st={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var hm;function Yb(){if(hm)return st;hm=1;var r=Oh();function a(p){var b="https://react.dev/errors/"+p;if(1<arguments.length){b+="?args[]="+encodeURIComponent(arguments[1]);for(var w=2;w<arguments.length;w++)b+="&args[]="+encodeURIComponent(arguments[w])}return"Minified React error #"+p+"; visit "+b+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function s(){}var l={d:{f:s,r:function(){throw Error(a(522))},D:s,C:s,L:s,m:s,X:s,S:s,M:s},p:0,findDOMNode:null},c=Symbol.for("react.portal"),h=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function g(p,b,w){var T=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:c,key:T==null?null:T===d?d:""+T,children:p,containerInfo:b,implementation:w}}var v=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(p,b){if(p==="font")return"";if(typeof b=="string")return b==="use-credentials"?b:""}return st.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=l,st.browser=function(p){return{$$typeof:h,_reason:p}},st.createPortal=function(p,b){var w=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!b||b.nodeType!==1&&b.nodeType!==9&&b.nodeType!==11)throw Error(a(299));return g(p,b,null,w)},st.flushSync=function(p){var b=v.T,w=l.p;try{if(v.T=null,l.p=2,p)return p()}finally{v.T=b,l.p=w,l.d.f()}},st.preconnect=function(p,b){typeof p=="string"&&(b?(b=b.crossOrigin,b=typeof b=="string"?b==="use-credentials"?b:"":void 0):b=null,l.d.C(p,b))},st.prefetchDNS=function(p){typeof p=="string"&&l.d.D(p)},st.preinit=function(p,b){if(typeof p=="string"&&b&&typeof b.as=="string"){var w=b.as,T=m(w,b.crossOrigin),j=typeof b.integrity=="string"?b.integrity:void 0,U=typeof b.fetchPriority=="string"?b.fetchPriority:void 0;w==="style"?l.d.S(p,typeof b.precedence=="string"?b.precedence:void 0,{crossOrigin:T,integrity:j,fetchPriority:U}):w==="script"&&l.d.X(p,{crossOrigin:T,integrity:j,fetchPriority:U,nonce:typeof b.nonce=="string"?b.nonce:void 0})}},st.preinitModule=function(p,b){if(typeof p=="string")if(typeof b=="object"&&b!==null){if(b.as==null||b.as==="script"){var w=m(b.as,b.crossOrigin);l.d.M(p,{crossOrigin:w,integrity:typeof b.integrity=="string"?b.integrity:void 0,nonce:typeof b.nonce=="string"?b.nonce:void 0,fetchPriority:typeof b.fetchPriority=="string"?b.fetchPriority:void 0})}}else b==null&&l.d.M(p)},st.preload=function(p,b){if(typeof p=="string"&&typeof b=="object"&&b!==null&&typeof b.as=="string"){var w=b.as,T=m(w,b.crossOrigin);l.d.L(p,w,{crossOrigin:T,integrity:typeof b.integrity=="string"?b.integrity:void 0,nonce:typeof b.nonce=="string"?b.nonce:void 0,type:typeof b.type=="string"?b.type:void 0,fetchPriority:typeof b.fetchPriority=="string"?b.fetchPriority:void 0,referrerPolicy:typeof b.referrerPolicy=="string"?b.referrerPolicy:void 0,imageSrcSet:typeof b.imageSrcSet=="string"?b.imageSrcSet:void 0,imageSizes:typeof b.imageSizes=="string"?b.imageSizes:void 0,media:typeof b.media=="string"?b.media:void 0})}},st.preloadModule=function(p,b){if(typeof p=="string")if(b){var w=m(b.as,b.crossOrigin);l.d.m(p,{as:typeof b.as=="string"&&b.as!=="script"?b.as:void 0,crossOrigin:w,integrity:typeof b.integrity=="string"?b.integrity:void 0,nonce:typeof b.nonce=="string"?b.nonce:void 0,fetchPriority:typeof b.fetchPriority=="string"?b.fetchPriority:void 0})}else l.d.m(p)},st.requestFormReset=function(p){l.d.r(p)},st.unstable_batchedUpdates=function(p,b){return p(b)},st.useFormState=function(p,b,w){return v.H.useFormState(p,b,w)},st.useFormStatus=function(){return v.H.useHostTransitionStatus()},st.version="19.3.1",st}var dm;function Xb(){if(dm)return lh.exports;dm=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(a){console.error(a)}}return r(),lh.exports=Yb(),lh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fm;function Jb(){if(fm)return ts;fm=1;var r=Kb(),a=Oh(),s=Xb();function l(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function c(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function h(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function d(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function g(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function v(e){if(h(e)!==e)throw Error(l(188))}function m(e){var t=e.alternate;if(!t){if(t=h(e),t===null)throw Error(l(188));return t!==e?null:e}for(var n=e,i=t;;){var o=n.return;if(o===null)break;var u=o.alternate;if(u===null){if(i=o.return,i!==null){n=i;continue}break}if(o.child===u.child){for(u=o.child;u;){if(u===n)return v(o),e;if(u===i)return v(o),t;u=u.sibling}throw Error(l(188))}if(n.return!==i.return)n=o,i=u;else{for(var f=!1,y=o.child;y;){if(y===n){f=!0,n=o,i=u;break}if(y===i){f=!0,i=o,n=u;break}y=y.sibling}if(!f){for(y=u.child;y;){if(y===n){f=!0,n=u,i=o;break}if(y===i){f=!0,i=u,n=o;break}y=y.sibling}if(!f)throw Error(l(189))}}if(n.alternate!==i)throw Error(l(190))}if(n.tag!==3)throw Error(l(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}function b(e,t,n,i,o,u){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,i,o,u)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&b(e.child,t,n,i,o,u))return!0;e=e.sibling}return!1}function w(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function T(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function j(e){var t=[null,null],n=w(e);return n===null||U(t,e,n.child,{foundSelf:!1}),t}function U(e,t,n,i){for(;n!==null;){if(n===t)i.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(i.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&U(e,t,n.child,i))return!0;n=n.sibling}return!1}function D(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(l(559))}}var L=null,I=null;function H(e,t,n){return e===n?!0:e===t?(L=e,!0):!1}function ne(e,t,n){return e===n?(I=e,!1):e===t?(I!==null&&(L=e),!0):!1}function Te(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function F(e,t,n){for(var i=0,o=e;o;o=n(o))i++;o=0;for(var u=t;u;u=n(u))o++;for(;0<i-o;)e=n(e),i--;for(;0<o-i;)t=n(t),o--;for(;i--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var $=Object.assign,se=Symbol.for("react.element"),Me=Symbol.for("react.transitional.element"),ot=Symbol.for("react.portal"),Et=Symbol.for("react.fragment"),At=Symbol.for("react.strict_mode"),Vn=Symbol.for("react.profiler"),wa=Symbol.for("react.consumer"),Ye=Symbol.for("react.context"),P=Symbol.for("react.forward_ref"),te=Symbol.for("react.suspense"),ae=Symbol.for("react.suspense_list"),Ce=Symbol.for("react.memo"),we=Symbol.for("react.lazy"),Xt=Symbol.for("react.activity"),wn=Symbol.for("react.legacy_hidden"),Sa=Symbol.for("react.memo_cache_sentinel"),E=Symbol.for("react.view_transition"),B=Symbol.for("react.recoverable"),Q=Symbol.iterator;function Z(e){return e===null||typeof e!="object"?null:(e=Q&&e[Q]||e["@@iterator"],typeof e=="function"?e:null)}var me=Symbol.for("react.client.reference");function ye(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===me?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Et:return"Fragment";case Vn:return"Profiler";case At:return"StrictMode";case te:return"Suspense";case ae:return"SuspenseList";case Xt:return"Activity";case E:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case ot:return"Portal";case Ye:return e.displayName||"Context";case wa:return(e._context.displayName||"Context")+".Consumer";case P:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Ce:return t=e.displayName||null,t!==null?t:ye(e.type)||"Memo";case we:t=e._payload,e=e._init;try{return ye(e(t))}catch{}}return null}var be=Array.isArray,X=a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ie=s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Sn={pending:!1,data:null,method:null,action:null},wo=[],Wa=-1;function rn(e){return{current:e}}function We(e){0>Wa||(e.current=wo[Wa],wo[Wa]=null,Wa--)}function ke(e,t){Wa++,wo[Wa]=e.current,e.current=t}var sn=rn(null),sr=rn(null),$n=rn(null),_s=rn(null);function ws(e,t){switch(ke($n,t),ke(sr,e),ke(sn,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?gv(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=gv(t),e=vv(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}We(sn),ke(sn,e)}function ei(){We(sn),We(sr),We($n)}function So(e){var t=e.memoizedState;t!==null&&(Ii._currentValue=t.memoizedState,ke(_s,e)),t=sn.current;var n=vv(t,e.type);t!==n&&(ke(sr,e),ke(sn,n))}function Ss(e){sr.current===e&&(We(sn),We(sr)),_s.current===e&&(We(_s),Ii._currentValue=Sn)}var To,Uh;function Kn(e){if(To===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);To=t&&t[1]||"",Uh=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+To+e+Uh}var Eo=!1;function Ao(e,t){if(!e||Eo)return"";Eo=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var z=function(){throw Error()};if(Object.defineProperty(z.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(z,[])}catch(G){var A=G}Reflect.construct(e,[],z)}else{try{z.call()}catch(G){A=G}z=!1;try{var k=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),z=!0,new e}finally{z&&(k!==void 0?Object.defineProperty(e.prototype,"props",k):delete e.prototype.props)}}}else{try{throw Error()}catch(G){A=G}(z=e())&&typeof z.catch=="function"&&z.catch(function(){})}}catch(G){if(G&&A&&typeof G.stack=="string")return[G.stack,A.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var o=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");o&&o.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=i.DetermineComponentFrameRoot(),f=u[0],y=u[1];if(f&&y){var _=f.split(`
`),R=y.split(`
`);for(o=i=0;i<_.length&&!_[i].includes("DetermineComponentFrameRoot");)i++;for(;o<R.length&&!R[o].includes("DetermineComponentFrameRoot");)o++;if(i===_.length||o===R.length)for(i=_.length-1,o=R.length-1;1<=i&&0<=o&&_[i]!==R[o];)o--;for(;1<=i&&0<=o;i--,o--)if(_[i]!==R[o]){if(i!==1||o!==1)do if(i--,o--,0>o||_[i]!==R[o]){var N=`
`+_[i].replace(" at new "," at ");return e.displayName&&N.includes("<anonymous>")&&(N=N.replace("<anonymous>",e.displayName)),N}while(1<=i&&0<=o);break}}}finally{Eo=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?Kn(n):""}function Ky(e,t){switch(e.tag){case 26:case 27:case 5:return Kn(e.type);case 16:return Kn("Lazy");case 13:return e.child!==t&&t!==null?Kn("Suspense Fallback"):Kn("Suspense");case 19:return Kn("SuspenseList");case 0:case 15:return Ao(e.type,!1);case 11:return Ao(e.type.render,!1);case 1:return Ao(e.type,!0);case 31:return Kn("Activity");case 30:return Kn("ViewTransition");default:return""}}function Mh(e){try{var t="",n=null;do t+=Ky(e,n),n=e,e=e.return;while(e);return t}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var Oo=Object.prototype.hasOwnProperty,Ro=r.unstable_scheduleCallback,Co=r.unstable_cancelCallback,Yy=r.unstable_shouldYield,Xy=r.unstable_requestPaint,Ot=r.unstable_now,Jy=r.unstable_getCurrentPriorityLevel,zh=r.unstable_ImmediatePriority,Bh=r.unstable_UserBlockingPriority,Ts=r.unstable_NormalPriority,Qy=r.unstable_LowPriority,Lh=r.unstable_IdlePriority,Zy=r.log,Fy=r.unstable_setDisableYieldValue,lr=null,Rt=null;function Yn(e){if(typeof Zy=="function"&&Fy(e),Rt&&typeof Rt.setStrictMode=="function")try{Rt.setStrictMode(lr,e)}catch{}}var Ct=Math.clz32?Math.clz32:t0,Wy=Math.log,e0=Math.LN2;function t0(e){return e>>>=0,e===0?32:31-(Wy(e)/e0|0)|0}var Es=256,As=262144,Os=4194304;function Ta(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Rs(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var o=0,u=e.suspendedLanes,f=e.pingedLanes;e=e.warmLanes;var y=i&134217727;return y!==0?(i=y&~u,i!==0?o=Ta(i):(f&=y,f!==0?o=Ta(f):n||(n=y&~e,n!==0&&(o=Ta(n))))):(y=i&~u,y!==0?o=Ta(y):f!==0?o=Ta(f):n||(n=i&~e,n!==0&&(o=Ta(n)))),o===0?0:t!==0&&t!==o&&(t&u)===0&&(u=o&-o,n=t&-t,u>=n||u===32&&(n&4194048)!==0)?t:o}function or(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Hh(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var i=31-Ct(n),o=1<<i;t|=e[i],n&=~o}return t}function n0(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function qh(){var e=Os;return Os<<=1,(Os&62914560)===0&&(Os=4194304),e}function xo(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function ur(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function a0(e,t,n,i,o,u){var f=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var y=e.entanglements,_=e.expirationTimes,R=e.hiddenUpdates;for(n=f&~n;0<n;){var N=31-Ct(n),z=1<<N;y[N]=0,_[N]=-1;var A=R[N];if(A!==null)for(R[N]=null,N=0;N<A.length;N++){var k=A[N];k!==null&&(k.lane&=-536870913)}n&=~z}i!==0&&Ih(e,i,0),u!==0&&o===0&&e.tag!==0&&(e.suspendedLanes|=u&~(f&~t))}function Ih(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-Ct(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&261930}function Gh(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-Ct(n),o=1<<i;o&t|e[i]&t&&(e[i]|=t),n&=~o}}function Ph(e,t){var n=t&-t;return n=(n&42)!==0?1:ko(n),(n&(e.suspendedLanes|t))!==0?0:n}function ko(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function No(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Vh(){var e=ie.p;return e!==0?e:(e=window.event,e===void 0?32:Fv(e.type))}function $h(e,t){var n=ie.p;try{return ie.p=e,t()}finally{ie.p=n}}var Tn=Math.random().toString(36).slice(2),et="__reactFiber$"+Tn,mt="__reactProps$"+Tn,ti="__reactContainer$"+Tn,Kh="__reactEvents$"+Tn,i0="__reactListeners$"+Tn,r0="__reactHandles$"+Tn,Yh="__reactResources$"+Tn,cr="__reactMarker$"+Tn,Cs="__reactLoad$"+Tn;function xs(e){delete e[et],delete e[mt],delete e[i0],delete e[r0]}function Ea(e){var t;if(t=e[et])return t;for(var n=e.parentNode;n;){if(t=n[ti]||n[et]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=jv(e);e!==null;){if(n=e[et])return n;e=jv(e)}return t}e=n,n=e.parentNode}return null}function ni(e){if(e=e[et]||e[ti]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function hr(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(l(33))}function ai(e){var t=e[Yh];return t||(t=e[Yh]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Xe(e){e[cr]=!0}function Xh(e){e[Cs]=void 0}var Jh=new Set,Qh={};function Aa(e,t){ii(e,t),ii(e+"Capture",t)}function ii(e,t){for(Qh[e]=t,e=0;e<t.length;e++)Jh.add(t[e])}var s0=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Zh={},Fh={};function l0(e){return Oo.call(Fh,e)?!0:Oo.call(Zh,e)?!1:s0.test(e)?Fh[e]=!0:(Zh[e]=!0,!1)}var pe=!1;function Wh(){var e=pe;return pe=!1,e}function ks(e,t,n){if(l0(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function Ns(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function En(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,i)}}function xt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ed(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function o0(e,t,n){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var o=i.get,u=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(f){n=""+f,u.call(this,f)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(f){n=""+f},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function jo(e){if(!e._valueTracker){var t=ed(e)?"checked":"value";e._valueTracker=o0(e,t,""+e[t])}}function td(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=ed(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}var u0=/[\n"\\]/g;function Lt(e){return e.replace(u0,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Do(e,t,n,i,o,u,f,y){e.name="",f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"?e.type=f:e.removeAttribute("type"),t!=null?f==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+xt(t)):e.value!==""+xt(t)&&(e.value=""+xt(t)):f!=="submit"&&f!=="reset"||e.removeAttribute("value"),t!=null?f==="number"&&e.value==t?Uo(e,xt(e.value)):Uo(e,xt(t)):n!=null?Uo(e,xt(n)):i!=null&&e.removeAttribute("value"),o==null&&u!=null&&(e.defaultChecked=!!u),o!=null&&(e.checked=o&&typeof o!="function"&&typeof o!="symbol"),y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"?e.name=""+xt(y):e.removeAttribute("name")}function nd(e,t,n,i,o,u,f,y){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.type=u),t!=null||n!=null){if(!(u!=="submit"&&u!=="reset"||t!=null)){jo(e);return}n=n!=null?""+xt(n):"",t=t!=null?""+xt(t):n,y||t===e.value||(e.value=t),e.defaultValue=t}i=i??o,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=y?e.checked:!!i,e.defaultChecked=!!i,f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.name=f),jo(e)}function Uo(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function ri(e,t,n,i){if(e=e.options,t){t={};for(var o=0;o<n.length;o++)t["$"+n[o]]=!0;for(n=0;n<e.length;n++)o=t.hasOwnProperty("$"+e[n].value),e[n].selected!==o&&(e[n].selected=o),o&&i&&(e[n].defaultSelected=!0)}else{for(n=""+xt(n),t=null,o=0;o<e.length;o++){if(e[o].value===n){e[o].selected=!0,i&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function ad(e,t,n){if(t!=null&&(t=""+xt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+xt(n):""}function id(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(l(92));if(be(i)){if(1<i.length)throw Error(l(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=xt(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i),jo(e)}function si(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var c0=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function rd(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||c0.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function sd(e,t,n){if(t!=null&&typeof t!="object")throw Error(l(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="",pe=!0);for(var o in t)i=t[o],t.hasOwnProperty(o)&&n[o]!==i&&(rd(e,o,i),pe=!0)}else for(var u in t)t.hasOwnProperty(u)&&rd(e,u,t[u])}function Mo(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var h0=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),d0=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function js(e){return d0.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ln(){}var zo=null;function Bo(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var li=null,oi=null;function ld(e){var t=ni(e);if(t&&(e=t.stateNode)){var n=e[mt]||null;e:switch(e=t.stateNode,t.type){case"input":if(Do(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Lt(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var o=i[mt]||null;if(!o)throw Error(l(90));Do(i,o.value,o.defaultValue,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&td(i)}break e;case"textarea":ad(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&ri(e,!!n.multiple,t,!1)}}}var Lo=!1;function od(e,t,n){if(Lo)return e(t,n);Lo=!0;try{var i=e(t);return i}finally{if(Lo=!1,(li!==null||oi!==null)&&(jl(),li&&(t=li,e=oi,oi=li=null,ld(t),e)))for(t=0;t<e.length;t++)ld(e[t])}}function dr(e,t){var n=e.stateNode;if(n===null)return null;var i=n[mt]||null;if(i===null)return null;n=i[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(l(231,t,typeof n));return n}var An=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ho=!1;if(An)try{var fr={};Object.defineProperty(fr,"passive",{get:function(){Ho=!0}}),window.addEventListener("test",fr,fr),window.removeEventListener("test",fr,fr)}catch{Ho=!1}var Xn=null,qo=null,Ds=null;function ud(){if(Ds)return Ds;var e,t=qo,n=t.length,i,o="value"in Xn?Xn.value:Xn.textContent,u=o.length;for(e=0;e<n&&t[e]===o[e];e++);var f=n-e;for(i=1;i<=f&&t[n-i]===o[u-i];i++);return Ds=o.slice(e,1<i?1-i:void 0)}function Us(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Ms(){return!0}function cd(){return!1}function ht(e){function t(n,i,o,u,f){this._reactName=n,this._targetInst=o,this.type=i,this.nativeEvent=u,this.target=f,this.currentTarget=null;for(var y in e)e.hasOwnProperty(y)&&(n=e[y],this[y]=n?n(u):u[y]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Ms:cd,this.isPropagationStopped=cd,this}return $(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Ms)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Ms)},persist:function(){},isPersistent:Ms}),t}var Jn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},zs=ht(Jn),gr=$({},Jn,{view:0,detail:0}),f0=ht(gr),Io,Go,vr,Bs=$({},gr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Vo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==vr&&(vr&&e.type==="mousemove"?(Io=e.screenX-vr.screenX,Go=e.screenY-vr.screenY):Go=Io=0,vr=e),Io)},movementY:function(e){return"movementY"in e?e.movementY:Go}}),hd=ht(Bs),g0=$({},Bs,{dataTransfer:0}),v0=ht(g0),m0=$({},gr,{relatedTarget:0}),Po=ht(m0),y0=$({},Jn,{animationName:0,elapsedTime:0,pseudoElement:0}),p0=ht(y0),b0=$({},Jn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),_0=ht(b0),w0=$({},Jn,{data:0}),dd=ht(w0),S0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},T0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},E0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function A0(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=E0[e])?!!t[e]:!1}function Vo(){return A0}var O0=$({},gr,{key:function(e){if(e.key){var t=S0[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Us(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?T0[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Vo,charCode:function(e){return e.type==="keypress"?Us(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Us(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),R0=ht(O0),C0=$({},Bs,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),fd=ht(C0),x0=$({},Jn,{submitter:0}),k0=ht(x0),N0=$({},gr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Vo}),j0=ht(N0),D0=$({},Jn,{propertyName:0,elapsedTime:0,pseudoElement:0}),U0=ht(D0),M0=$({},Bs,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),z0=ht(M0),B0=$({},Jn,{newState:0,oldState:0,source:0}),L0=ht(B0),H0=[9,13,27,32],$o=An&&"CompositionEvent"in window,mr=null;An&&"documentMode"in document&&(mr=document.documentMode);var q0=An&&"TextEvent"in window&&!mr,gd=An&&(!$o||mr&&8<mr&&11>=mr),vd=" ",md=!1;function yd(e,t){switch(e){case"keyup":return H0.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function pd(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ui=!1;function I0(e,t){switch(e){case"compositionend":return pd(t);case"keypress":return t.which!==32?null:(md=!0,vd);case"textInput":return e=t.data,e===vd&&md?null:e;default:return null}}function G0(e,t){if(ui)return e==="compositionend"||!$o&&yd(e,t)?(e=ud(),Ds=qo=Xn=null,ui=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return gd&&t.locale!=="ko"?null:t.data;default:return null}}var P0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function bd(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!P0[e.type]:t==="textarea"}function _d(e,t,n,i){li?oi?oi.push(i):oi=[i]:li=i,t=Ll(t,"onChange"),0<t.length&&(n=new zs("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var yr=null,pr=null;function V0(e){ov(e,0)}function Ls(e){var t=hr(e);if(td(t))return e}function wd(e,t){if(e==="change")return t}var Sd=!1;if(An){var Ko;if(An){var Yo="oninput"in document;if(!Yo){var Td=document.createElement("div");Td.setAttribute("oninput","return;"),Yo=typeof Td.oninput=="function"}Ko=Yo}else Ko=!1;Sd=Ko&&(!document.documentMode||9<document.documentMode)}function Ed(){yr&&(yr.detachEvent("onpropertychange",Ad),pr=yr=null)}function Ad(e){if(e.propertyName==="value"&&Ls(pr)){var t=[];_d(t,pr,e,Bo(e)),od(V0,t)}}function $0(e,t,n){e==="focusin"?(Ed(),yr=t,pr=n,yr.attachEvent("onpropertychange",Ad)):e==="focusout"&&Ed()}function K0(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ls(pr)}function Y0(e,t){if(e==="click")return Ls(t)}function X0(e,t){if(e==="input"||e==="change")return Ls(t)}function J0(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var kt=typeof Object.is=="function"?Object.is:J0;function br(e,t){if(kt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var o=n[i];if(!Oo.call(t,o)||!kt(e[o],t[o]))return!1}return!0}function Xo(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Od(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Rd(e,t){var n=Od(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Od(n)}}function Cd(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Cd(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function xd(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Xo(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Xo(e.document)}return t}function Jo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Q0=An&&"documentMode"in document&&11>=document.documentMode,ci=null,Qo=null,_r=null,Zo=!1;function kd(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Zo||ci==null||ci!==Xo(i)||(i=ci,"selectionStart"in i&&Jo(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),_r&&br(_r,i)||(_r=i,i=Ll(Qo,"onSelect"),0<i.length&&(t=new zs("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=ci)))}function Oa(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var hi={animationend:Oa("Animation","AnimationEnd"),animationiteration:Oa("Animation","AnimationIteration"),animationstart:Oa("Animation","AnimationStart"),transitionrun:Oa("Transition","TransitionRun"),transitionstart:Oa("Transition","TransitionStart"),transitioncancel:Oa("Transition","TransitionCancel"),transitionend:Oa("Transition","TransitionEnd")},Fo={},Nd={};An&&(Nd=document.createElement("div").style,"AnimationEvent"in window||(delete hi.animationend.animation,delete hi.animationiteration.animation,delete hi.animationstart.animation),"TransitionEvent"in window||delete hi.transitionend.transition);function Ra(e){if(Fo[e])return Fo[e];if(!hi[e])return e;var t=hi[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Nd)return Fo[e]=t[n];return e}var jd=Ra("animationend"),Dd=Ra("animationiteration"),Ud=Ra("animationstart"),Z0=Ra("transitionrun"),F0=Ra("transitionstart"),W0=Ra("transitioncancel"),Md=Ra("transitionend"),zd=new Map,Wo="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Wo.push("scrollEnd");function Jt(e,t){zd.set(e,t),Aa(t,[e])}var ep=0;function On(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Wt.identifierPrefix;var n=ep++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function Bd(e){if(e==null||typeof e=="string")return e;var t=null,n=Ni;if(n!==null)for(var i=0;i<n.length;i++){var o=e[n[i]];if(o!=null){if(o==="none")return"none";t=t==null?o:t+(" "+o)}}return t??e.default}function Rn(e,t){return e=Bd(e),t=Bd(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Hs=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Ht=[],di=0,eu=0;function qs(){for(var e=di,t=eu=di=0;t<e;){var n=Ht[t];Ht[t++]=null;var i=Ht[t];Ht[t++]=null;var o=Ht[t];Ht[t++]=null;var u=Ht[t];if(Ht[t++]=null,i!==null&&o!==null){var f=i.pending;f===null?o.next=o:(o.next=f.next,f.next=o),i.pending=o}u!==0&&Ld(n,o,u)}}function Is(e,t,n,i){Ht[di++]=e,Ht[di++]=t,Ht[di++]=n,Ht[di++]=i,eu|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function tu(e,t,n,i){return Is(e,t,n,i),Gs(e)}function Ca(e,t){return Is(e,null,null,t),Gs(e)}function Ld(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var o=!1,u=e.return;u!==null;)u.childLanes|=n,i=u.alternate,i!==null&&(i.childLanes|=n),u.tag===22&&(e=u.stateNode,e===null||e._visibility&1||(o=!0)),e=u,u=u.return;return e.tag===3?(u=e.stateNode,o&&t!==null&&(o=31-Ct(n),e=u.hiddenUpdates,i=e[o],i===null?e[o]=[t]:i.push(t),t.lane=n|536870912),u):null}function Gs(e){if(50<Gr)throw Gr=0,Nl=null,Error(l(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var fi={};function tp(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function yt(e,t,n,i){return new tp(e,t,n,i)}function nu(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Cn(e,t){var n=e.alternate;return n===null?(n=yt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Hd(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Ps(e,t,n,i,o,u){var f=0;if(i=e,typeof i=="function")nu(i)&&(f=1);else if(typeof i=="string")f=xb(e,n,sn.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(i){case Xt:return e=yt(31,n,t,o),e.elementType=Xt,e.lanes=u,e;case Et:return xa(n.children,o,u,t);case At:f=8,o|=24;break;case Vn:return e=yt(12,n,t,o|2),e.elementType=Vn,e.lanes=u,e;case te:return e=yt(13,n,t,o),e.elementType=te,e.lanes=u,e;case ae:return e=yt(19,n,t,o),e.elementType=ae,e.lanes=u,e;case wn:case E:return e=o|32,e=yt(30,n,t,e),e.elementType=E,e.lanes=u,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case Ye:f=10;break e;case wa:f=9;break e;case P:f=11;break e;case Ce:f=14;break e;case we:f=16,i=null;break e}f=29,n=Error(l(130,e===null?"null":typeof e,"")),i=null}return t=yt(f,n,t,o),t.elementType=e,t.type=i,t.lanes=u,t}function xa(e,t,n,i){return e=yt(7,e,i,t),e.lanes=n,e}function au(e,t,n){return e=yt(6,e,null,t),e.lanes=n,e}function qd(e){var t=yt(18,null,null,0);return t.stateNode=e,t}function iu(e,t,n){return t=yt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Id=new WeakMap;function qt(e,t){if(typeof e=="object"&&e!==null){var n=Id.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Mh(t)},Id.set(e,t),t)}return{value:e,source:t,stack:Mh(t)}}var gi=[],vi=0,Vs=null,wr=0,It=[],Gt=0,Qn=null,on=1,un="";function xn(e,t){gi[vi++]=wr,gi[vi++]=Vs,Vs=e,wr=t}function Gd(e,t,n){It[Gt++]=on,It[Gt++]=un,It[Gt++]=Qn,Qn=e;var i=on;e=un;var o=32-Ct(i)-1;i&=~(1<<o),n+=1;var u=32-Ct(t)+o;if(30<u){var f=o-o%5;u=(i&(1<<f)-1).toString(32),i>>=f,o-=f,on=1<<32-Ct(t)+o|n<<o|i,un=u+e}else on=1<<u|n<<o|i,un=e}function $s(e){e.return!==null&&(xn(e,1),Gd(e,1,0))}function ru(e){for(;e===Vs;)Vs=gi[--vi],gi[vi]=null,wr=gi[--vi],gi[vi]=null;for(;e===Qn;)Qn=It[--Gt],It[Gt]=null,un=It[--Gt],It[Gt]=null,on=It[--Gt],It[Gt]=null}function Pd(e,t){It[Gt++]=on,It[Gt++]=un,It[Gt++]=Qn,on=t.id,un=t.overflow,Qn=e}var Je=null,Ne=null,ue=!1,Zn=null,Pt=!1,su=Error(l(519));function Fn(e){var t=Error(l(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Sr(qt(t,e)),su}function Vd(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[et]=e,t[mt]=i,n){case"dialog":he("cancel",t),he("close",t);break;case"iframe":case"object":case"embed":he("load",t);break;case"video":case"audio":for(n=0;n<Vr.length;n++)he(Vr[n],t);break;case"source":he("error",t);break;case"img":case"image":case"link":he("error",t),he("load",t);break;case"details":he("toggle",t);break;case"input":he("invalid",t),nd(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":he("invalid",t);break;case"textarea":he("invalid",t),id(t,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||dv(t.textContent,n)?(i.popover!=null&&(he("beforetoggle",t),he("toggle",t)),i.onScroll!=null&&he("scroll",t),i.onScrollEnd!=null&&he("scrollend",t),i.onClick!=null&&(t.onclick=ln),t=!0):t=!1,t||Fn(e,!0)}function Ks(e){for(Je=e.return;Je;)switch(Je.tag){case 5:case 31:case 13:Pt=!1;return;case 27:case 3:Pt=!0;return;default:Je=Je.return}}function mi(e){if(e!==Je)return!1;if(!ue)return Ks(e),ue=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||zc(e.type,e.memoizedProps)),n=!n),n&&Ne&&Fn(e),Ks(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(l(317));Ne=Nv(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(l(317));Ne=Nv(e)}else t===27?(t=Ne,ga(e.type)?(e=$c,$c=null,Ne=e):Ne=t):Ne=Je?$t(e.stateNode.nextSibling):null;return!0}function ka(){Ne=Je=null,ue=!1}function lu(){var e=Zn;return e!==null&&(_t===null?_t=e:_t.push.apply(_t,e),Zn=null),e}function Sr(e){Zn===null?Zn=[e]:Zn.push(e)}var ou=rn(null),Na=null,kn=null;function Wn(e,t,n){ke(ou,t._currentValue),t._currentValue=n}function Nn(e){e._currentValue=ou.current,We(ou)}function Ys(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function uu(e,t,n,i){var o=e.child;for(o!==null&&(o.return=e);o!==null;){var u=o.dependencies;if(u!==null){var f=o.child;u=u.firstContext;e:for(;u!==null;){var y=u;u=o;for(var _=0;_<t.length;_++)if(y.context===t[_]){u.lanes|=n,y=u.alternate,y!==null&&(y.lanes|=n),Ys(u.return,n,e),i||(f=null);break e}u=y.next}}else if(o.tag===18){if(f=o.return,f===null)throw Error(l(341));f.lanes|=n,u=f.alternate,u!==null&&(u.lanes|=n),Ys(f,n,e),f=null}else o.tag===13&&o.memoizedState!==null&&o.memoizedState.dehydrated===null?(o.lanes|=n,f=o.alternate,f!==null&&(f.lanes|=n),Ys(o.return,n,e),f=o.child,f=f!==null?f.sibling:null):f=o.child;if(f!==null)f.return=o;else for(f=o;f!==null;){if(f===e){f=null;break}if(o=f.sibling,o!==null){o.return=f.return,f=o;break}f=f.return}o=f}}function ja(e,t,n,i){e=null;for(var o=t,u=!1;o!==null;){if(!u){if((o.flags&524288)!==0)u=!0;else if((o.flags&262144)!==0)break}if(o.tag===10){var f=o.alternate;if(f===null)throw Error(l(387));if(f=f.memoizedProps,f!==null){var y=o.type;kt(o.pendingProps.value,f.value)||(e!==null?e.push(y):e=[y])}}else if(o===_s.current){if(f=o.alternate,f===null)throw Error(l(387));f.memoizedState.memoizedState!==o.memoizedState.memoizedState&&(e!==null?e.push(Ii):e=[Ii])}o=o.return}return e!==null&&uu(t,e,n,i),t.flags|=262144,e!==null}function Xs(e){for(e=e.firstContext;e!==null;){if(!kt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Da(e){Na=e,kn=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function tt(e){return $d(Na,e)}function Js(e,t){return Na===null&&Da(e),$d(e,t)}function $d(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},kn===null){if(e===null)throw Error(l(308));kn=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else kn=kn.next=t;return n}var np=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},ap=r.unstable_scheduleCallback,ip=r.unstable_NormalPriority,Ie={$$typeof:Ye,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function cu(){return{controller:new np,data:new Map,refCount:0}}function Tr(e){e.refCount--,e.refCount===0&&ap(ip,function(){e.controller.abort()})}function Kd(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var i=t[e];n.indexOf(i)===-1&&n.push(i)}}}var Er=null;function rp(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ar=null,hu=0,Ua=0,yi=null;function sp(e,t){if(Ar===null){var n=Ar=[];hu=0,Ua=Rc(),yi={status:"pending",value:void 0,then:function(i){n.push(i)}}}return hu++,t.then(Yd,Yd),t}function Yd(){if(--hu===0&&(Er=null,Ar!==null)){yi!==null&&(yi.status="fulfilled");var e=Ar;Ar=null,Ua=0,yi=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function lp(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(o){n.push(o)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var o=0;o<n.length;o++)(0,n[o])(t)},function(o){for(i.status="rejected",i.reason=o,o=0;o<n.length;o++)(0,n[o])(void 0)}),i}var Xd=X.S;X.S=function(e,t){if(Ig=Ot(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&sp(e,t),Er!==null)for(var n=Mi;n!==null;)Kd(n,Er),n=n.next;if(n=e.types,n!==null){for(var i=Mi;i!==null;)Kd(i,n),i=i.next;if(Ua!==0){i=Er,i===null&&(i=Er=[]);for(var o=0;o<n.length;o++){var u=n[o];i.indexOf(u)===-1&&i.push(u)}}}Xd!==null&&Xd(e,t)};var Ma=rn(null);function du(){var e=Ma.current;return e!==null?e:xe.pooledCache}function Qs(e,t){t===null?ke(Ma,Ma.current):ke(Ma,t.pool)}function Jd(){var e=du();return e===null?null:{parent:Ie._currentValue,pool:e}}var pi=Error(l(460)),fu=Error(l(474)),Zs=Error(l(542)),Fs={then:function(){}};function Qd(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Zd(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(ln,ln),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Wd(e),e===void 0&&!("reason"in t)?Error(l(600)):e;default:if(typeof t.status=="string")t.then(ln,ln);else{if(e=xe,e!==null&&100<e.shellSuspendCounter)throw Error(l(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var o=t;o.status="fulfilled",o.value=i}},function(i){if(t.status==="pending"){var o=t;o.status="rejected",o.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Wd(e),e}throw Ba=t,pi}}function za(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Ba=n,pi):n}}var Ba=null;function Fd(){if(Ba===null)throw Error(l(459));var e=Ba;return Ba=null,e}function Wd(e){if(e===pi||e===Zs)throw Error(l(483))}var bi=null,Or=0;function Ws(e){var t=Or;return Or+=1,bi===null&&(bi=[]),Zd(bi,e,t)}function ea(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function el(e,t){throw t.$$typeof===se?Error(l(525)):(e=Object.prototype.toString.call(t),Error(l(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function ef(e){function t(O,S){if(e){var x=O.deletions;x===null?(O.deletions=[S],O.flags|=16):x.push(S)}}function n(O,S){if(!e)return null;for(;S!==null;)t(O,S),S=S.sibling;return null}function i(O){for(var S=new Map;O!==null;)O.key===null?S.set(O.index,O):S.set(O.key,O),O=O.sibling;return S}function o(O,S){return O=Cn(O,S),O.index=0,O.sibling=null,O}function u(O,S,x){return O.index=x,e?(x=O.alternate,x!==null?(x=x.index,x<S?(O.flags|=2,S):x):(O.flags|=134217730,S)):(O.flags|=1048576,S)}function f(O){return e&&O.alternate===null&&(O.flags|=134217730),O}function y(O,S,x,M){return S===null||S.tag!==6?(S=au(x,O.mode,M),S.return=O,S):(S=o(S,x),S.return=O,S)}function _(O,S,x,M){var K=x.type;return K===Et?(O=N(O,S,x.props.children,M,x.key),ea(O,x),O):S!==null&&(S.elementType===K||typeof K=="object"&&K!==null&&K.$$typeof===we&&za(K)===S.type)?(S=o(S,x.props),ea(S,x),S.return=O,S):(S=Ps(x.type,x.key,x.props,null,O.mode,M),ea(S,x),S.return=O,S)}function R(O,S,x,M){return S===null||S.tag!==4||S.stateNode.containerInfo!==x.containerInfo||S.stateNode.implementation!==x.implementation?(S=iu(x,O.mode,M),S.return=O,S):(S=o(S,x.children||[]),S.return=O,S)}function N(O,S,x,M,K){return S===null||S.tag!==7?(S=xa(x,O.mode,M,K),S.return=O,S):(S=o(S,x),S.return=O,S)}function z(O,S,x){if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return S=au(""+S,O.mode,x),S.return=O,S;if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Me:return x=Ps(S.type,S.key,S.props,null,O.mode,x),ea(x,S),x.return=O,x;case ot:return S=iu(S,O.mode,x),S.return=O,S;case we:return S=za(S),z(O,S,x)}if(be(S)||Z(S))return S=xa(S,O.mode,x,null),S.return=O,S;if(typeof S.then=="function")return z(O,Ws(S),x);if(S.$$typeof===Ye)return z(O,Js(O,S),x);el(O,S)}return null}function A(O,S,x,M){var K=S!==null?S.key:null;if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return K!==null?null:y(O,S,""+x,M);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Me:return x.key===K?_(O,S,x,M):null;case ot:return x.key===K?R(O,S,x,M):null;case we:return x=za(x),A(O,S,x,M)}if(be(x)||Z(x))return K!==null?null:N(O,S,x,M,null);if(typeof x.then=="function")return A(O,S,Ws(x),M);if(x.$$typeof===Ye)return A(O,S,Js(O,x),M);el(O,x)}return null}function k(O,S,x,M,K){if(typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint")return O=O.get(x)||null,y(S,O,""+M,K);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case Me:return O=O.get(M.key===null?x:M.key)||null,_(S,O,M,K);case ot:return O=O.get(M.key===null?x:M.key)||null,R(S,O,M,K);case we:return M=za(M),k(O,S,x,M,K)}if(be(M)||Z(M))return O=O.get(x)||null,N(S,O,M,K,null);if(typeof M.then=="function")return k(O,S,x,Ws(M),K);if(M.$$typeof===Ye)return k(O,S,x,Js(S,M),K);el(S,M)}return null}function G(O,S,x,M){for(var K=null,fe=null,J=S,ee=S=0,Ve=null;J!==null&&ee<x.length;ee++){J.index>ee?(Ve=J,J=null):Ve=J.sibling;var ge=A(O,J,x[ee],M);if(ge===null){J===null&&(J=Ve);break}e&&J&&ge.alternate===null&&t(O,J),S=u(ge,S,ee),fe===null?K=ge:fe.sibling=ge,fe=ge,J=Ve}if(ee===x.length)return n(O,J),ue&&xn(O,ee),K;if(J===null){for(;ee<x.length;ee++)J=z(O,x[ee],M),J!==null&&(S=u(J,S,ee),fe===null?K=J:fe.sibling=J,fe=J);return ue&&xn(O,ee),K}for(J=i(J);ee<x.length;ee++)Ve=k(J,O,ee,x[ee],M),Ve!==null&&(e&&(ge=Ve.alternate,ge!==null&&J.delete(ge.key===null?ee:ge.key)),S=u(Ve,S,ee),fe===null?K=Ve:fe.sibling=Ve,fe=Ve);return e&&J.forEach(function(ba){return t(O,ba)}),ue&&xn(O,ee),K}function Y(O,S,x,M){if(x==null)throw Error(l(151));for(var K=null,fe=null,J=S,ee=S=0,Ve=null,ge=x.next();J!==null&&!ge.done;ee++,ge=x.next()){J.index>ee?(Ve=J,J=null):Ve=J.sibling;var ba=A(O,J,ge.value,M);if(ba===null){J===null&&(J=Ve);break}e&&J&&ba.alternate===null&&t(O,J),S=u(ba,S,ee),fe===null?K=ba:fe.sibling=ba,fe=ba,J=Ve}if(ge.done)return n(O,J),ue&&xn(O,ee),K;if(J===null){for(;!ge.done;ee++,ge=x.next())ge=z(O,ge.value,M),ge!==null&&(S=u(ge,S,ee),fe===null?K=ge:fe.sibling=ge,fe=ge);return ue&&xn(O,ee),K}for(J=i(J);!ge.done;ee++,ge=x.next())ge=k(J,O,ee,ge.value,M),ge!==null&&(e&&(Ve=ge.alternate,Ve!==null&&J.delete(Ve.key===null?ee:Ve.key)),S=u(ge,S,ee),fe===null?K=ge:fe.sibling=ge,fe=ge);return e&&J.forEach(function(Ib){return t(O,Ib)}),ue&&xn(O,ee),K}function oe(O,S,x,M){if(typeof x=="object"&&x!==null&&x.type===Et&&x.key===null&&x.props.ref===void 0&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case Me:e:{for(var K=x.key;S!==null;){if(S.key===K){if(K=x.type,K===Et){if(S.tag===7){n(O,S.sibling),M=o(S,x.props.children),ea(M,x),M.return=O,O=M;break e}}else if(S.elementType===K||typeof K=="object"&&K!==null&&K.$$typeof===we&&za(K)===S.type){n(O,S.sibling),M=o(S,x.props),ea(M,x),M.return=O,O=M;break e}n(O,S);break}else t(O,S);S=S.sibling}x.type===Et?(M=xa(x.props.children,O.mode,M,x.key),ea(M,x),M.return=O,O=M):(M=Ps(x.type,x.key,x.props,null,O.mode,M),ea(M,x),M.return=O,O=M)}return f(O);case ot:e:{for(K=x.key;S!==null;){if(S.key===K)if(S.tag===4&&S.stateNode.containerInfo===x.containerInfo&&S.stateNode.implementation===x.implementation){n(O,S.sibling),M=o(S,x.children||[]),M.return=O,O=M;break e}else{n(O,S);break}else t(O,S);S=S.sibling}M=iu(x,O.mode,M),M.return=O,O=M}return f(O);case we:return x=za(x),oe(O,S,x,M)}if(be(x))return G(O,S,x,M);if(Z(x)){if(K=Z(x),typeof K!="function")throw Error(l(150));return x=K.call(x),Y(O,S,x,M)}if(typeof x.then=="function")return oe(O,S,Ws(x),M);if(x.$$typeof===Ye)return oe(O,S,Js(O,x),M);el(O,x)}return typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint"?(x=""+x,S!==null&&S.tag===6?(n(O,S.sibling),M=o(S,x),M.return=O,O=M):(n(O,S),M=au(x,O.mode,M),M.return=O,O=M),f(O)):n(O,S)}return function(O,S,x,M){try{Or=0;var K=oe(O,S,x,M);return bi=null,K}catch(J){if(J===pi||J===Zs)throw J;var fe=yt(29,J,null,O.mode);return fe.lanes=M,fe.return=O,fe}finally{}}}var La=ef(!0),tf=ef(!1),ta=!1;function gu(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function vu(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function na(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function aa(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(_e&2)!==0){var o=i.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),i.pending=t,t=Gs(e),Ld(e,null,n),t}return Is(e,i,t,n),Gs(e)}function Rr(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,Gh(e,n)}}function mu(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var o=null,u=null;if(n=n.firstBaseUpdate,n!==null){do{var f={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};u===null?o=u=f:u=u.next=f,n=n.next}while(n!==null);u===null?o=u=t:u=u.next=t}else o=u=t;n={baseState:i.baseState,firstBaseUpdate:o,lastBaseUpdate:u,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var yu=!1;function Cr(){if(yu){var e=yi;if(e!==null)throw e}}function xr(e,t,n,i){yu=!1;var o=e.updateQueue;ta=!1;var u=o.firstBaseUpdate,f=o.lastBaseUpdate,y=o.shared.pending;if(y!==null){o.shared.pending=null;var _=y,R=_.next;_.next=null,f===null?u=R:f.next=R,f=_;var N=e.alternate;N!==null&&(N=N.updateQueue,y=N.lastBaseUpdate,y!==f&&(y===null?N.firstBaseUpdate=R:y.next=R,N.lastBaseUpdate=_))}if(u!==null){var z=o.baseState;f=0,N=R=_=null,y=u;do{var A=y.lane&-536870913,k=A!==y.lane;if(k?(de&A)===A:(i&A)===A){A!==0&&A===Ua&&(yu=!0),N!==null&&(N=N.next={lane:0,tag:y.tag,payload:y.payload,callback:null,next:null});e:{var G=e,Y=y;A=t;var oe=n;switch(Y.tag){case 1:if(G=Y.payload,typeof G=="function"){z=G.call(oe,z,A);break e}z=G;break e;case 3:G.flags=G.flags&-65537|128;case 0:if(G=Y.payload,A=typeof G=="function"?G.call(oe,z,A):G,A==null)break e;z=$({},z,A);break e;case 2:ta=!0}}A=y.callback,A!==null&&(e.flags|=64,k&&(e.flags|=8192),k=o.callbacks,k===null?o.callbacks=[A]:k.push(A))}else k={lane:A,tag:y.tag,payload:y.payload,callback:y.callback,next:null},N===null?(R=N=k,_=z):N=N.next=k,f|=A;if(y=y.next,y===null){if(y=o.shared.pending,y===null)break;k=y,y=k.next,k.next=null,o.lastBaseUpdate=k,o.shared.pending=null}}while(!0);N===null&&(_=z),o.baseState=_,o.firstBaseUpdate=R,o.lastBaseUpdate=N,u===null&&(o.shared.lanes=0),ca|=f,e.lanes=f,e.memoizedState=z}}function nf(e,t){if(typeof e!="function")throw Error(l(191,e));e.call(t)}function af(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)nf(n[e],t)}var ia=rn(null),tl=rn(0);function rf(e,t){e=zn,ke(tl,e),ke(ia,t),zn=e|t.baseLanes}function pu(){ke(tl,zn),ke(ia,ia.current)}function bu(){zn=tl.current,We(ia),We(tl)}var nt=rn(null),ut=null;function ra(e){var t=e.alternate;ke(at,at.current&1),ke(nt,e),ut===null&&(t===null||ia.current!==null||t.memoizedState!==null)&&(ut=e)}function _u(e){ke(at,at.current),ke(nt,e),ut===null&&(ut=e)}function sf(e){e.tag===22?(ke(at,at.current),ke(nt,e),ut===null&&(ut=e)):sa()}function sa(){ke(at,at.current),ke(nt,nt.current)}function Nt(e){We(nt),ut===e&&(ut=null),We(at)}var at=rn(0);function kr(e,t){ke(nt,nt.current),ke(at,t)}function wu(e){We(at),We(nt),ut===e&&(ut=null)}function nl(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Pc(n)||Vc(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var jn=0,le=null,Re=null,Ge=null,al=!1,_i=!1,Ha=!1,il=0,Nr=0,wi=null,op=0;function Le(){throw Error(l(321))}function Su(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!kt(e[n],t[n]))return!1;return!0}function Tu(e,t,n,i,o,u){return jn=u,le=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,X.H=e===null||e.memoizedState===null?Pf:Vf,Ha=!1,u=n(i,o),Ha=!1,_i&&(u=of(t,n,i,o)),lf(e),u}function lf(e){X.H=hl;var t=Re!==null&&Re.next!==null;if(jn=0,Ge=Re=le=null,al=!1,Nr=0,wi=null,t)throw Error(l(300));e===null||Pe||(e=e.dependencies,e!==null&&Xs(e)&&(Pe=!0))}function of(e,t,n,i){le=e;var o=0;do{if(_i&&(wi=null),Nr=0,_i=!1,25<=o)throw Error(l(301));if(o+=1,Ge=Re=null,e.updateQueue!=null){var u=e.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}X.H=mp,u=t(n,i)}while(_i);return u}function up(){var e=X.H,t=e.useState()[0];return t=typeof t.then=="function"?jr(t):t,e=e.useState()[0],(Re!==null?Re.memoizedState:null)!==e&&(le.flags|=1024),t}function Eu(){var e=il!==0;return il=0,e}function Au(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Ou(e){if(al){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}al=!1}jn=0,Ge=Re=le=null,_i=!1,Nr=il=0,wi=null}function dt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ge===null?le.memoizedState=Ge=e:Ge=Ge.next=e,Ge}function qe(){if(Re===null){var e=le.alternate;e=e!==null?e.memoizedState:null}else e=Re.next;var t=Ge===null?le.memoizedState:Ge.next;if(t!==null)Ge=t,Re=e;else{if(e===null)throw le.alternate===null?Error(l(467)):Error(l(310));Re=e,e={memoizedState:Re.memoizedState,baseState:Re.baseState,baseQueue:Re.baseQueue,queue:Re.queue,next:null},Ge===null?le.memoizedState=Ge=e:Ge=Ge.next=e}return Ge}function rl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function jr(e){var t=Nr;return Nr+=1,wi===null&&(wi=[]),e=Zd(wi,e,t),t=le,(Ge===null?t.memoizedState:Ge.next)===null&&(t=t.alternate,X.H=t===null||t.memoizedState===null?Pf:Vf),e}function sl(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return jr(e);if(e.$$typeof===B)return;if(e.$$typeof===Ye)return tt(e)}throw Error(l(438,String(e)))}function Ru(e){var t=null,n=le.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=le.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(o){return o.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=rl(),le.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=Sa;return t.index++,n}function Dn(e,t){return typeof t=="function"?t(e):t}function ll(e){var t=qe();return Cu(t,Re,e)}function Cu(e,t,n){var i=e.queue;if(i===null)throw Error(l(311));i.lastRenderedReducer=n;var o=e.baseQueue,u=i.pending;if(u!==null){if(o!==null){var f=o.next;o.next=u.next,u.next=f}t.baseQueue=o=u,i.pending=null}if(u=e.baseState,o===null)e.memoizedState=u;else{t=o.next;var y=f=null,_=null,R=t,N=!1;do{var z=R.lane&-536870913;if(z!==R.lane?(de&z)===z:(jn&z)===z){var A=R.revertLane;if(A===0)_!==null&&(_=_.next={lane:0,revertLane:0,gesture:null,action:R.action,hasEagerState:R.hasEagerState,eagerState:R.eagerState,next:null}),z===Ua&&(N=!0);else if((jn&A)===A){R=R.next,A===Ua&&(N=!0);continue}else z={lane:0,revertLane:R.revertLane,gesture:null,action:R.action,hasEagerState:R.hasEagerState,eagerState:R.eagerState,next:null},_===null?(y=_=z,f=u):_=_.next=z,le.lanes|=A,ca|=A;z=R.action,Ha&&n(u,z),u=R.hasEagerState?R.eagerState:n(u,z)}else A={lane:z,revertLane:R.revertLane,gesture:R.gesture,action:R.action,hasEagerState:R.hasEagerState,eagerState:R.eagerState,next:null},_===null?(y=_=A,f=u):_=_.next=A,le.lanes|=z,ca|=z;R=R.next}while(R!==null&&R!==t);if(_===null?f=u:_.next=y,!kt(u,e.memoizedState)&&(Pe=!0,N&&(n=yi,n!==null)))throw n;e.memoizedState=u,e.baseState=f,e.baseQueue=_,i.lastRenderedState=u}return o===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function xu(e){var t=qe(),n=t.queue;if(n===null)throw Error(l(311));n.lastRenderedReducer=e;var i=n.dispatch,o=n.pending,u=t.memoizedState;if(o!==null){n.pending=null;var f=o=o.next;do u=e(u,f.action),f=f.next;while(f!==o);kt(u,t.memoizedState)||(Pe=!0),t.memoizedState=u,t.baseQueue===null&&(t.baseState=u),n.lastRenderedState=u}return[u,i]}function uf(e,t,n){var i=le,o=qe(),u=ue;if(u){if(n===void 0)throw Error(l(407));n=n()}else n=t();var f=!kt((Re||o).memoizedState,n);if(f&&(o.memoizedState=n,Pe=!0),o=o.queue,ju(df.bind(null,i,o,e),[e]),e=o.getSnapshot!==t||f||Ge!==null&&(Ge.memoizedState.tag&1)!==0,Si(e?9:8,{destroy:void 0},hf.bind(null,i,o,n,t),null),e){if(i.flags|=2048,xe===null)throw Error(l(349));u||(jn&127)!==0||cf(i,t,n)}return n}function cf(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=le.updateQueue,t===null?(t=rl(),le.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function hf(e,t,n,i){t.value=n,t.getSnapshot=i,ff(t)&&gf(e)}function df(e,t,n){return n(function(){ff(t)&&gf(e)})}function ff(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!kt(e,n)}catch{return!0}}function gf(e){var t=Ca(e,2);t!==null&&wt(t,e,2)}function ku(e){var t=dt();if(typeof e=="function"){var n=e;if(e=n(),Ha){Yn(!0);try{n()}finally{Yn(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Dn,lastRenderedState:e},t}function vf(e,t,n,i){return e.baseState=n,Cu(e,Re,typeof i=="function"?i:Dn)}function cp(e,t,n,i,o){if(cl(e))throw Error(l(485));if(e=t.action,e!==null){var u={payload:o,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(f){u.listeners.push(f)}};X.T!==null?n(!0):u.isTransition=!1,i(u),n=t.pending,n===null?(u.next=t.pending=u,mf(t,u)):(u.next=n.next,t.pending=n.next=u)}}function mf(e,t){var n=t.action,i=t.payload,o=e.state;if(t.isTransition){var u=X.T,f={};f.types=u!==null?u.types:null,X.T=f;try{var y=n(o,i),_=X.S;_!==null&&_(f,y),yf(e,t,y)}catch(R){Nu(e,t,R)}finally{u!==null&&f.types!==null&&(u.types=f.types),X.T=u}}else try{u=n(o,i),yf(e,t,u)}catch(R){Nu(e,t,R)}}function yf(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){pf(e,t,i)},function(i){return Nu(e,t,i)}):pf(e,t,n)}function pf(e,t,n){t.status="fulfilled",t.value=n,bf(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,mf(e,n)))}function Nu(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,bf(t),t=t.next;while(t!==i)}e.action=null}function bf(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function _f(e,t){return t}function wf(e,t){if(ue){var n=xe.formState;if(n!==null){e:{var i=le;if(ue){if(Ne){t:{for(var o=Ne,u=Pt;o.nodeType!==8;){if(!u){o=null;break t}if(o=$t(o.nextSibling),o===null){o=null;break t}}u=o.data,o=u==="F!"||u==="F"?o:null}if(o){Ne=$t(o.nextSibling),i=o.data==="F!";break e}}Fn(i)}i=!1}i&&(t=n[0])}}return n=dt(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:_f,lastRenderedState:t},n.queue=i,n=qf.bind(null,le,i),i.dispatch=n,i=ku(!1),u=Bu.bind(null,le,!1,i.queue),i=dt(),o={state:t,dispatch:null,action:e,pending:null},i.queue=o,n=cp.bind(null,le,o,u,n),o.dispatch=n,i.memoizedState=e,[t,n,!1]}function Sf(e){var t=qe();return Tf(t,Re,e)}function Tf(e,t,n){if(t=Cu(e,t,_f)[0],e=ll(Dn)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=jr(t)}catch(f){throw f===pi?Zs:f}else i=t;t=qe();var o=t.queue,u=o.dispatch;return n!==t.memoizedState&&(le.flags|=2048,Si(9,{destroy:void 0},hp.bind(null,o,n),null)),[i,u,e]}function hp(e,t){e.action=t}function Ef(e){var t=qe(),n=Re;if(n!==null)return Tf(t,n,e);qe(),t=t.memoizedState,n=qe();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function Si(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=le.updateQueue,t===null&&(t=rl(),le.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function Af(){return qe().memoizedState}function ol(e,t,n,i){var o=dt();le.flags|=e,o.memoizedState=Si(1|t,{destroy:void 0},n,i===void 0?null:i)}function ul(e,t,n,i){var o=qe();i=i===void 0?null:i;var u=o.memoizedState.inst;Re!==null&&i!==null&&Su(i,Re.memoizedState.deps)?o.memoizedState=Si(t,u,n,i):(le.flags|=e,o.memoizedState=Si(1|t,u,n,i))}function Of(e,t){ol(8390656,8,e,t)}function ju(e,t){ul(2048,8,e,t)}function dp(e){le.flags|=4;var t=le.updateQueue;if(t===null)t=rl(),le.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Rf(e){var t=qe().memoizedState;return dp({ref:t,nextImpl:e}),function(){if((_e&2)!==0)throw Error(l(440));return t.impl.apply(void 0,arguments)}}function Cf(e,t){return ul(4,2,e,t)}function xf(e,t){return ul(4,4,e,t)}function kf(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Nf(e,t,n){n=n!=null?n.concat([e]):null,ul(4,4,kf.bind(null,t,e),n)}function Du(){}function jf(e,t){var n=qe();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&Su(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function Df(e,t){var n=qe();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&Su(t,i[1]))return i[0];if(i=e(),Ha){Yn(!0);try{e()}finally{Yn(!1)}}return n.memoizedState=[i,t],i}function Uu(e,t,n){return n===void 0||(jn&1073741824)!==0&&(de&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=Pg(),le.lanes|=e,ca|=e,n)}function Uf(e,t,n,i){return kt(n,t)?n:ia.current!==null?(e=Uu(e,n,i),kt(e,t)||(Pe=!0),e):(jn&106)===0||(jn&1073741824)!==0&&(de&261930)===0?(Pe=!0,e.memoizedState=n):(e=Pg(),le.lanes|=e,ca|=e,t)}function Mf(e,t,n,i,o){var u=ie.p;ie.p=u!==0&&8>u?u:8;var f=X.T,y={};y.types=f!==null?f.types:null,X.T=y,Bu(e,!1,t,n);try{var _=o(),R=X.S;if(R!==null&&R(y,_),_!==null&&typeof _=="object"&&typeof _.then=="function"){var N=lp(_,i);Dr(e,t,N,Mt(e))}else Dr(e,t,i,Mt(e))}catch(z){Dr(e,t,{then:function(){},status:"rejected",reason:z},Mt())}finally{ie.p=u,f!==null&&y.types!==null&&(f.types=y.types),X.T=f}}function fp(){}function Mu(e,t,n,i){if(e.tag!==5)throw Error(l(476));var o=zf(e).queue;Mf(e,o,t,Sn,n===null?fp:function(){return Bf(e),n(i)})}function zf(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Sn,baseState:Sn,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Dn,lastRenderedState:Sn},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Dn,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Bf(e){var t=zf(e);t.next===null&&(t=e.alternate.memoizedState),Dr(e,t.next.queue,{},Mt())}function zu(){return tt(Ii)}function Lf(){return qe().memoizedState}function Hf(){return qe().memoizedState}function gp(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Mt();e=na(n);var i=aa(t,e,n);i!==null&&(wt(i,t,n),Rr(i,t,n)),t={cache:cu()},e.payload=t;return}t=t.return}}function vp(e,t,n){var i=Mt();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},cl(e)?If(t,n):(n=tu(e,t,n,i),n!==null&&(wt(n,e,i),Gf(n,t,i)))}function qf(e,t,n){var i=Mt();Dr(e,t,n,i)}function Dr(e,t,n,i){var o={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(cl(e))If(t,o);else{var u=e.alternate;if(e.lanes===0&&(u===null||u.lanes===0)&&(u=t.lastRenderedReducer,u!==null))try{var f=t.lastRenderedState,y=u(f,n);if(o.hasEagerState=!0,o.eagerState=y,kt(y,f))return Is(e,t,o,0),xe===null&&qs(),!1}catch{}finally{}if(n=tu(e,t,o,i),n!==null)return wt(n,e,i),Gf(n,t,i),!0}return!1}function Bu(e,t,n,i){if(i={lane:2,revertLane:Rc(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},cl(e)){if(t)throw Error(l(479))}else t=tu(e,n,i,2),t!==null&&wt(t,e,2)}function cl(e){var t=e.alternate;return e===le||t!==null&&t===le}function If(e,t){_i=al=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Gf(e,t,n){if((n&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,Gh(e,n)}}var hl={readContext:tt,use:sl,useCallback:Le,useContext:Le,useEffect:Le,useImperativeHandle:Le,useLayoutEffect:Le,useInsertionEffect:Le,useMemo:Le,useReducer:Le,useRef:Le,useState:Le,useDebugValue:Le,useDeferredValue:Le,useTransition:Le,useSyncExternalStore:Le,useId:Le,useHostTransitionStatus:Le,useFormState:Le,useActionState:Le,useOptimistic:Le,useMemoCache:Le,useCacheRefresh:Le,useEffectEvent:Le},Pf={readContext:tt,use:sl,useCallback:function(e,t){return dt().memoizedState=[e,t===void 0?null:t],e},useContext:tt,useEffect:Of,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,ol(4194308,4,kf.bind(null,t,e),n)},useLayoutEffect:function(e,t){return ol(4194308,4,e,t)},useInsertionEffect:function(e,t){ol(4,2,e,t)},useMemo:function(e,t){var n=dt();t=t===void 0?null:t;var i=e();if(Ha){Yn(!0);try{e()}finally{Yn(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=dt();if(n!==void 0){var o=n(t);if(Ha){Yn(!0);try{n(t)}finally{Yn(!1)}}}else o=t;return i.memoizedState=i.baseState=o,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:o},i.queue=e,e=e.dispatch=vp.bind(null,le,e),[i.memoizedState,e]},useRef:function(e){var t=dt();return e={current:e},t.memoizedState=e},useState:function(e){e=ku(e);var t=e.queue,n=qf.bind(null,le,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Du,useDeferredValue:function(e,t){var n=dt();return Uu(n,e,t)},useTransition:function(){var e=ku(!1);return e=Mf.bind(null,le,e.queue,!0,!1),dt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=le,o=dt();if(ue){if(n===void 0)throw Error(l(407));n=n()}else{if(n=t(),xe===null)throw Error(l(349));(de&127)!==0||cf(i,t,n)}o.memoizedState=n;var u={value:n,getSnapshot:t};return o.queue=u,Of(df.bind(null,i,u,e),[e]),i.flags|=2048,Si(9,{destroy:void 0},hf.bind(null,i,u,n,t),null),n},useId:function(){var e=dt(),t=xe.identifierPrefix;if(ue){var n=un,i=on;n=(i&~(1<<32-Ct(i)-1)).toString(32)+n,t="_"+t+"R_"+n,n=il++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=op++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:zu,useFormState:wf,useActionState:wf,useOptimistic:function(e){var t=dt();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Bu.bind(null,le,!0,n),n.dispatch=t,[e,t]},useMemoCache:Ru,useCacheRefresh:function(){return dt().memoizedState=gp.bind(null,le)},useEffectEvent:function(e){var t=dt(),n={impl:e};return t.memoizedState=n,function(){if((_e&2)!==0)throw Error(l(440));return n.impl.apply(void 0,arguments)}}},Vf={readContext:tt,use:sl,useCallback:jf,useContext:tt,useEffect:ju,useImperativeHandle:Nf,useInsertionEffect:Cf,useLayoutEffect:xf,useMemo:Df,useReducer:ll,useRef:Af,useState:function(){return ll(Dn)},useDebugValue:Du,useDeferredValue:function(e,t){var n=qe();return Uf(n,Re.memoizedState,e,t)},useTransition:function(){var e=ll(Dn)[0],t=qe().memoizedState;return[typeof e=="boolean"?e:jr(e),t]},useSyncExternalStore:uf,useId:Lf,useHostTransitionStatus:zu,useFormState:Sf,useActionState:Sf,useOptimistic:function(e,t){var n=qe();return vf(n,Re,e,t)},useMemoCache:Ru,useCacheRefresh:Hf,useEffectEvent:Rf},mp={readContext:tt,use:sl,useCallback:jf,useContext:tt,useEffect:ju,useImperativeHandle:Nf,useInsertionEffect:Cf,useLayoutEffect:xf,useMemo:Df,useReducer:xu,useRef:Af,useState:function(){return xu(Dn)},useDebugValue:Du,useDeferredValue:function(e,t){var n=qe();return Re===null?Uu(n,e,t):Uf(n,Re.memoizedState,e,t)},useTransition:function(){var e=xu(Dn)[0],t=qe().memoizedState;return[typeof e=="boolean"?e:jr(e),t]},useSyncExternalStore:uf,useId:Lf,useHostTransitionStatus:zu,useFormState:Ef,useActionState:Ef,useOptimistic:function(e,t){var n=qe();return Re!==null?vf(n,Re,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:Ru,useCacheRefresh:Hf,useEffectEvent:Rf};function Lu(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:$({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Hu={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=Mt(),o=na(i);o.payload=t,n!=null&&(o.callback=n),t=aa(e,o,i),t!==null&&(wt(t,e,i),Rr(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=Mt(),o=na(i);o.tag=1,o.payload=t,n!=null&&(o.callback=n),t=aa(e,o,i),t!==null&&(wt(t,e,i),Rr(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Mt(),i=na(n);i.tag=2,t!=null&&(i.callback=t),t=aa(e,i,n),t!==null&&(wt(t,e,n),Rr(t,e,n))}};function $f(e,t,n,i,o,u,f){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,u,f):t.prototype&&t.prototype.isPureReactComponent?!br(n,i)||!br(o,u):!0}function Kf(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&Hu.enqueueReplaceState(t,t.state,null)}function qa(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=$({},n));for(var o in e)n[o]===void 0&&(n[o]=e[o])}return n}function Yf(e){Hs(e)}function Xf(e){console.error(e)}function Jf(e){Hs(e)}function dl(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function Qf(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(o){setTimeout(function(){throw o})}}function qu(e,t,n){return n=na(n),n.tag=3,n.payload={element:null},n.callback=function(){dl(e,t)},n}function Zf(e){return e=na(e),e.tag=3,e}function Ff(e,t,n,i){var o=n.type.getDerivedStateFromError;if(typeof o=="function"){var u=i.value;e.payload=function(){return o(u)},e.callback=function(){Qf(t,n,i)}}var f=n.stateNode;f!==null&&typeof f.componentDidCatch=="function"&&(e.callback=function(){Qf(t,n,i),typeof o!="function"&&(ha===null?ha=new Set([this]):ha.add(this));var y=i.stack;this.componentDidCatch(i.value,{componentStack:y!==null?y:""})})}function yp(e,t,n,i,o){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&ja(t,n,o,!0),n=nt.current,n!==null){switch(n.tag){case 31:case 13:case 19:return ut===null?Dl():n.alternate===null&&He===0&&(He=3),n.flags&=-257,n.flags|=65536,n.lanes=o,i===Fs?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),Ec(e,i,o)),!1;case 22:return n.flags|=65536,i===Fs?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),Ec(e,i,o)),!1}throw Error(l(435,n.tag))}return Ec(e,i,o),Dl(),!1}if(ue)return t=nt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=o,i!==su&&(e=Error(l(422),{cause:i}),Sr(qt(e,n)))):(i!==su&&(t=Error(l(423),{cause:i}),Sr(qt(t,n))),e=e.current.alternate,e.flags|=65536,o&=-o,e.lanes|=o,i=qt(i,n),o=qu(e.stateNode,i,o),mu(e,o),He!==4&&(He=2)),!1;var u=Error(l(520),{cause:i});if(u=qt(u,n),Ir===null?Ir=[u]:Ir.push(u),He!==4&&(He=2),t===null)return!0;i=qt(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=o&-o,n.lanes|=e,e=qu(n.stateNode,i,e),mu(n,e),!1;case 1:if(t=n.type,u=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(ha===null||!ha.has(u))))return n.flags|=65536,o&=-o,n.lanes|=o,o=Zf(o),Ff(o,e,n,i),mu(n,o),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Iu=Error(l(461)),Pe=!1;function Ke(e,t,n,i){t.child=e===null?tf(t,null,n,i):La(t,e.child,n,i)}function Wf(e,t,n,i,o){n=n.render;var u=t.ref;if("ref"in i){var f={};for(var y in i)y!=="ref"&&(f[y]=i[y])}else f=i;return Da(t),i=Tu(e,t,n,f,u,o),y=Eu(),e!==null&&!Pe?(Au(e,t,o),Un(e,t,o)):(ue&&y&&$s(t),t.flags|=1,Ke(e,t,i,o),t.child)}function eg(e,t,n,i,o){if(e===null){var u=n.type;return typeof u=="function"&&!nu(u)&&u.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=u,tg(e,t,u,i,o)):(e=Ps(n.type,null,i,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(u=e.child,!Ju(e,o)){var f=u.memoizedProps;if(n=n.compare,n=n!==null?n:br,n(f,i)&&e.ref===t.ref)return Un(e,t,o)}return t.flags|=1,e=Cn(u,i),e.ref=t.ref,e.return=t,t.child=e}function tg(e,t,n,i,o){if(e!==null){var u=e.memoizedProps;if(br(u,i)&&e.ref===t.ref)if(Pe=!1,t.pendingProps=i=u,Ju(e,o))(e.flags&131072)!==0&&(Pe=!0);else return t.lanes=e.lanes,Un(e,t,o)}return Gu(e,t,n,i,o)}function ng(e,t,n,i){var o=i.children,u=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((t.flags&128)!==0){if(u=u!==null?u.baseLanes|n:n,e!==null){for(i=t.child=e.child,o=0;i!==null;)o=o|i.lanes|i.childLanes,i=i.sibling;i=o&~u}else i=0,t.child=null;return ag(e,t,u,n,i)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Qs(t,u!==null?u.cachePool:null),u!==null?rf(t,u):pu(),sf(t);else return i=t.lanes=536870912,ag(e,t,u!==null?u.baseLanes|n:n,n,i)}else u!==null?(Qs(t,u.cachePool),rf(t,u),sa(),t.memoizedState=null):(e!==null&&Qs(t,null),pu(),sa());return Ke(e,t,o,n),t.child}function Ur(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function ag(e,t,n,i,o){var u=du();return u=u===null?null:{parent:Ie._currentValue,pool:u},t.memoizedState={baseLanes:n,cachePool:u},e!==null&&Qs(t,null),pu(),sf(t),e!==null&&ja(e,t,i,!0),t.childLanes=o,null}function fl(e,t){return t=gl({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function ig(e,t,n){return La(t,e.child,null,n),e=fl(t,t.pendingProps),e.flags|=2,Nt(t),t.memoizedState=null,e}function pp(e,t,n){var i=t.pendingProps,o=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(ue){if(i.mode==="hidden")return e=fl(t,i),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Ur(null,e);if(_u(t),(e=Ne)?(e=kv(e,Pt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Qn!==null?{id:on,overflow:un}:null,retryLane:536870912,hydrationErrors:null},n=qd(e),n.return=t,t.child=n,Je=t,Ne=null)):e=null,e===null)throw Fn(t);return t.lanes=536870912,null}return fl(t,i)}var u=e.memoizedState;if(u!==null){var f=u.dehydrated;if(_u(t),o)if(t.flags&256)t.flags&=-257,t=ig(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(l(558));else if(Pe||ja(e,t,n,!1),o=(n&e.childLanes)!==0,Pe||o){if(ia.current===null){if(i=xe,i!==null&&(f=Ph(i,n),f!==0&&f!==u.retryLane))throw u.retryLane=f,Ca(e,f),wt(i,e,f),Iu;Dl()}t=ig(e,t,n)}else e=u.treeContext,Ne=$t(f.nextSibling),Je=t,ue=!0,Zn=null,Pt=!1,e!==null&&Pd(t,e),t=fl(t,i),t.flags|=134221824;return t}return e=Cn(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Ti(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(l(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Gu(e,t,n,i,o){return Da(t),n=Tu(e,t,n,i,void 0,o),i=Eu(),e!==null&&!Pe?(Au(e,t,o),Un(e,t,o)):(ue&&i&&$s(t),t.flags|=1,Ke(e,t,n,o),t.child)}function rg(e,t,n,i,o,u){return Da(t),t.updateQueue=null,n=of(t,i,n,o),lf(e),i=Eu(),e!==null&&!Pe?(Au(e,t,u),Un(e,t,u)):(ue&&i&&$s(t),t.flags|=1,Ke(e,t,n,u),t.child)}function sg(e,t,n,i,o){if(Da(t),t.stateNode===null){var u=fi,f=n.contextType;typeof f=="object"&&f!==null&&(u=tt(f)),u=new n(i,u),t.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=Hu,t.stateNode=u,u._reactInternals=t,u=t.stateNode,u.props=i,u.state=t.memoizedState,u.refs={},gu(t),f=n.contextType,u.context=typeof f=="object"&&f!==null?tt(f):fi,u.state=t.memoizedState,f=n.getDerivedStateFromProps,typeof f=="function"&&(Lu(t,n,f,i),u.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(f=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),f!==u.state&&Hu.enqueueReplaceState(u,u.state,null),xr(t,i,u,o),Cr(),u.state=t.memoizedState),typeof u.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){u=t.stateNode;var y=t.memoizedProps,_=qa(n,y);u.props=_;var R=u.context,N=n.contextType;f=fi,typeof N=="object"&&N!==null&&(f=tt(N));var z=n.getDerivedStateFromProps;N=typeof z=="function"||typeof u.getSnapshotBeforeUpdate=="function",y=t.pendingProps!==y,N||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(y||R!==f)&&Kf(t,u,i,f),ta=!1;var A=t.memoizedState;u.state=A,xr(t,i,u,o),Cr(),R=t.memoizedState,y||A!==R||ta?(typeof z=="function"&&(Lu(t,n,z,i),R=t.memoizedState),(_=ta||$f(t,n,_,i,A,R,f))?(N||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(t.flags|=4194308)):(typeof u.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=R),u.props=i,u.state=R,u.context=f,i=_):(typeof u.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{u=t.stateNode,vu(e,t),f=t.memoizedProps,N=qa(n,f),u.props=N,z=t.pendingProps,A=u.context,R=n.contextType,_=fi,typeof R=="object"&&R!==null&&(_=tt(R)),y=n.getDerivedStateFromProps,(R=typeof y=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(f!==z||A!==_)&&Kf(t,u,i,_),ta=!1,A=t.memoizedState,u.state=A,xr(t,i,u,o),Cr();var k=t.memoizedState;f!==z||A!==k||ta||e!==null&&e.dependencies!==null&&Xs(e.dependencies)?(typeof y=="function"&&(Lu(t,n,y,i),k=t.memoizedState),(N=ta||$f(t,n,N,i,A,k,_)||e!==null&&e.dependencies!==null&&Xs(e.dependencies))?(R||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(i,k,_),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(i,k,_)),typeof u.componentDidUpdate=="function"&&(t.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof u.componentDidUpdate!="function"||f===e.memoizedProps&&A===e.memoizedState||(t.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||f===e.memoizedProps&&A===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=k),u.props=i,u.state=k,u.context=_,i=N):(typeof u.componentDidUpdate!="function"||f===e.memoizedProps&&A===e.memoizedState||(t.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||f===e.memoizedProps&&A===e.memoizedState||(t.flags|=1024),i=!1)}return u=i,Ti(e,t),i=(t.flags&128)!==0,u||i?(u=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:u.render(),t.flags|=1,e!==null&&i?(t.child=La(t,e.child,null,o),t.child=La(t,null,n,o)):Ke(e,t,n,o),t.memoizedState=u.state,e=t.child):e=Un(e,t,o),e}function lg(e,t,n,i){return ka(),t.flags|=256,Ke(e,t,n,i),t.child}var Pu={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Vu(e){return{baseLanes:e,cachePool:Jd()}}function $u(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=Ut),e}function og(e,t,n){var i=t.pendingProps,o=!1,u=(t.flags&128)!==0,f;if((f=u)||(f=e!==null&&e.memoizedState===null?!1:(at.current&2)!==0),f&&(o=!0,t.flags&=-129),f=(t.flags&32)!==0,t.flags&=-33,e===null){if(ue){if(o?ra(t):sa(),(e=Ne)?(e=kv(e,Pt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Qn!==null?{id:on,overflow:un}:null,retryLane:536870912,hydrationErrors:null},n=qd(e),n.return=t,t.child=n,Je=t,Ne=null)):e=null,e===null)throw Fn(t);return Vc(e)?t.lanes=32:t.lanes=536870912,null}return u=i.children,i=i.fallback,o?(sa(),o=t.mode,u=gl({mode:"hidden",children:u},o),i=xa(i,o,n,null),u.return=t,i.return=t,u.sibling=i,t.child=u,i=t.child,i.memoizedState=Vu(n),i.childLanes=$u(e,f,n),t.memoizedState=Pu,Ur(null,i)):(ra(t),Ku(t,u))}var y=e.memoizedState;if(y!==null){var _=y.dehydrated;if(_!==null)return bp(e,t,u,f,i,_,y,n)}return o?(sa(),o=i.fallback,u=t.mode,y=e.child,_=y.sibling,i=Cn(y,{mode:"hidden",children:i.children}),i.subtreeFlags=y.subtreeFlags&1206910976,_!==null?o=Cn(_,o):(o=xa(o,u,n,null),o.flags|=2),o.return=t,i.return=t,i.sibling=o,t.child=i,Ur(null,i),i=t.child,o=e.child.memoizedState,o===null?o=Vu(n):(u=o.cachePool,u!==null?(y=Ie._currentValue,u=u.parent!==y?{parent:y,pool:y}:u):u=Jd(),o={baseLanes:o.baseLanes|n,cachePool:u}),i.memoizedState=o,i.childLanes=$u(e,f,n),t.memoizedState=Pu,Ur(e.child,i)):(ra(t),n=e.child,e=n.sibling,n=Cn(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(f=t.deletions,f===null?(t.deletions=[e],t.flags|=16):f.push(e)),t.child=n,t.memoizedState=null,n)}function Ku(e,t){return t=gl({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function gl(e,t){return e=yt(22,e,null,t),e.lanes=0,e}function vl(e,t,n){return La(t,e.child,null,n),e=Ku(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function bp(e,t,n,i,o,u,f,y){if(n)return t.flags&256?(ra(t),t.flags&=-257,vl(e,t,y)):t.memoizedState!==null?(sa(),t.child=e.child,t.flags|=128,null):(sa(),u=o.fallback,f=t.mode,o=gl({mode:"visible",children:o.children},f),u=xa(u,f,y,null),u.flags|=2,o.return=t,u.return=t,o.sibling=u,t.child=o,La(t,e.child,null,y),o=t.child,o.memoizedState=Vu(y),o.childLanes=$u(e,i,y),t.memoizedState=Pu,Ur(null,o));if(ra(t),Vc(u)){if(i=u.nextSibling&&u.nextSibling.dataset,i)var _=i.dgst;return i=_,i!==""&&(o=Error(l(419)),o.stack="",o.digest=i,Sr({value:o,source:null,stack:null})),vl(e,t,y)}if(Pe||ja(e,t,y,!1),i=(y&e.childLanes)!==0,Pe||i){if(ia.current!==null)return vl(e,t,y);if(i=xe,i!==null&&(o=Ph(i,y),o!==0&&o!==f.retryLane))throw f.retryLane=o,Ca(e,o),wt(i,e,o),Iu;return Pc(u)||Dl(),vl(e,t,y)}return Pc(u)?(t.flags|=192,t.child=e.child,null):(e=f.treeContext,Ne=$t(u.nextSibling),Je=t,ue=!0,Zn=null,Pt=!1,e!==null&&Pd(t,e),t=Ku(t,o.children),t.flags|=134221824,t)}function ug(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),Ys(e.return,t,n)}function cg(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&nl(n)===null&&(t=e),e=e.sibling}return t}function ml(e,t,n,i,o,u){var f=e.memoizedState;f===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:o,treeForkCount:u}:(f.isBackwards=t,f.rendering=null,f.renderingStartTime=0,f.last=i,f.tail=n,f.tailMode=o,f.treeForkCount=u)}function Yu(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function Xu(e,t,n){var i=t.pendingProps,o=i.revealOrder,u=i.tail;i=i.children;var f=at.current;if(t.flags&128)return kr(t,f),null;var y=(f&2)!==0;if(y?(f=f&1|2,t.flags|=128):f&=1,kr(t,f),o==="backwards"&&e!==null?(Yu(e),Ke(e,t,i,n),Yu(e)):Ke(e,t,i,n),i=ue?wr:0,!y&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ug(e,n,t);else if(e.tag===19)ug(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(o){case"backwards":n=cg(t.child),n===null?(o=t.child,t.child=null):(o=n.sibling,n.sibling=null,Yu(t)),ml(t,!0,o,null,u,i);break;case"unstable_legacy-backwards":for(n=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&nl(e)===null){t.child=o;break}e=o.sibling,o.sibling=n,n=o,o=e}ml(t,!0,n,null,u,i);break;case"together":ml(t,!1,null,null,void 0,i);break;case"independent":t.memoizedState=null;break;default:n=cg(t.child),n===null?(o=t.child,t.child=null):(o=n.sibling,n.sibling=null),ml(t,!1,o,n,u,i)}return t.child}function hg(e,t,n){var i=t.pendingProps;return Wn(t,t.type,i.value),Ke(e,t,i.children,n),t.child}function Un(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),ca|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(ja(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(l(153));if(t.child!==null){for(e=t.child,n=Cn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Cn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Ju(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Xs(e)))}function _p(e,t,n){switch(t.tag){case 3:ws(t,t.stateNode.containerInfo),Wn(t,Ie,e.memoizedState.cache),ka();break;case 27:case 5:So(t);break;case 4:ws(t,t.stateNode.containerInfo);break;case 10:Wn(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,_u(t),null;break;case 13:var i=t.memoizedState;if(i!==null){if(i.dehydrated!==null)return ra(t),t.flags|=128,null;i=ja(e,t,n,!1);var o=t.child.childLanes;return i||(n&o)!==0?og(e,t,n):(ra(t),e=Un(e,t,n),e!==null?e.sibling:null)}ra(t);break;case 19:if(t.flags&128)return Xu(e,t,n);if(o=(e.flags&128)!==0,i=(n&t.childLanes)!==0,i||(ja(e,t,n,!1),i=(n&t.childLanes)!==0),o){if(i)return Xu(e,t,n);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),kr(t,at.current),i)break;return null;case 22:return t.lanes=0,ng(e,t,n,t.pendingProps);case 24:Wn(t,Ie,e.memoizedState.cache)}return Un(e,t,n)}function dg(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)Pe=!0;else{if(!Ju(e,n)&&(t.flags&128)===0)return Pe=!1,_p(e,t,n);Pe=(e.flags&131072)!==0}else Pe=!1,ue&&(t.flags&1048576)!==0&&Gd(t,wr,t.index);switch(t.lanes=0,t.tag){case 16:e:{var i=t.pendingProps;if(e=za(t.elementType),t.type=e,typeof e=="function")nu(e)?(i=qa(e,i),t.tag=1,t=sg(null,t,e,i,n)):(t.tag=0,t=Gu(null,t,e,i,n));else{if(e!=null){var o=e.$$typeof;if(o===P){t.tag=11,t=Wf(null,t,e,i,n);break e}else if(o===Ce){t.tag=14,t=eg(null,t,e,i,n);break e}else if(o===Ye){t.tag=10,t.type=e,t=hg(null,t,n);break e}}throw t=ye(e)||e,Error(l(306,t,""))}}return t;case 0:return Gu(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,o=qa(i,t.pendingProps),sg(e,t,i,o,n);case 3:e:{if(ws(t,t.stateNode.containerInfo),e===null)throw Error(l(387));i=t.pendingProps;var u=t.memoizedState;o=u.element,vu(e,t),xr(t,i,null,n);var f=t.memoizedState;if(i=f.cache,Wn(t,Ie,i),i!==u.cache&&uu(t,[Ie],n,!0),Cr(),i=f.element,u.isDehydrated)if(u={element:i,isDehydrated:!1,cache:f.cache},t.updateQueue.baseState=u,t.memoizedState=u,t.flags&256){t=lg(e,t,i,n);break e}else if(i!==o){o=qt(Error(l(424)),t),Sr(o),t=lg(e,t,i,n);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ne=$t(e.firstChild),Je=t,ue=!0,Zn=null,Pt=!0,n=tf(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(ka(),i===o){t=Un(e,t,n);break e}Ke(e,t,i,n)}t=t.child}return t;case 26:return Ti(e,t),e===null?(n=Bv(t.type,null,t.pendingProps,null))?t.memoizedState=n:ue||(t.stateNode=mv(t.type,t.pendingProps,$n.current,t)):t.memoizedState=Bv(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return So(t),e===null&&ue&&(i=t.stateNode=Dv(t.type,t.pendingProps,$n.current),Je=t,Pt=!0,o=Ne,ga(t.type)?($c=o,Ne=$t(i.firstChild)):Ne=o),Ke(e,t,t.pendingProps.children,n),Ti(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ue&&((o=i=Ne)&&(i=gb(i,t.type,t.pendingProps,Pt),i!==null?(t.stateNode=i,Je=t,Ne=$t(i.firstChild),Pt=!1,o=!0):o=!1),o||Fn(t)),So(t),o=t.type,u=t.pendingProps,f=e!==null?e.memoizedProps:null,i=u.children,zc(o,u)?i=null:f!==null&&zc(o,f)&&(t.flags|=32),t.memoizedState!==null&&(o=Tu(e,t,up,null,null,n),Ii._currentValue=o),Ti(e,t),Ke(e,t,i,n),t.child;case 6:return e===null&&ue&&((e=n=Ne)&&(n=vb(n,t.pendingProps,Pt),n!==null?(t.stateNode=n,Je=t,Ne=null,e=!0):e=!1),e||Fn(t)),null;case 13:return og(e,t,n);case 4:return ws(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=La(t,null,i,n):Ke(e,t,i,n),t.child;case 11:return Wf(e,t,t.type,t.pendingProps,n);case 7:return i=t.pendingProps,Ti(e,t),Ke(e,t,i,n),t.child;case 8:return Ke(e,t,t.pendingProps.children,n),t.child;case 12:return Ke(e,t,t.pendingProps.children,n),t.child;case 10:return hg(e,t,n);case 9:return o=t.type._context,i=t.pendingProps.children,Da(t),o=tt(o),i=i(o),t.flags|=1,Ke(e,t,i,n),t.child;case 14:return eg(e,t,t.type,t.pendingProps,n);case 15:return tg(e,t,t.type,t.pendingProps,n);case 19:return Xu(e,t,n);case 31:return pp(e,t,n);case 22:return ng(e,t,n,t.pendingProps);case 24:return Da(t),i=tt(Ie),e===null?(o=du(),o===null&&(o=xe,u=cu(),o.pooledCache=u,u.refCount++,u!==null&&(o.pooledCacheLanes|=n),o=u),t.memoizedState={parent:i,cache:o},gu(t),Wn(t,Ie,o)):((e.lanes&n)!==0&&(vu(e,t),xr(t,null,null,n),Cr()),o=e.memoizedState,u=t.memoizedState,o.parent!==i?(o={parent:i,cache:i},t.memoizedState=o,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=o),Wn(t,Ie,i)):(i=u.cache,Wn(t,Ie,i),i!==o.cache&&uu(t,[Ie],n,!0))),Ke(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),i=t.pendingProps,i.name!=null&&i.name!=="auto"?t.flags|=e===null?18882560:18874368:ue&&$s(t),e!==null&&e.memoizedProps.name!==i.name?t.flags|=4194816:Ti(e,t),Ke(e,t,i.children,n),t.child;case 29:throw t.pendingProps}throw Error(l(156,t.tag))}function Mn(e){e.flags|=4}function Qu(e,t,n,i,o){var u;if((u=(e.mode&32)!==0)&&(u=n===null?Iv(t,i):Iv(t,i)&&(i.src!==n.src||i.srcSet!==n.srcSet)),u){if(e.flags|=16777216,(o&335544128)===o)if(e.stateNode.complete)e.flags|=8192;else if(Yg())e.flags|=8192;else throw Ba=Fs,fu}else e.flags&=-16777217}function fg(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Gv(t))if(Yg())e.flags|=8192;else throw Ba=Fs,fu}function yl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?qh():536870912,e.lanes|=t,Ci|=t)}function Mr(e,t){if(!ue)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function je(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var o=e.child;o!==null;)n|=o.lanes|o.childLanes,i|=o.subtreeFlags&1206910976,i|=o.flags&1206910976,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)n|=o.lanes|o.childLanes,i|=o.subtreeFlags,i|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function wp(e,t,n){var i=t.pendingProps;switch(ru(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return je(t),null;case 1:return je(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),Nn(Ie),ei(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(mi(t)?Mn(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,lu())),je(t),null;case 26:var o=t.type,u=t.memoizedState;return e===null?(Mn(t),u!==null?(je(t),fg(t,u)):(je(t),Qu(t,o,null,i,n))):u?u!==e.memoizedState?(Mn(t),je(t),fg(t,u)):(je(t),t.flags&=-16777217):(e=e.memoizedProps,e!==i&&Mn(t),je(t),Qu(t,o,e,i,n)),null;case 27:if(Ss(t),n=$n.current,o=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Mn(t);else{if(!i){if(t.stateNode===null)throw Error(l(166));return je(t),t.subtreeFlags&=-33554433,null}e=sn.current,mi(t)?Vd(t):(e=Dv(o,i,n),t.stateNode=e,Mn(t))}return je(t),t.subtreeFlags&=-33554433,null;case 5:if(Ss(t),o=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Mn(t);else{if(!i){if(t.stateNode===null)throw Error(l(166));return je(t),t.subtreeFlags&=-33554433,null}if(u=sn.current,mi(t))Vd(t);else{var f=Kr($n.current);switch(u){case 1:u=f.createElementNS("http://www.w3.org/2000/svg",o);break;case 2:u=f.createElementNS("http://www.w3.org/1998/Math/MathML",o);break;default:switch(o){case"svg":u=f.createElementNS("http://www.w3.org/2000/svg",o);break;case"math":u=f.createElementNS("http://www.w3.org/1998/Math/MathML",o);break;case"script":u=f.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof i.is=="string"?f.createElement("select",{is:i.is}):f.createElement("select"),i.multiple?u.multiple=!0:i.size&&(u.size=i.size);break;default:u=typeof i.is=="string"?f.createElement(o,{is:i.is}):f.createElement(o)}}u[et]=t,u[mt]=i;e:for(f=t.child;f!==null;){if(f.tag===5||f.tag===6)u.appendChild(f.stateNode);else if(f.tag!==4&&f.tag!==27&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===t)break e;for(;f.sibling===null;){if(f.return===null||f.return===t)break e;f=f.return}f.sibling.return=f.return,f=f.sibling}t.stateNode=u;e:switch(rt(u,o,i),o){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}i&&Mn(t)}}return je(t),t.subtreeFlags&=-33554433,Qu(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&Mn(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(l(166));if(e=$n.current,mi(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,o=Je,o!==null)switch(o.tag){case 27:case 5:i=o.memoizedProps}e[et]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||dv(e.nodeValue,n)),e||Fn(t,!0)}else e=Kr(e).createTextNode(i),e[et]=t,t.stateNode=e}return je(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(i=mi(t),n!==null){if(e===null){if(!i)throw Error(l(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(l(557));e[et]=t}else ka(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;je(t),e=!1}else n=lu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Nt(t),t):(Nt(t),null);if((t.flags&128)!==0)throw Error(l(558))}return je(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(o=mi(t),i!==null&&i.dehydrated!==null){if(e===null){if(!o)throw Error(l(318));if(o=t.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(l(317));o[et]=t}else ka(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;je(t),o=!1}else o=lu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=o),o=!0;if(!o)return t.flags&256?(Nt(t),t):(Nt(t),null)}return Nt(t),(t.flags&128)!==0?(t.lanes=n,t):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=t.child,o=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(o=i.alternate.memoizedState.cachePool.pool),u=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(u=i.memoizedState.cachePool.pool),u!==o&&(i.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),yl(t,t.updateQueue),je(t),null);case 4:return ei(),e===null&&Nc(t.stateNode.containerInfo),t.flags|=67108864,je(t),null;case 10:return Nn(t.type),je(t),null;case 19:if(wu(t),i=t.memoizedState,i===null)return je(t),null;if(o=(t.flags&128)!==0,u=i.rendering,u===null)if(o)Mr(i,!1);else{if(He!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(u=nl(e),u!==null){for(t.flags|=128,Mr(i,!1),e=u.updateQueue,t.updateQueue=e,yl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Hd(n,e),n=n.sibling;return kr(t,at.current&1|2),ue&&xn(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&Ot()>xl&&(t.flags|=128,o=!0,Mr(i,!1),t.lanes=4194304)}else{if(!o)if(e=nl(u),e!==null){if(t.flags|=128,o=!0,e=e.updateQueue,t.updateQueue=e,yl(t,e),Mr(i,!0),i.tail===null&&i.tailMode!=="collapsed"&&i.tailMode!=="visible"&&!u.alternate&&!ue)return je(t),null}else 2*Ot()-i.renderingStartTime>xl&&n!==536870912&&(t.flags|=128,o=!0,Mr(i,!1),t.lanes=4194304);i.isBackwards?(u.sibling=t.child,t.child=u):(e=i.last,e!==null?e.sibling=u:t.child=u,i.last=u)}if(i.tail!==null){e=i.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return i.rendering=e,i.tail=e.sibling,i.renderingStartTime=Ot(),e.sibling=null,u=at.current,u=o?u&1|2:u&1,i.tailMode==="visible"||i.tailMode==="collapsed"||!n||ue?kr(t,u):(n=u,ke(nt,t),ke(at,n),ut===null&&(ut=t)),ue&&xn(t,i.treeForkCount),e}return je(t),null;case 22:case 23:return Nt(t),bu(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(n&536870912)!==0&&(t.flags&128)===0&&(je(t),t.subtreeFlags&6&&(t.flags|=8192)):je(t),n=t.updateQueue,n!==null&&yl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&We(Ma),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Nn(Ie),je(t),null;case 25:return null;case 30:return t.flags|=33554432,je(t),null}throw Error(l(156,t.tag))}function Sp(e,t){switch(ru(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Nn(Ie),ei(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Ss(t),null;case 31:if(t.memoizedState!==null){if(Nt(t),t.alternate===null)throw Error(l(340));ka()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Nt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(l(340));ka()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return wu(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return ei(),null;case 10:return Nn(t.type),null;case 22:case 23:return Nt(t),bu(),e!==null&&We(Ma),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Nn(Ie),null;case 25:return null;default:return null}}function gg(e,t){switch(ru(t),t.tag){case 3:Nn(Ie),ei();break;case 26:case 27:case 5:Ss(t);break;case 4:ei();break;case 31:t.memoizedState!==null&&Nt(t);break;case 13:Nt(t);break;case 19:wu(t);break;case 10:Nn(t.type);break;case 22:case 23:Nt(t),bu(),e!==null&&We(Ma);break;case 24:Nn(Ie)}}function zr(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var o=i.next;n=o;do{if((n.tag&e)===e){i=void 0;var u=n.create,f=n.inst;i=u(),f.destroy=i}n=n.next}while(n!==o)}}catch(y){Ae(t,t.return,y)}}function la(e,t,n){try{var i=t.updateQueue,o=i!==null?i.lastEffect:null;if(o!==null){var u=o.next;i=u;do{if((i.tag&e)===e){var f=i.inst,y=f.destroy;if(y!==void 0){f.destroy=void 0,o=t;var _=n,R=y;try{R()}catch(N){Ae(o,_,N)}}}i=i.next}while(i!==u)}}catch(N){Ae(t,t.return,N)}}function vg(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{af(t,n)}catch(i){Ae(e,e.return,i)}}}function mg(e,t,n){n.props=qa(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){Ae(e,t,i)}}function cn(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:var o=e.stateNode,u=On(e.memoizedProps,o);(o.ref===null||o.ref.name!==u)&&(o.ref=Tv(u)),i=o.ref;break;case 7:if(e.stateNode===null){var f=new zt(e);b(e.child,!1,db,f,void 0,void 0),e.stateNode=f}i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(y){Ae(e,t,y)}}function it(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(o){Ae(e,t,o)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(o){Ae(e,t,o)}else n.current=null}function pl(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)xv(e.stateNode,t[n])}function yg(e){for(var t=e.return;t!==null&&(Fu(t)&&xv(e.stateNode,t.stateNode),!Zu(t));)t=t.return}function Br(e){for(var t=e.return;t!==null&&(Fu(t)&&fb(e.stateNode,t.stateNode),!Zu(t));)t=t.return}function Zu(e){return e.tag===5||e.tag===3||e.tag===27}function Fu(e){return e&&e.tag===7&&e.stateNode!==null}function Wu(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break e;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(o){Ae(e,e.return,o)}}function ec(e,t,n){try{var i=e.stateNode;Xp(i,e.type,n,t),i[mt]=t}catch(o){Ae(e,e.return,o)}}function pg(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&ga(e.type)||e.tag===4}function tc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||pg(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&ga(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function nc(e,t,n,i){var o=e.tag;if(o===5||o===6)o=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(o,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(o),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=ln)),pl(e,i),pe=!0;else if(o!==4&&(o===27&&(pl(e,i),i=null,ga(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(nc(e,t,n,i),e=e.sibling;e!==null;)nc(e,t,n,i),e=e.sibling}function bl(e,t,n,i){var o=e.tag;if(o===5||o===6)o=e.stateNode,t?n.insertBefore(o,t):n.appendChild(o),pl(e,i),pe=!0;else if(o!==4&&(o===27&&(pl(e,i),i=null,ga(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(bl(e,t,n,i),e=e.sibling;e!==null;)bl(e,t,n,i),e=e.sibling}function bg(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,o=t.attributes;o.length;)t.removeAttributeNode(o[0]);rt(t,i,n),t[et]=e,t[mt]=n}catch(u){Ae(e,e.return,u)}}var _l=!1,jt=null;function _g(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(_l=!0)}var hn=null;function wg(){var e=hn;return hn=null,e}var pt=0;function Ei(e,t,n,i,o){return pt=0,Sg(e.child,t,n,i,o)}function Sg(e,t,n,i,o){for(var u=!1;e!==null;){if(e.tag===5){var f=e.stateNode;if(i!==null){var y=Hc(f);i.push(y),y.view&&(u=!0)}else u||Hc(f).view&&(u=!0);_l=!0,wv(f,pt===0?t:t+"_"+pt,n),pt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&o||Sg(e.child,t,n,i,o)&&(u=!0));e=e.sibling}return u}function dn(e,t){for(;e!==null;)e.tag===5?Sv(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||dn(e.child,t)),e=e.sibling}function wl(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(wl(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(l(544));var n=t.name;t=Rn(t.default,t.share),t!=="none"&&(Ei(e,n,t,null,!1)||dn(e.child,!1))}e=e.sibling}}function ac(e,t){if(e.tag===30){var n=e.stateNode,i=e.memoizedProps,o=On(i,n),u=Rn(i.default,n.paired?i.share:i.enter);u!=="none"?Ei(e,o,u,null,!1)?(wl(e),n.paired||t||ji(e,i.onEnter)):dn(e.child,!1):wl(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)ac(e,t),e=e.sibling;else wl(e)}function ic(e){if(jt!==null&&jt.size!==0){var t=jt;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,i=n.name;if(i!=null&&i!=="auto"){var o=t.get(i);if(o!==void 0){var u=Rn(n.default,n.share);if(u!=="none"&&(Ei(e,i,u,null,!1)?(u=e.stateNode,o.paired=u,u.paired=o,ji(e,n.onShare)):dn(e.child,!1)),t.delete(i),t.size===0)break}}}ic(e)}e=e.sibling}}}function rc(e){if(e.tag===30){var t=e.memoizedProps,n=On(t,e.stateNode),i=jt!==null?jt.get(n):void 0,o=Rn(t.default,i!==void 0?t.share:t.exit);o!=="none"&&(Ei(e,n,o,null,!1)?i!==void 0?(o=e.stateNode,i.paired=o,o.paired=i,jt.delete(n),ji(e,t.onShare)):ji(e,t.onExit):dn(e.child,!1)),jt!==null&&ic(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)rc(e),e=e.sibling;else jt!==null&&ic(e)}function Tg(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=On(t,e.stateNode);t=Rn(t.default,t.update),e.flags&=-5,t!=="none"&&Ei(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Tg(e);e=e.sibling}}function sc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,dn(e.child,!1))}sc(e)}e=e.sibling}}function Sl(e){if(e.tag===30)e.stateNode.paired=null,dn(e.child,!1),sc(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Sl(e),e=e.sibling;else sc(e)}function Eg(e){for(e=e.child;e!==null;)e.tag===30?dn(e.child,!1):(e.subtreeFlags&33554432)!==0&&Eg(e),e=e.sibling}function lc(e,t,n,i,o,u,f){for(var y=!1;t!==null;){if(t.tag===5){var _=t.stateNode;if(u!==null&&pt<u.length){var R=u[pt],N=Hc(_);(R.view||N.view)&&(y=!0);var z;if(z=(e.flags&4)===0)if(N.clip)z=!0;else{z=R.rect;var A=N.rect;z=z.y!==A.y||z.x!==A.x||z.height!==A.height||z.width!==A.width}z&&(e.flags|=4),N.abs?N=!R.abs:(R=R.rect,N=N.rect,N=R.height!==N.height||R.width!==N.width),N&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&wv(_,pt===0?n:n+"_"+pt,o),y&&(e.flags&4)!==0||(hn===null&&(hn=[]),hn.push(_,pt===0?i:i+"_"+pt,t.memoizedProps)),pt++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&f?e.flags|=t.flags&32:lc(e,t.child,n,i,o,u,f)&&(y=!0));t=t.sibling}return y}function Ag(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,i=e.stateNode,o=On(n,i),u=Rn(n.default,n.update),f;f=e.memoizedState,e.memoizedState=null,i=e;var y=e.child;pt=0,o=lc(i,y,o,o,u,f,!1),(e.flags&4)!==0&&o&&ji(e,n.onUpdate)}else(e.subtreeFlags&33554432)!==0&&Ag(e);e=e.sibling}}var Qe=!1,Se=!1,fn=!1,oc=!1,Og=typeof WeakSet=="function"?WeakSet:Set,Ze=null,gn=!1,Lr=!1,Tl=!1,uc=!1;function Tp(e,t,n){if(e=e.containerInfo,Uc=Gi,e=xd(e),Jo(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else e:{i=(i=e.ownerDocument)&&i.defaultView||window;var o=i.getSelection&&i.getSelection();if(o&&o.rangeCount!==0){i=o.anchorNode;var u=o.anchorOffset,f=o.focusNode;o=o.focusOffset;try{i.nodeType,f.nodeType}catch{i=null;break e}var y=0,_=-1,R=-1,N=0,z=0,A=e,k=null;t:for(;;){for(var G;A!==i||u!==0&&A.nodeType!==3||(_=y+u),A!==f||o!==0&&A.nodeType!==3||(R=y+o),A.nodeType===3&&(y+=A.nodeValue.length),(G=A.firstChild)!==null;)k=A,A=G;for(;;){if(A===e)break t;if(k===i&&++N===u&&(_=y),k===f&&++z===o&&(R=y),(G=A.nextSibling)!==null)break;A=k,k=A.parentNode}A=G}i=_===-1||R===-1?null:{start:_,end:R}}else i=null}i=i||{start:0,end:0}}else i=null;for(Mc={focusedElem:e,selectionRange:i},Gi=!1,n=(n&335544064)===n,Ze=t,t=n?9270:1024;Ze!==null;){if(e=Ze,n&&(i=e.deletions,i!==null))for(u=0;u<i.length;u++)n&&rc(i[u]);if(e.alternate===null&&(e.flags&2)!==0)n&&_g(e),El(n);else{if(e.tag===22){if(i=e.alternate,e.memoizedState!==null){i!==null&&i.memoizedState===null&&n&&rc(i),El(n);continue}else if(i!==null&&i.memoizedState!==null){n&&_g(e),El(n);continue}}i=e.child,(e.subtreeFlags&t)!==0&&i!==null?(i.return=e,Ze=i):(n&&Tg(e),El(n))}}jt=null}function El(e){for(;Ze!==null;){var t=Ze,n=e,i=t.alternate,o=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((o&1024)!==0&&i!==null){n=void 0,o=i.memoizedProps,i=i.memoizedState;var u=t.stateNode;try{var f=qa(t.type,o);n=u.getSnapshotBeforeUpdate(f,i),u.__reactInternalSnapshotBeforeUpdate=n}catch(y){Ae(t,t.return,y)}}break;case 3:if((o&1024)!==0){if(i=t.stateNode.containerInfo,n=i.nodeType,n===9)Gc(i);else if(n===1)switch(i.nodeName){case"HEAD":case"HTML":case"BODY":Gc(i);break;default:i.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&i!==null&&(n=On(i.memoizedProps,i.stateNode),o=t.memoizedProps,o=Rn(o.default,o.update),o!=="none"&&Ei(i,n,o,i.memoizedState=[],!0));break;default:if((o&1024)!==0)throw Error(l(163))}if(i=t.sibling,i!==null){i.return=t.return,Ze=i;break}Ze=t.return}}function Rg(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:vn(e,n),i&4&&zr(5,n);break;case 1:if(vn(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(f){Ae(n,n.return,f)}else{var o=qa(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(o,t,e.__reactInternalSnapshotBeforeUpdate)}catch(f){Ae(n,n.return,f)}}i&64&&vg(n),i&512&&cn(n,n.return);break;case 3:if(vn(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{af(e,t)}catch(f){Ae(n,n.return,f)}}break;case 27:t===null&&i&4&&bg(n);case 26:case 5:vn(e,n),t===null&&i&4&&Wu(n),i&512&&cn(n,n.return);break;case 12:vn(e,n);break;case 31:vn(e,n),i&4&&Ng(e,n);break;case 13:vn(e,n),i&4&&jg(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Mp.bind(null,n),mb(e,n))));break;case 22:if(i=n.memoizedState!==null||Qe,!i){var u=t!==null&&t.memoizedState!==null||Se;t=Qe,o=Se,Qe=i,(Se=u)&&!o?(i=2,(n.subtreeFlags&8772)!==0&&(i|=1),Ft(e,n,i)):vn(e,n),Qe=t,Se=o}break;case 30:vn(e,n),i&512&&cn(n,n.return);break;case 7:i&512&&cn(n,n.return);default:vn(e,n)}}function cc(e,t){for(e=e.child;e!==null;)Cg(e,t),e=e.sibling}function Cg(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var i=n.style;typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"}else{var o=e.stateNode,u=e.memoizedProps.style,f=u!=null&&u.hasOwnProperty("display")?u.display:null;o.style.display=f==null||typeof f=="boolean"?"":(""+f).trim()}}catch(_){Ae(e,e.return,_)}hc(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,pe=!0}catch(_){Ae(e,e.return,_)}break;case 18:try{var y=e.stateNode;t?_v(y,!0):_v(e.stateNode,!1)}catch(_){Ae(e,e.return,_)}break;case 22:case 23:e.memoizedState===null&&cc(e,t);break;default:cc(e,t)}}function hc(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,i=t;switch(n.tag){case 4:Cg(n,i);break e;case 22:n.memoizedState===null&&hc(n,i);break e;default:hc(n,i)}}e=e.sibling}}function xg(e){var t=e.alternate;t!==null&&(e.alternate=null,xg(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&xs(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var ze=null,bt=!1;function Qt(e,t,n){for(n=n.child;n!==null;)kg(e,t,n),n=n.sibling}function kg(e,t,n){if(Rt&&typeof Rt.onCommitFiberUnmount=="function")try{Rt.onCommitFiberUnmount(lr,n)}catch{}switch(n.tag){case 26:Se||it(n,t),Qt(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!Se&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Se||it(n,t),Br(n);var i=ze,o=bt;ga(n.type)&&(ze=n.stateNode,bt=!1),Qt(e,t,n),Uv(n.stateNode,n.type,n.memoizedProps),ze=i,bt=o;break;case 5:Se||it(n,t),Br(n);case 6:if(n.tag===6&&Br(n),i=ze,o=bt,ze=null,Qt(e,t,n),ze=i,bt=o,ze!==null)if(bt)try{(ze.nodeType===9?ze.body:ze.nodeName==="HTML"?ze.ownerDocument.body:ze).removeChild(n.stateNode),pe=!0}catch(u){Ae(n,t,u)}else try{ze.removeChild(n.stateNode),pe=!0}catch(u){Ae(n,t,u)}break;case 18:ze!==null&&(bt?(e=ze,bv(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Pi(e)):bv(ze,n.stateNode));break;case 4:i=ze,o=bt,ze=n.stateNode.containerInfo,bt=!0,Qt(e,t,n),ze=i,bt=o;break;case 0:case 11:case 14:case 15:la(2,n,t),Se||la(4,n,t),Qt(e,t,n);break;case 1:Se||(it(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&mg(n,t,i)),Qt(e,t,n);break;case 21:Qt(e,t,n);break;case 22:Se=(i=Se)||n.memoizedState!==null,Qt(e,t,n),Se=i;break;case 30:it(n,t),Qt(e,t,n);break;case 7:Se||it(n,t),Qt(e,t,n);break;default:Qt(e,t,n)}}function Ng(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Pi(e)}catch(n){Ae(t,t.return,n)}}}function jg(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Pi(e)}catch(n){Ae(t,t.return,n)}}function Ep(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Og),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Og),t;default:throw Error(l(435,e.tag))}}function Al(e,t){var n=Ep(e);t.forEach(function(i){if(!n.has(i)){n.add(i);var o=zp.bind(null,e,i);i.then(o,o)}})}function ft(e,t,n){var i=t.deletions;if(i!==null)for(var o=0;o<i.length;o++){var u=i[o],f=e,y=t,_=y;e:for(;_!==null;){switch(_.tag){case 27:if(ga(_.type)){ze=_.stateNode,bt=!1;break e}break;case 5:ze=_.stateNode,bt=!1;break e;case 3:case 4:ze=_.stateNode.containerInfo,bt=!0;break e}_=_.return}if(ze===null)throw Error(l(160));kg(f,y,u),ze=null,bt=!1,f=u.alternate,f!==null&&(f.return=null),u.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Dg(t,e,n),t=t.sibling}var Zt=null;function Dg(e,t,n){var i=e.alternate,o=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(o&4&&(i=e.updateQueue,i=i!==null?i.events:null,i!==null))for(var u=0;u<i.length;u++){var f=i[u];f.ref.impl=f.nextImpl}ft(t,e,n),gt(e),o&4&&(la(3,e,e.return),zr(3,e),la(5,e,e.return));break;case 1:ft(t,e,n),gt(e),o&512&&(Se||i===null||it(i,i.return)),o&64&&Qe&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(u=Zt,ft(t,e,n),gt(e),o&512&&(Se||i===null||it(i,i.return)),o&4)if(o=i!==null?i.memoizedState:null,n=e.memoizedState,i===null)if(n===null)if(e.stateNode===null)if(Qe)e.stateNode=mv(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,o=u.ownerDocument||u;t:switch(t){case"title":i=o.getElementsByTagName("title")[0],(!i||i[cr]||i[et]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=o.createElement(t),o.head.insertBefore(i,o.querySelector("head > title"))),rt(i,t,n),i[et]=e,Xe(i),t=i;break e;case"link":if(u=qv("link","href",o).get(t+(n.href||""))){for(f=0;f<u.length;f++)if(i=u[f],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){u.splice(f,1);break t}}i=o.createElement(t),rt(i,t,n),o.head.appendChild(i);break;case"meta":if(u=qv("meta","content",o).get(t+(n.content||""))){for(f=0;f<u.length;f++)if(i=u[f],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){u.splice(f,1);break t}}i=o.createElement(t),rt(i,t,n),o.head.appendChild(i);break;default:throw Error(l(468,t))}i[et]=e,Xe(i),t=i}e.stateNode=t}else Qe||Jc(u,e.type,e.stateNode);else e.stateNode=Hv(u,n,e.memoizedProps);else o!==n?(o===null?(t=i.stateNode,t===null||Se||t.parentNode.removeChild(t)):o.count--,n===null?Qe||Jc(u,e.type,e.stateNode):Hv(u,n,e.memoizedProps)):n===null&&e.stateNode!==null&&ec(e,e.memoizedProps,i.memoizedProps);break;case 27:ft(t,e,n),gt(e),o&512&&(Se||i===null||it(i,i.return)),i!==null&&o&4&&ec(e,e.memoizedProps,i.memoizedProps);break;case 5:if(u=fn,fn=!1,ft(t,e,n),fn=u,gt(e),o&512&&(Se||i===null||it(i,i.return)),e.flags&32){t=e.stateNode;try{si(t,""),pe=!0}catch(N){Ae(e,e.return,N)}}o&4&&e.stateNode!=null&&(t=e.memoizedProps,ec(e,t,i!==null?i.memoizedProps:t)),o&1024&&(oc=!0);break;case 6:if(ft(t,e,n),gt(e),o&4){if(e.stateNode===null)throw Error(l(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,pe=!0}catch(N){Ae(e,e.return,N)}}break;case 3:if(pe=!1,ql=null,u=Zt,Zt=Yr(t.containerInfo),ft(t,e,n),Zt=u,gt(e),o&4&&i!==null&&i.memoizedState.isDehydrated)try{Pi(t.containerInfo)}catch(N){Ae(e,e.return,N)}oc&&(oc=!1,Ug(e)),pe=!1;break;case 4:o=fn,fn=Qe,i=Wh(),u=Zt,Zt=Yr(e.stateNode.containerInfo),ft(t,e,n),gt(e),Zt=u,pe&&Lr&&(Tl=!0),pe=i,fn=o;break;case 12:ft(t,e,n),gt(e);break;case 31:ft(t,e,n),gt(e),o&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Al(e,t)));break;case 13:ft(t,e,n),gt(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(Cl=Ot()),o&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Al(e,t)));break;case 22:u=e.memoizedState!==null,f=i!==null&&i.memoizedState!==null;var y=Qe,_=Se,R=fn;Qe=y||u,fn=R||u,Se=_||f,ft(t,e,n),Se=_,fn=R,Qe=y,gt(e),o&8192&&(t=e.stateNode,t._visibility=u?t._visibility&-2:t._visibility|1,!u||i===null||f||Qe||Se||(t=f||Se,n=Qe,i=Se,Qe=u||Qe,Se=t,oa(e,2),Qe=n,Se=i),!u&&fn||cc(e,u)),o&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Al(e,n))));break;case 19:ft(t,e,n),gt(e),o&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Al(e,t)));break;case 30:o&512&&(Se||i===null||it(i,i.return)),o=Wh(),u=Lr,f=(n&335544064)===n,y=e.memoizedProps,Lr=f&&Rn(y.default,y.update)!=="none",ft(t,e,n),gt(e),f&&i!==null&&pe&&(e.flags|=4),Lr=u,pe=o;break;case 21:break;case 7:o&512&&(Se||i===null||it(i,i.return)),i&&i.stateNode!==null&&(i.stateNode._fragmentFiber=e);default:ft(t,e,n),gt(e)}}function gt(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(pg(i)){n=i;break}i=i.return}i=null;for(var o=e.return;o!==null;){if(Fu(o)){var u=o.stateNode;i===null?i=[u]:i.push(u)}if(Zu(o))break;o=o.return}var f=i;if(n==null)throw Error(l(160));switch(n.tag){case 27:var y=n.stateNode,_=tc(e);bl(e,_,y,f);break;case 5:var R=n.stateNode;n.flags&32&&(si(R,""),n.flags&=-33);var N=tc(e);bl(e,N,R,f);break;case 3:case 4:var z=n.stateNode.containerInfo,A=tc(e);nc(e,A,z,f);break;default:throw Error(l(161))}}catch(k){Ae(e,e.return,k)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Ug(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Ug(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Gi=!0,t.reset(),Gi=!1),e=e.sibling}}function Ai(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Mg(t,e),t=t.sibling;else Ag(t)}function Mg(e,t){var n=e.alternate;if(n===null)ac(e,!1);else switch(e.tag){case 3:if(uc=gn=!1,wg(),Ai(t,e),!gn&&!Tl){if(e=hn,e!==null)for(var i=0;i<e.length;i+=3){n=e[i];var o=e[i+1];Sv(n,e[i+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+o+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),uc=!0}hn=null;break;case 5:Ai(t,e);break;case 4:i=gn,gn=!1,Ai(t,e),gn&&(Tl=!0),gn=i;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?ac(e,!1):Ai(t,e));break;case 30:i=gn,o=wg(),gn=!1,Ai(t,e),gn&&(e.flags|=4);var u=e.memoizedProps,f=e.stateNode;t=On(u,f),f=On(n.memoizedProps,f);var y=Rn(u.default,u.update);y==="none"?t=!1:(u=n.memoizedState,n.memoizedState=null,n=e.child,pt=0,t=lc(e,n,t,f,y,u,!0),pt!==(u===null?0:u.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(ji(e,e.memoizedProps.onUpdate),hn=o):o!==null&&(o.push.apply(o,hn),hn=o),gn=(e.flags&32)!==0?!0:i;break;default:Ai(t,e)}}function vn(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Rg(e,t.alternate,t),t=t.sibling}function oa(e,t){for(e=e.child;e!==null;){var n=e,i=t;switch(n.tag){case 0:case 11:case 14:case 15:la(4,n,n.return),oa(n,i);break;case 1:it(n,n.return);var o=n.stateNode;typeof o.componentWillUnmount=="function"&&mg(n,n.return,o),oa(n,i);break;case 27:(i&2)!==0&&Uv(n.stateNode,n.type,n.memoizedProps);case 5:it(n,n.return),n.tag!==5&&n.tag!==27||Br(n),oa(n,i);break;case 6:Br(n);break;case 26:it(n,n.return),o=n.stateNode,n.memoizedState!==null||o===null||Se||o.parentNode.removeChild(o),oa(n,i);break;case 22:n.memoizedState===null&&oa(n,i);break;case 30:it(n,n.return),oa(n,i);break;case 7:it(n,n.return);default:oa(n,i)}e=e.sibling}}function Ft(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var i=t.alternate,o=e,u=t,f=u.flags,y=(n&1)!==0;switch(u.tag){case 0:case 11:case 15:Ft(o,u,n),zr(4,u);break;case 1:if(Ft(o,u,n),i=u,o=i.stateNode,typeof o.componentDidMount=="function")try{o.componentDidMount()}catch(N){Ae(i,i.return,N)}if(i=u,o=i.updateQueue,o!==null){var _=i.stateNode;try{var R=o.shared.hiddenCallbacks;if(R!==null)for(o.shared.hiddenCallbacks=null,o=0;o<R.length;o++)nf(R[o],_)}catch(N){Ae(i,i.return,N)}}y&&f&64&&vg(u),cn(u,u.return);break;case 27:(n&2)!==0&&bg(u);case 5:u.tag!==5&&u.tag!==27||yg(u),Ft(o,u,n),y&&i===null&&f&4&&Wu(u),cn(u,u.return);break;case 6:yg(u);break;case 26:_=u.stateNode,u.memoizedState!==null||_===null||Qe||Jc(Yr(_.ownerDocument),u.type,_),Ft(o,u,n),y&&i===null&&f&4&&Wu(u),cn(u,u.return);break;case 12:Ft(o,u,n);break;case 31:Ft(o,u,n),y&&f&4&&Ng(o,u);break;case 13:Ft(o,u,n),y&&f&4&&jg(o,u);break;case 22:u.memoizedState===null&&Ft(o,u,n),cn(u,u.return);break;case 30:Ft(o,u,n),cn(u,u.return);break;case 7:cn(u,u.return);default:Ft(o,u,n)}t=t.sibling}}function dc(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Tr(n))}function fc(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Tr(e))}function Vt(e,t,n,i){var o=(n&335544064)===n;if(t.subtreeFlags&(o?10262:10256))for(t=t.child;t!==null;)zg(e,t,n,i),t=t.sibling;else o&&Eg(t)}function zg(e,t,n,i){var o=(n&335544064)===n;o&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Sl(t);var u=t.flags;switch(t.tag){case 0:case 11:case 15:Vt(e,t,n,i),u&2048&&zr(9,t);break;case 1:Vt(e,t,n,i);break;case 3:Vt(e,t,n,i),o&&uc&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),u&2048&&(u=null,t.alternate!==null&&(u=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==u&&(t.refCount++,u!=null&&Tr(u)));break;case 12:if(u&2048){Vt(e,t,n,i),u=t.stateNode;try{var f=t.memoizedProps,y=f.id,_=f.onPostCommit;typeof _=="function"&&_(y,t.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(R){Ae(t,t.return,R)}}else Vt(e,t,n,i);break;case 31:Vt(e,t,n,i);break;case 13:Vt(e,t,n,i);break;case 23:break;case 22:f=t.stateNode,y=t.alternate,t.memoizedState!==null?(o&&y!==null&&y.memoizedState===null&&Sl(y),f._visibility&2?Vt(e,t,n,i):Hr(e,t)):(o&&y!==null&&y.memoizedState!==null&&Sl(t),f._visibility&2?Vt(e,t,n,i):(f._visibility|=2,Oi(e,t,n,i,(t.subtreeFlags&10256)!==0||!1))),u&2048&&dc(y,t);break;case 24:Vt(e,t,n,i),u&2048&&fc(t.alternate,t);break;case 30:o&&(u=t.alternate,u!==null&&(dn(u.child,!0),dn(t.child,!0))),Vt(e,t,n,i);break;default:Vt(e,t,n,i)}}function Oi(e,t,n,i,o){for(o=o&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var u=e,f=t,y=n,_=i,R=f.flags;switch(f.tag){case 0:case 11:case 15:Oi(u,f,y,_,o),zr(8,f);break;case 23:break;case 22:var N=f.stateNode;f.memoizedState!==null?N._visibility&2?Oi(u,f,y,_,o):Hr(u,f):(N._visibility|=2,Oi(u,f,y,_,o)),o&&R&2048&&dc(f.alternate,f);break;case 24:Oi(u,f,y,_,o),o&&R&2048&&fc(f.alternate,f);break;default:Oi(u,f,y,_,o)}t=t.sibling}}function Hr(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,o=i.flags;switch(i.tag){case 22:Hr(n,i),o&2048&&dc(i.alternate,i);break;case 24:Hr(n,i),o&2048&&fc(i.alternate,i);break;default:Hr(n,i)}t=t.sibling}}var Ia=8192;function Ga(e,t,n){if(e.subtreeFlags&Ia)for(e=e.child;e!==null;)Bg(e,t,n),e=e.sibling}function Bg(e,t,n){switch(e.tag){case 26:Ga(e,t,n),e.flags&Ia&&(e.memoizedState!==null?kb(n,Zt,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&Vv(n,e)));break;case 5:Ga(e,t,n),e.flags&Ia&&(e=e.stateNode,(t&335544128)===t&&Vv(n,e));break;case 3:case 4:var i=Zt;Zt=Yr(e.stateNode.containerInfo),Ga(e,t,n),Zt=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=Ia,Ia=16777216,Ga(e,t,n),Ia=i):Ga(e,t,n));break;case 30:if((e.flags&Ia)!==0&&(i=e.memoizedProps.name,i!=null&&i!=="auto")){var o=e.stateNode;o.paired=null,jt===null&&(jt=new Map),jt.set(i,o)}Ga(e,t,n);break;default:Ga(e,t,n)}}function Lg(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function qr(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];Ze=i,qg(i,e)}Lg(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Hg(e),e=e.sibling}function Hg(e){switch(e.tag){case 0:case 11:case 15:qr(e),e.flags&2048&&la(9,e,e.return);break;case 3:qr(e);break;case 12:qr(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Ol(e)):qr(e);break;default:qr(e)}}function Ol(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];Ze=i,qg(i,e)}Lg(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:la(8,t,t.return),Ol(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Ol(t));break;default:Ol(t)}e=e.sibling}}function qg(e,t){for(;Ze!==null;){var n=Ze;switch(n.tag){case 0:case 11:case 15:la(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Tr(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,Ze=i;else e:for(n=e;Ze!==null;){i=Ze;var o=i.sibling,u=i.return;if(xg(i),i===n){Ze=null;break e}if(o!==null){o.return=u,Ze=o;break e}Ze=u}}}var Ap={getCacheForType:function(e){var t=tt(Ie),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return tt(Ie).controller.signal}},Op=typeof WeakMap=="function"?WeakMap:Map,_e=0,xe=null,ce=null,de=0,Ee=0,Dt=null,ua=!1,Ri=!1,gc=!1,zn=0,He=0,ca=0,Pa=0,Rl=0,Ut=0,Ci=0,Ir=null,_t=null,vc=!1,Cl=0,Ig=0,xl=1/0,kl=null,ha=null,Be=0,Wt=null,Va=null,mn=0,mc=0,yc=null,Gg=null,xi=null,ki=null,Ni=null,Gr=0,Nl=null;function Mt(){return(_e&2)!==0&&de!==0?de&-de:X.T!==null?Rc():Vh()}function Pg(){if(Ut===0)if((de&536870912)===0||ue){var e=As;As<<=1,(As&3932160)===0&&(As=262144),Ut=e}else Ut=536870912;return e=nt.current,e!==null&&(e.flags|=32),Ut}function ji(e,t){if(t!=null){var n=e.stateNode,i=n.ref;i===null&&(i=n.ref=Tv(On(e.memoizedProps,n))),ki===null&&(ki=[]),ki.push(t.bind(null,i))}}function wt(e,t,n){(e===xe&&(Ee===2||Ee===9)||e.cancelPendingCommit!==null)&&(Di(e,0),da(e,de,Ut,!1)),ur(e,n),((_e&2)===0||e!==xe)&&(e===xe&&((_e&2)===0&&(Pa|=n),He===4&&da(e,de,Ut,!1)),yn(e))}function Vg(e,t,n){if((_e&6)!==0)throw Error(l(327));var i=!n&&(t&127)===0&&(t&e.expiredLanes)===0||or(e,t),o=i?xp(e,t):bc(e,t,!0),u=i;do{if(o===0){Ri&&!i&&da(e,t,0,!1);break}else{if(n=e.current.alternate,u&&!Rp(n)){o=bc(e,t,!1),u=!1;continue}if(o===2){if(u=t,e.errorRecoveryDisabledLanes&u)var f=0;else f=e.pendingLanes&-536870913,f=f!==0?f:f&536870912?536870912:0;if(f!==0){t=f;e:{var y=e;o=Ir;var _=y.current.memoizedState.isDehydrated;if(_&&(Di(y,f).flags|=256),f=bc(y,f,!1),f!==2&&f!==6){if(gc&&!_){y.errorRecoveryDisabledLanes|=u,Pa|=u,o=4;break e}u=_t,_t=o,u!==null&&(_t===null?_t=u:_t.push.apply(_t,u))}o=f}if(u=!1,o!==2)continue}}if(o===1){Di(e,0),da(e,t,0,!0);break}e:{switch(i=e,u=o,u){case 0:case 1:throw Error(l(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:da(i,t,Ut,!ua);break e;case 2:_t=null;break;case 3:case 5:break;default:throw Error(l(329))}if((t&62914560)===t&&(o=Cl+300-Ot(),10<o)){if(da(i,t,Ut,!ua),Rs(i,0,!0)!==0)break e;mn=t,i.timeoutHandle=Lc($g.bind(null,i,n,_t,kl,vc,t,Ut,Pa,Ci,ua,u,"Throttled",-0,0),o);break e}$g(i,n,_t,kl,vc,t,Ut,Pa,Ci,ua,u,null,-0,0)}}break}while(!0);yn(e)}function $g(e,t,n,i,o,u,f,y,_,R,N,z,A,k){e.timeoutHandle=-1;var G=t.subtreeFlags,Y=(u&335544064)===u;if(z=null,(Y||G&8192||(G&16785408)===16785408)&&(z={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ln},jt=null,Bg(t,u,z),Y&&(G=z,Y=e.containerInfo,Y=(Y.nodeType===9?Y:Y.ownerDocument).__reactViewTransition,Y!=null&&(G.count++,G.waitingForViewTransition=!0,G=Qr.bind(G),Y.finished.then(G,G))),G=(u&62914560)===u?Cl-Ot():(u&4194048)===u?Ig-Ot():0,G=Nb(z,G),G!==null)){mn=u,e.cancelPendingCommit=G(Wg.bind(null,e,t,u,n,i,o,f,y,_,R,N,z,null,A,k)),da(e,u,f,!R);return}Wg(e,t,u,n,i,o,f,y,_,R,N,z)}function Rp(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var o=n[i],u=o.getSnapshot;o=o.value;try{if(!kt(u(),o))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function da(e,t,n,i){t=Hh(e,t),t&=~Rl,t&=~Pa,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var o=t;0<o;){var u=31-Ct(o),f=1<<u;i[u]=-1,o&=~f}n!==0&&Ih(e,n,t)}function jl(){return(_e&6)===0?(Pr(0),!1):!0}function pc(){if(ce!==null){if(Ee===0)var e=ce.return;else e=ce,kn=Na=null,Ou(e),bi=null,Or=0,e=ce;for(;e!==null;)gg(e.alternate,e),e=e.return;ce=null}}function Di(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,Zp(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),mn=0,pc(),xe=e,ce=n=Cn(e.current,null),de=t,Ee=0,Dt=null,ua=!1,Ri=or(e,t),gc=!1,Ci=Ut=Rl=Pa=ca=He=0,_t=Ir=null,vc=!1,zn=Hh(e,t),qs(),n}function Kg(e,t){le=null,X.H=hl,t===pi||t===Zs?(t=Fd(),Ee=3):t===fu?(t=Fd(),Ee=4):Ee=t===Iu?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Dt=t,ce===null&&(He=1,dl(e,qt(t,e.current)))}function Yg(){var e=nt.current;return e===null?!0:(de&4194048)===de?ut===null:(de&62914560)===de||(de&536870912)!==0?e===ut:!1}function Xg(){var e=X.H;return X.H=hl,e===null?hl:e}function Jg(){var e=X.A;return X.A=Ap,e}function Dl(){He=4,ua||(de&4194048)!==de&&nt.current!==null||(Ri=!0),(ca&134217727)===0&&(Pa&134217727)===0||xe===null||da(xe,de,Ut,!1)}function bc(e,t,n){var i=_e;_e|=2;var o=Xg(),u=Jg();(xe!==e||de!==t)&&(kl=null,Di(e,t)),t=!1;var f=He;e:do try{if(Ee!==0&&ce!==null){var y=ce,_=Dt;switch(Ee){case 8:pc(),f=6;break e;case 3:case 2:case 9:case 6:nt.current===null&&(t=!0);var R=Ee;if(Ee=0,Dt=null,Ui(e,y,_,R),n&&Ri){f=0;break e}break;default:R=Ee,Ee=0,Dt=null,Ui(e,y,_,R)}}Cp(),f=He;break}catch(N){Kg(e,N)}while(!0);return t&&e.shellSuspendCounter++,kn=Na=null,_e=i,X.H=o,X.A=u,ce===null&&(xe=null,de=0,qs()),f}function Cp(){for(;ce!==null;)Qg(ce)}function xp(e,t){var n=_e;_e|=2;var i=Xg(),o=Jg();xe!==e||de!==t?(kl=null,xl=Ot()+500,Di(e,t)):Ri=or(e,t);e:do try{if(Ee!==0&&ce!==null){t=ce;var u=Dt;t:switch(Ee){case 1:Ee=0,Dt=null,Ui(e,t,u,1);break;case 2:case 9:if(Qd(u)){Ee=0,Dt=null,Zg(t);break}t=function(){Ee!==2&&Ee!==9||xe!==e||(Ee=7),yn(e)},u.then(t,t);break e;case 3:Ee=7;break e;case 4:Ee=5;break e;case 7:Qd(u)?(Ee=0,Dt=null,Zg(t)):(Ee=0,Dt=null,Ui(e,t,u,7));break;case 5:var f=null;switch(ce.tag){case 26:f=ce.memoizedState;case 5:case 27:var y=ce;if(f?Gv(f):y.stateNode.complete){Ee=0,Dt=null;var _=y.sibling;if(_!==null)ce=_;else{var R=y.return;R!==null?(ce=R,Ul(R)):ce=null}break t}}Ee=0,Dt=null,Ui(e,t,u,5);break;case 6:Ee=0,Dt=null,Ui(e,t,u,6);break;case 8:pc(),He=6;break e;default:throw Error(l(462))}}kp();break}catch(N){Kg(e,N)}while(!0);return kn=Na=null,X.H=i,X.A=o,_e=n,ce!==null?0:(xe=null,de=0,qs(),He)}function kp(){for(;ce!==null&&!Yy();)Qg(ce)}function Qg(e){var t=dg(e.alternate,e,zn);e.memoizedProps=e.pendingProps,t===null?Ul(e):ce=t}function Zg(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=rg(n,t,t.pendingProps,t.type,void 0,de);break;case 11:t=rg(n,t,t.pendingProps,t.type.render,t.ref,de);break;case 5:Ou(t);var i=t;i===Je&&(ue?(Ks(i),i.tag===5&&i.stateNode!=null&&(Ne=i.stateNode)):(Ks(i),ue=!0));default:gg(n,t),t=ce=Hd(t,zn),t=dg(n,t,zn)}e.memoizedProps=e.pendingProps,t===null?Ul(e):ce=t}function Ui(e,t,n,i){kn=Na=null,Ou(t),bi=null,Or=0;var o=t.return;try{if(yp(e,o,t,n,de)){He=1,dl(e,qt(n,e.current)),ce=null;return}}catch(u){if(o!==null)throw ce=o,u;He=1,dl(e,qt(n,e.current)),ce=null;return}t.flags&32768?(ue||i===1?e=!0:Ri||(de&536870912)!==0?e=!1:(ua=e=!0,(i===2||i===9||i===3||i===6)&&(i=nt.current,i!==null&&i.tag===13&&(i.flags|=16384))),Fg(t,e)):Ul(t)}function Ul(e){var t=e;do{if((t.flags&32768)!==0){Fg(t,ua);return}e=t.return;var n=wp(t.alternate,t,zn);if(n!==null){ce=n;return}if(t=t.sibling,t!==null){ce=t;return}ce=t=e}while(t!==null);He===0&&(He=5)}function Fg(e,t){do{var n=Sp(e.alternate,e);if(n!==null){n.flags&=32767,ce=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){ce=e;return}ce=e=n}while(e!==null);He=6,ce=null}function Wg(e,t,n,i,o,u,f,y,_,R,N,z){e.cancelPendingCommit=null;do Ml();while(Be!==0);if((_e&6)!==0)throw Error(l(327));if(t!==null){if(t===e.current)throw Error(l(177));e===xe&&(ce=xe=null,de=0),Va=t,Wt=e,mn=n,yc=o,Gg=i,Np(e,t,n,f,y,_,z)}}function Np(e,t,n,i,o,u,f){var y=t.lanes|t.childLanes;if(mc=y,y|=eu,a0(e,n,y,i,o,u),ki=null,(n&335544064)===n?(Ni=rp(e),i=10262):(Ni=null,i=10256),(t.subtreeFlags&i)!==0||(t.flags&i)!==0?(e.callbackNode=null,e.callbackPriority=0,Bp(Ts,function(){return Tc(),null})):(e.callbackNode=null,e.callbackPriority=0),_l=!1,i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=X.T,X.T=null,o=ie.p,ie.p=2,u=_e,_e|=4;try{Tp(e,t,n)}finally{_e=u,ie.p=o,X.T=i}}Be=1,_l?xi=ab(f,e.containerInfo,Ni,_c,wc,Dp,Sc,Tc,jp):(_c(),wc(),Sc())}function jp(e){if(Be!==0){var t=Wt.onRecoverableError;t(e,{componentStack:null})}}function Dp(){Be===3&&(Be=0,Mg(Va,Wt),Be=4)}function _c(){if(Be===1){Be=0;var e=Wt,t=Va,n=mn,i=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||i){i=X.T,X.T=null;var o=ie.p;ie.p=2;var u=_e;_e|=4;try{Lr=Tl=!1,Dg(t,e,n),n=Mc;var f=xd(e.containerInfo),y=n.focusedElem,_=n.selectionRange;if(f!==y&&y&&y.ownerDocument&&Cd(y.ownerDocument.documentElement,y)){if(_!==null&&Jo(y)){var R=_.start,N=_.end;if(N===void 0&&(N=R),"selectionStart"in y)y.selectionStart=R,y.selectionEnd=Math.min(N,y.value.length);else{var z=y.ownerDocument||document,A=z&&z.defaultView||window;if(A.getSelection){var k=A.getSelection(),G=y.textContent.length,Y=Math.min(_.start,G),oe=_.end===void 0?Y:Math.min(_.end,G);!k.extend&&Y>oe&&(f=oe,oe=Y,Y=f);var O=Rd(y,Y),S=Rd(y,oe);if(O&&S&&(k.rangeCount!==1||k.anchorNode!==O.node||k.anchorOffset!==O.offset||k.focusNode!==S.node||k.focusOffset!==S.offset)){var x=z.createRange();x.setStart(O.node,O.offset),k.removeAllRanges(),Y>oe?(k.addRange(x),k.extend(S.node,S.offset)):(x.setEnd(S.node,S.offset),k.addRange(x))}}}}for(z=[],k=y;k=k.parentNode;)k.nodeType===1&&z.push({element:k,left:k.scrollLeft,top:k.scrollTop});for(typeof y.focus=="function"&&y.focus(),y=0;y<z.length;y++){var M=z[y];M.element.scrollLeft=M.left,M.element.scrollTop=M.top}}Gi=!!Uc,Mc=Uc=null}finally{_e=u,ie.p=o,X.T=i}}e.current=t,Be=2}}function wc(){if(Be===2){Be=0;var e=Wt,t=Va,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=X.T,X.T=null;var i=ie.p;ie.p=2;var o=_e;_e|=4;try{Rg(e,t.alternate,t)}finally{_e=o,ie.p=i,X.T=n}}Be=3}}function Sc(){if(Be===4||Be===3){Be=0;var e=xi;xi=null,Xy();var t=Wt,n=Va,i=mn,o=Gg,u=(i&335544064)===i?10262:10256;if((n.subtreeFlags&u)!==0||(n.flags&u)!==0?Be=5:(Be=0,Va=Wt=null,ev(t,t.pendingLanes)),u=t.pendingLanes,u===0&&(ha=null),No(i),n=n.stateNode,Rt&&typeof Rt.onCommitFiberRoot=="function")try{Rt.onCommitFiberRoot(lr,n,void 0,(n.current.flags&128)===128)}catch{}if(o!==null){n=X.T,u=ie.p,ie.p=2,X.T=null;try{for(var f=t.onRecoverableError,y=0;y<o.length;y++){var _=o[y];f(_.value,{componentStack:_.stack})}}finally{X.T=n,ie.p=u}}if(o=ki,f=Ni,Ni=null,o!==null&&(ki=null,f===null&&(f=[]),e!==null))for(_=0;_<o.length;_++)n=(0,o[_])(f),n!==void 0&&e.finished.finally(n);(mn&3)!==0&&Ml(),yn(t),u=t.pendingLanes,(i&261930)!==0&&(u&42)!==0?t===Nl?Gr++:(Gr=0,Nl=t):(Gr=0,Nl=null),Pr(0)}}function ev(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Tr(t)))}function Ml(){return xi!==null&&(xi.skipTransition(),xi=null),_c(),wc(),Sc(),Tc()}function Tc(){if(Be!==5)return!1;var e=Wt,t=mc;mc=0;var n=No(mn),i=X.T,o=ie.p;try{ie.p=32>n?32:n,X.T=null,n=yc,yc=null;var u=Wt,f=mn;if(Be=0,Va=Wt=null,mn=0,(_e&6)!==0)throw Error(l(331));var y=_e;if(_e|=4,Hg(u.current),zg(u,u.current,f,n),_e=y,Pr(0,!1),Rt&&typeof Rt.onPostCommitFiberRoot=="function")try{Rt.onPostCommitFiberRoot(lr,u)}catch{}return!0}finally{ie.p=o,X.T=i,ev(e,t)}}function tv(e,t,n){t=qt(n,t),t=qu(e.stateNode,t,2),e=aa(e,t,2),e!==null&&(ur(e,2),yn(e))}function Ae(e,t,n){if(e.tag===3)tv(e,e,n);else for(;t!==null;){if(t.tag===3){tv(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(ha===null||!ha.has(i))){e=qt(n,e),n=Zf(2),i=aa(t,n,2),i!==null&&(Ff(n,i,t,e),ur(i,2),yn(i));break}}t=t.return}}function Ec(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new Op;var o=new Set;i.set(t,o)}else o=i.get(t),o===void 0&&(o=new Set,i.set(t,o));o.has(n)||(gc=!0,o.add(n),e=Up.bind(null,e,t,n),t.then(e,e))}function Up(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,xe===e&&(de&n)===n&&((He===4||He===3&&(de&62914560)===de&&300>Ot()-Cl)&&(_e&2)===0?Di(e,0):Rl|=n,Ci===de&&(Ci=0)),yn(e)}function nv(e,t){t===0&&(t=qh()),e=Ca(e,t),e!==null&&(ur(e,t),yn(e))}function Mp(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),nv(e,n)}function zp(e,t){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,o=e.memoizedState;o!==null&&(n=o.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(l(314))}i!==null&&i.delete(t),nv(e,n)}function Bp(e,t){return Ro(e,t)}var Mi=null,zi=null,Ac=!1,zl=!1,Oc=!1,fa=0;function yn(e){e!==zi&&e.next===null&&(zi===null?Mi=zi=e:zi=zi.next=e),zl=!0,Ac||(Ac=!0,Hp())}function Pr(e,t){if(!Oc&&zl){Oc=!0;do for(var n=!1,i=Mi;i!==null;){if(e!==0){var o=i.pendingLanes;if(o===0)var u=0;else{var f=i.suspendedLanes,y=i.pingedLanes;u=(1<<31-Ct(42|e)+1)-1,u&=o&~(f&~y),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(n=!0,sv(i,u))}else u=de,u=Rs(i,i===xe?u:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(u&3)===0||or(i,u)||(n=!0,sv(i,u));i=i.next}while(n);Oc=!1}}function Lp(){av()}function av(){zl=Ac=!1;var e=0;fa!==0&&Qp()&&(e=fa);for(var t=Ot(),n=null,i=Mi;i!==null;){var o=i.next,u=iv(i,t);u===0?(i.next=null,n===null?Mi=o:n.next=o,o===null&&(zi=n)):(n=i,(e!==0||(u&3)!==0)&&(zl=!0)),i=o}Be!==0&&Be!==5||Pr(e),fa!==0&&(fa=0)}function iv(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,o=e.expirationTimes,u=e.pendingLanes&-62914561;0<u;){var f=31-Ct(u),y=1<<f,_=o[f];_===-1?((y&n)===0||(y&i)!==0)&&(o[f]=n0(y,t)):_<=t&&(e.expiredLanes|=y),u&=~y}if(t=xe,n=de,n=Rs(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(Ee===2||Ee===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&Co(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||or(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&Co(i),No(n)){case 2:case 8:n=Bh;break;case 32:n=Ts;break;case 268435456:n=Lh;break;default:n=Ts}return i=rv.bind(null,e),n=Ro(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&Co(i),e.callbackPriority=2,e.callbackNode=null,2}function rv(e,t){if(Be!==0&&Be!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Ml()&&e.callbackNode!==n)return null;var i=de;return i=Rs(e,e===xe?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(Vg(e,i,t),iv(e,Ot()),e.callbackNode!=null&&e.callbackNode===n?rv.bind(null,e):null)}function sv(e,t){if(Ml())return null;Vg(e,t,!0)}function Hp(){Fp(function(){(_e&6)!==0?Ro(zh,Lp):av()})}function Rc(){if(fa===0){var e=Ua;e===0&&(e=Es,Es<<=1,(Es&261888)===0&&(Es=256)),fa=e}return fa}function lv(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:js(e)}function qp(e,t,n,i,o){if(t==="submit"&&n&&n.stateNode===o){var u=lv((o[mt]||null).action),f=i.submitter;f&&(t=(t=f[mt]||null)?lv(t.formAction):f.getAttribute("formAction"),t!==null&&(u=t,f=null));var y=new zs("action","action",null,i,o);e.push({event:y,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(fa!==0){var _=new FormData(o,f);Mu(n,{pending:!0,data:_,method:o.method,action:u},null,_)}}else typeof u=="function"&&(y.preventDefault(),_=new FormData(o,f),Mu(n,{pending:!0,data:_,method:o.method,action:u},u,_))},currentTarget:o}]})}}for(var Cc=0;Cc<Wo.length;Cc++){var xc=Wo[Cc],Ip=xc.toLowerCase(),Gp=xc[0].toUpperCase()+xc.slice(1);Jt(Ip,"on"+Gp)}Jt(jd,"onAnimationEnd"),Jt(Dd,"onAnimationIteration"),Jt(Ud,"onAnimationStart"),Jt("dblclick","onDoubleClick"),Jt("focusin","onFocus"),Jt("focusout","onBlur"),Jt(Z0,"onTransitionRun"),Jt(F0,"onTransitionStart"),Jt(W0,"onTransitionCancel"),Jt(Md,"onTransitionEnd"),ii("onMouseEnter",["mouseout","mouseover"]),ii("onMouseLeave",["mouseout","mouseover"]),ii("onPointerEnter",["pointerout","pointerover"]),ii("onPointerLeave",["pointerout","pointerover"]),Aa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Aa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Aa("onBeforeInput",["compositionend","keypress","textInput","paste"]),Aa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Aa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Aa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Vr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Pp=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Vr));function ov(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],o=i.event;i=i.listeners;e:{var u=void 0;if(t)for(var f=i.length-1;0<=f;f--){var y=i[f],_=y.instance,R=y.currentTarget;if(y=y.listener,_!==u&&o.isPropagationStopped())break e;u=y,o.currentTarget=R;try{u(o)}catch(N){Hs(N)}o.currentTarget=null,u=_}else for(f=0;f<i.length;f++){if(y=i[f],_=y.instance,R=y.currentTarget,y=y.listener,_!==u&&o.isPropagationStopped())break e;u=y,o.currentTarget=R;try{u(o)}catch(N){Hs(N)}o.currentTarget=null,u=_}}}}function he(e,t){var n=t[Kh];n===void 0&&(n=t[Kh]=new Set);var i=e+"__bubble";n.has(i)||(uv(t,e,2,!1),n.add(i))}function kc(e,t,n){var i=0;t&&(i|=4),uv(n,e,i,t)}var Bl="_reactListening"+Math.random().toString(36).slice(2);function Nc(e){if(!e[Bl]){e[Bl]=!0,Jh.forEach(function(n){n!=="selectionchange"&&(Pp.has(n)||kc(n,!1,e),kc(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Bl]||(t[Bl]=!0,kc("selectionchange",!1,t))}}function uv(e,t,n,i){switch(Fv(t)){case 2:var o=Mb;break;case 8:o=zb;break;default:o=Zc}n=o.bind(null,t,n,e),o=void 0,!Ho||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),i?o!==void 0?e.addEventListener(t,n,{capture:!0,passive:o}):e.addEventListener(t,n,!0):o!==void 0?e.addEventListener(t,n,{passive:o}):e.addEventListener(t,n,!1)}function jc(e,t,n,i,o){var u=i;if((t&1)===0&&(t&2)===0&&i!==null)e:for(;;){if(i===null)return;var f=i.tag;if(f===3||f===4){var y=i.stateNode.containerInfo;if(y===o)break;if(f===4)for(f=i.return;f!==null;){var _=f.tag;if((_===3||_===4)&&f.stateNode.containerInfo===o)return;f=f.return}for(;y!==null;){if(f=Ea(y),f===null)return;if(_=f.tag,_===5||_===6||_===26||_===27){i=u=f;continue e}y=y.parentNode}}i=i.return}od(function(){var R=u,N=Bo(n),z=[];e:{var A=zd.get(e);if(A!==void 0){var k=zs,G=e;switch(e){case"keypress":if(Us(n)===0)break e;case"keydown":case"keyup":k=R0;break;case"focusin":G="focus",k=Po;break;case"focusout":G="blur",k=Po;break;case"beforeblur":case"afterblur":k=Po;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":k=hd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":k=v0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":k=j0;break;case jd:case Dd:case Ud:k=p0;break;case Md:k=U0;break;case"scroll":case"scrollend":k=f0;break;case"wheel":k=z0;break;case"copy":case"cut":case"paste":k=_0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":k=fd;break;case"submit":k=k0;break;case"toggle":case"beforetoggle":k=L0}var Y=(t&4)!==0,oe=!Y&&(e==="scroll"||e==="scrollend"),O=Y?A!==null?A+"Capture":null:A;Y=[];for(var S=R,x;S!==null;){var M=S;if(x=M.stateNode,M=M.tag,M!==5&&M!==26&&M!==27||x===null||O===null||(M=dr(S,O),M!=null&&Y.push($r(S,M,x))),oe)break;S=S.return}0<Y.length&&(A=new k(A,G,null,n,N),z.push({event:A,listeners:Y}))}}if((t&7)===0){e:{if(k=e==="mouseover"||e==="pointerover",A=e==="mouseout"||e==="pointerout",k&&n!==zo&&(G=n.relatedTarget||n.fromElement)&&(Ea(G)||G[ti]))break e;(A||k)&&(G=N.window===N?N:(k=N.ownerDocument)?k.defaultView||k.parentWindow:window,A?(k=n.relatedTarget||n.toElement,A=R,k=k?Ea(k):null,k!==null&&(oe=h(k),Y=k.tag,k!==oe||Y!==5&&Y!==27&&Y!==6)&&(k=null)):(A=null,k=R),A!==k&&(Y=hd,M="onMouseLeave",O="onMouseEnter",S="mouse",(e==="pointerout"||e==="pointerover")&&(Y=fd,M="onPointerLeave",O="onPointerEnter",S="pointer"),oe=A==null?G:hr(A),x=k==null?G:hr(k),G=new Y(M,S+"leave",A,n,N),G.target=oe,G.relatedTarget=x,M=null,Ea(N)===R&&(Y=new Y(O,S+"enter",k,n,N),Y.target=x,Y.relatedTarget=oe,M=Y),oe=M,Y=A&&k?F(A,k,Vp):null,A!==null&&cv(z,G,A,Y,!1),k!==null&&oe!==null&&cv(z,oe,k,Y,!0)))}e:{if(A=R?hr(R):window,k=A.nodeName&&A.nodeName.toLowerCase(),k==="select"||k==="input"&&A.type==="file")var K=wd;else if(bd(A))if(Sd)K=X0;else{K=K0;var fe=$0}else k=A.nodeName,!k||k.toLowerCase()!=="input"||A.type!=="checkbox"&&A.type!=="radio"?R&&Mo(R.elementType)&&(K=wd):K=Y0;if(K&&(K=K(e,R))){_d(z,K,n,N);break e}fe&&fe(e,A,R)}switch(fe=R?hr(R):window,e){case"focusin":(bd(fe)||fe.contentEditable==="true")&&(ci=fe,Qo=R,_r=null);break;case"focusout":_r=Qo=ci=null;break;case"mousedown":Zo=!0;break;case"contextmenu":case"mouseup":case"dragend":Zo=!1,kd(z,n,N);break;case"selectionchange":if(Q0)break;case"keydown":case"keyup":kd(z,n,N)}var J;if($o)e:{switch(e){case"compositionstart":var ee="onCompositionStart";break e;case"compositionend":ee="onCompositionEnd";break e;case"compositionupdate":ee="onCompositionUpdate";break e}ee=void 0}else ui?yd(e,n)&&(ee="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(ee="onCompositionStart");ee&&(gd&&n.locale!=="ko"&&(ui||ee!=="onCompositionStart"?ee==="onCompositionEnd"&&ui&&(J=ud()):(Xn=N,qo="value"in Xn?Xn.value:Xn.textContent,ui=!0)),fe=Ll(R,ee),0<fe.length&&(ee=new dd(ee,e,null,n,N),z.push({event:ee,listeners:fe}),J?ee.data=J:(J=pd(n),J!==null&&(ee.data=J)))),(J=q0?I0(e,n):G0(e,n))&&(ee=Ll(R,"onBeforeInput"),0<ee.length&&(fe=new dd("onBeforeInput","beforeinput",null,n,N),z.push({event:fe,listeners:ee}),fe.data=J)),qp(z,e,R,n,N)}ov(z,t)})}function $r(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ll(e,t){for(var n=t+"Capture",i=[];e!==null;){var o=e,u=o.stateNode;if(o=o.tag,o!==5&&o!==26&&o!==27||u===null||(o=dr(e,n),o!=null&&i.unshift($r(e,o,u)),o=dr(e,t),o!=null&&i.push($r(e,o,u))),e.tag===3)return i;e=e.return}return[]}function Vp(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function cv(e,t,n,i,o){for(var u=t._reactName,f=[];n!==null&&n!==i;){var y=n,_=y.alternate,R=y.stateNode;if(y=y.tag,_!==null&&_===i)break;y!==5&&y!==26&&y!==27||R===null||(_=R,o?(R=dr(n,u),R!=null&&f.unshift($r(n,R,_))):o||(R=dr(n,u),R!=null&&f.push($r(n,R,_)))),n=n.return}f.length!==0&&e.push({event:t,listeners:f})}var $p=/\r\n?/g,Kp=/\u0000|\uFFFD/g;function hv(e){return(typeof e=="string"?e:""+e).replace($p,`
`).replace(Kp,"")}function dv(e,t){return t=hv(t),hv(e)===t}function Oe(e,t,n,i,o,u){switch(n){case"children":if(typeof i=="string")t==="body"||t==="textarea"&&i===""||si(e,i);else if(typeof i=="number"||typeof i=="bigint")t!=="body"&&si(e,""+i);else return;break;case"className":Ns(e,"class",i);break;case"tabIndex":Ns(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":Ns(e,n,i);break;case"style":sd(e,i,u);return;case"data":if(t!=="object"){Ns(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=js(i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(n==="formAction"?(t!=="input"&&Oe(e,t,"name",o.name,o,null),Oe(e,t,"formEncType",o.formEncType,o,null),Oe(e,t,"formMethod",o.formMethod,o,null),Oe(e,t,"formTarget",o.formTarget,o,null)):(Oe(e,t,"encType",o.encType,o,null),Oe(e,t,"method",o.method,o,null),Oe(e,t,"target",o.target,o,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=js(i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=ln);return;case"onScroll":i!=null&&he("scroll",e);return;case"onScrollEnd":i!=null&&he("scrollend",e);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(l(61));if(n=i.__html,n!=null){if(o.children!=null)throw Error(l(60));(u!=null?u.__html:void 0)!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=js(i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":he("beforetoggle",e),he("toggle",e),ks(e,"popover",i);break;case"xlinkActuate":En(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":En(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":En(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":En(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":En(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":En(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":En(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":En(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":En(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":ks(e,"is",i);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=h0.get(n)||n,ks(e,n,i);else return}pe=!0}function Dc(e,t,n,i,o,u){switch(n){case"style":sd(e,i,u);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(l(61));if(n=i.__html,n!=null){if(o.children!=null)throw Error(l(60));(u!=null?u.__html:void 0)!==n&&(e.innerHTML=n)}}break;case"children":if(typeof i=="string")si(e,i);else if(typeof i=="number"||typeof i=="bigint")si(e,""+i);else return;break;case"onScroll":i!=null&&he("scroll",e);return;case"onScrollEnd":i!=null&&he("scrollend",e);return;case"onClick":i!=null&&(e.onclick=ln);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Qh.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(o=n.endsWith("Capture"),u=n.slice(2,o?n.length-7:void 0),t=e[mt]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(u,t,o),typeof i=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(u,i,o);break e}pe=!0,n in e?e[n]=i:i===!0?e.setAttribute(n,""):ks(e,n,i)}return}pe=!0}function rt(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":he("error",e),he("load",e);var i=!1,o=!1,u;for(u in n)if(n.hasOwnProperty(u)){var f=n[u];if(f!=null)switch(u){case"src":i=!0;break;case"srcSet":o=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(l(137,t));default:Oe(e,t,u,f,n,null)}}o&&Oe(e,t,"srcSet",n.srcSet,n,null),i&&Oe(e,t,"src",n.src,n,null);return;case"input":he("invalid",e);var y=u=f=o=null,_=null,R=null;for(i in n)if(n.hasOwnProperty(i)){var N=n[i];if(N!=null)switch(i){case"name":o=N;break;case"type":f=N;break;case"checked":_=N;break;case"defaultChecked":R=N;break;case"value":u=N;break;case"defaultValue":y=N;break;case"children":case"dangerouslySetInnerHTML":if(N!=null)throw Error(l(137,t));break;default:Oe(e,t,i,N,n,null)}}nd(e,u,y,_,R,f,o,!1);return;case"select":he("invalid",e),i=f=u=null;for(o in n)if(n.hasOwnProperty(o)&&(y=n[o],y!=null))switch(o){case"value":u=y;break;case"defaultValue":f=y;break;case"multiple":i=y;default:Oe(e,t,o,y,n,null)}t=u,n=f,e.multiple=!!i,t!=null?ri(e,!!i,t,!1):n!=null&&ri(e,!!i,n,!0);return;case"textarea":he("invalid",e),u=o=i=null;for(f in n)if(n.hasOwnProperty(f)&&(y=n[f],y!=null))switch(f){case"value":i=y;break;case"defaultValue":o=y;break;case"children":u=y;break;case"dangerouslySetInnerHTML":if(y!=null)throw Error(l(91));break;default:Oe(e,t,f,y,n,null)}id(e,i,o,u);return;case"option":for(_ in n)if(n.hasOwnProperty(_)&&(i=n[_],i!=null))switch(_){case"selected":e.selected=i&&typeof i!="function"&&typeof i!="symbol";break;default:Oe(e,t,_,i,n,null)}return;case"dialog":he("beforetoggle",e),he("toggle",e),he("cancel",e),he("close",e);break;case"iframe":case"object":he("load",e);break;case"video":case"audio":for(i=0;i<Vr.length;i++)he(Vr[i],e);break;case"image":he("error",e),he("load",e);break;case"details":he("toggle",e);break;case"embed":case"source":case"link":he("error",e),he("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(R in n)if(n.hasOwnProperty(R)&&(i=n[R],i!=null))switch(R){case"children":case"dangerouslySetInnerHTML":throw Error(l(137,t));default:Oe(e,t,R,i,n,null)}return;default:if(Mo(t)){for(N in n)n.hasOwnProperty(N)&&(i=n[N],i!==void 0&&Dc(e,t,N,i,n,void 0));return}}for(y in n)n.hasOwnProperty(y)&&(i=n[y],i!=null&&Oe(e,t,y,i,n,null))}var Yp={};function Xp(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var o=null,u=null,f=null,y=null,_=null,R=null,N=null;for(k in n){var z=n[k];if(n.hasOwnProperty(k)&&z!=null)switch(k){case"checked":break;case"value":break;case"defaultValue":_=z;default:i.hasOwnProperty(k)||Oe(e,t,k,null,i,z)}}for(var A in i){var k=i[A];if(z=n[A],i.hasOwnProperty(A)&&(k!=null||z!=null))switch(A){case"type":k!==z&&(pe=!0),u=k;break;case"name":k!==z&&(pe=!0),o=k;break;case"checked":k!==z&&(pe=!0),R=k;break;case"defaultChecked":k!==z&&(pe=!0),N=k;break;case"value":k!==z&&(pe=!0),f=k;break;case"defaultValue":k!==z&&(pe=!0),y=k;break;case"children":case"dangerouslySetInnerHTML":if(k!=null)throw Error(l(137,t));break;default:k!==z&&Oe(e,t,A,k,i,z)}}Do(e,f,y,_,R,N,u,o);return;case"select":k=f=y=A=null;for(u in n)if(_=n[u],n.hasOwnProperty(u)&&_!=null)switch(u){case"value":break;case"multiple":k=_;default:i.hasOwnProperty(u)||Oe(e,t,u,null,i,_)}for(o in i)if(u=i[o],_=n[o],i.hasOwnProperty(o)&&(u!=null||_!=null))switch(o){case"value":u!==_&&(pe=!0),A=u;break;case"defaultValue":u!==_&&(pe=!0),y=u;break;case"multiple":u!==_&&(pe=!0),f=u;default:u!==_&&Oe(e,t,o,u,i,_)}t=y,n=f,i=k,A!=null?ri(e,!!n,A,!1):!!i!=!!n&&(t!=null?ri(e,!!n,t,!0):ri(e,!!n,n?[]:"",!1));return;case"textarea":k=A=null;for(y in n)if(o=n[y],n.hasOwnProperty(y)&&o!=null&&!i.hasOwnProperty(y))switch(y){case"value":break;case"children":break;default:Oe(e,t,y,null,i,o)}for(f in i)if(o=i[f],u=n[f],i.hasOwnProperty(f)&&(o!=null||u!=null))switch(f){case"value":o!==u&&(pe=!0),A=o;break;case"defaultValue":o!==u&&(pe=!0),k=o;break;case"children":break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(l(91));break;default:o!==u&&Oe(e,t,f,o,i,u)}ad(e,A,k);return;case"option":for(var G in n)if(A=n[G],n.hasOwnProperty(G)&&A!=null&&!i.hasOwnProperty(G))switch(G){case"selected":e.selected=!1;break;default:Oe(e,t,G,null,i,A)}for(_ in i)if(A=i[_],k=n[_],i.hasOwnProperty(_)&&A!==k&&(A!=null||k!=null))switch(_){case"selected":A!==k&&(pe=!0),e.selected=A&&typeof A!="function"&&typeof A!="symbol";break;default:Oe(e,t,_,A,i,k)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Y in n)A=n[Y],n.hasOwnProperty(Y)&&A!=null&&!i.hasOwnProperty(Y)&&Oe(e,t,Y,null,i,A);for(R in i)if(A=i[R],k=n[R],i.hasOwnProperty(R)&&A!==k&&(A!=null||k!=null))switch(R){case"children":case"dangerouslySetInnerHTML":if(A!=null)throw Error(l(137,t));break;default:Oe(e,t,R,A,i,k)}return;default:if(Mo(t)){for(var oe in n)A=n[oe],n.hasOwnProperty(oe)&&A!==void 0&&!i.hasOwnProperty(oe)&&Dc(e,t,oe,void 0,i,A);for(N in i)A=i[N],k=n[N],!i.hasOwnProperty(N)||A===k||A===void 0&&k===void 0||Dc(e,t,N,A,i,k);return}}for(var O in n)A=n[O],n.hasOwnProperty(O)&&A!=null&&!i.hasOwnProperty(O)&&Oe(e,t,O,null,i,A);for(z in i)A=i[z],k=n[z],!i.hasOwnProperty(z)||A===k||A==null&&k==null||Oe(e,t,z,A,i,k)}function fv(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Jp(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var o=n[i],u=o.transferSize,f=o.initiatorType,y=o.duration;if(u&&y&&fv(f)){for(f=0,y=o.responseEnd,i+=1;i<n.length;i++){var _=n[i],R=_.startTime;if(R>y)break;var N=_.transferSize,z=_.initiatorType;N&&fv(z)&&(_=_.responseEnd,f+=N*(_<y?1:(y-R)/(_-R)))}if(--i,t+=8*(u+f)/(o.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Uc=null,Mc=null;function Kr(e){return e.nodeType===9?e:e.ownerDocument}function gv(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function vv(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function mv(e,t,n,i){return n=Kr(n).createElement(e),n[et]=i,n[mt]=t,rt(n,e,t),Xe(n),n}function zc(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Bc=null;function Qp(){var e=window.event;return e&&e.type==="popstate"?e===Bc?!1:(Bc=e,!0):(Bc=null,!1)}var Lc=typeof setTimeout=="function"?setTimeout:void 0,Zp=typeof clearTimeout=="function"?clearTimeout:void 0,yv=typeof Promise=="function"?Promise:void 0,pv=typeof requestAnimationFrame=="function"?requestAnimationFrame:Lc,Fp=typeof queueMicrotask=="function"?queueMicrotask:typeof yv<"u"?function(e){return yv.resolve(null).then(e).catch(Wp)}:Lc;function Wp(e){setTimeout(function(){throw e})}function ga(e){return e==="head"}function bv(e,t){var n=t,i=0;do{var o=n.nextSibling;if(e.removeChild(n),o&&o.nodeType===8)if(n=o.data,n==="/$"||n==="/&"){if(i===0){e.removeChild(o),Pi(t);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")Kc(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Kc(n);for(var u=n.firstChild;u;){var f=u.nextSibling,y=u.nodeName;u[cr]||y==="SCRIPT"||y==="STYLE"||y==="LINK"&&u.rel.toLowerCase()==="stylesheet"||n.removeChild(u),u=f}}else n==="body"&&Kc(e.ownerDocument.body);n=o}while(n);Pi(t)}function _v(e,t){var n=e;e=0;do{var i=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=i}while(n)}function wv(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var i=1;else for(var o=i=0;o<t.length;o++){var u=t[o];0<u.width&&0<u.height&&i++}i===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function Sv(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function eb(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Hc(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return eb(t,n,e)}function tb(e){return e.documentElement.clientHeight}function nb(e){this.addEventListener("load",e),this.addEventListener("error",e)}function ab(e,t,n,i,o,u,f,y,_){var R=t.nodeType===9?t:t.ownerDocument;try{var N=R.startViewTransition({update:function(){var A=R.defaultView,k=A.navigation&&A.navigation.transition,G=R.fonts.status;i();var Y=[];if(G==="loaded"&&(tb(R),R.fonts.status==="loading"&&Y.push(R.fonts.ready)),G=Y.length,e!==null)for(var oe=e.suspenseyImages,O=0,S=0;S<oe.length;S++){var x=oe[S];if(!x.complete){var M=x.getBoundingClientRect();if(0<M.bottom&&0<M.right&&M.top<A.innerHeight&&M.left<A.innerWidth){if(O+=Pv(x),O>Il){Y.length=G;break}x=new Promise(nb.bind(x)),Y.push(x)}}}if(0<Y.length)return A=Promise.race([Promise.all(Y),new Promise(function(K){return setTimeout(K,500)})]).then(o,o),(k?Promise.allSettled([k.finished,A]):A).then(u,u);if(o(),k)return k.finished.then(u,u);u()},types:n});R.__reactViewTransition=N;var z=[];return N.ready.then(function(){for(var A=R.documentElement.getAnimations({subtree:!0}),k=0;k<A.length;k++){var G=A[k],Y=G.effect,oe=Y.pseudoElement;if(oe!=null&&oe.startsWith("::view-transition")){z.push(G),G=Y.getKeyframes();for(var O=oe=void 0,S=!0,x=0;x<G.length;x++){var M=G[x],K=M.width;if(oe===void 0)oe=K;else if(oe!==K){S=!1;break}if(K=M.height,O===void 0)O=K;else if(O!==K){S=!1;break}delete M.width,delete M.height,M.transform==="none"&&delete M.transform}S&&oe!==void 0&&O!==void 0&&(Y.setKeyframes(G),S=getComputedStyle(Y.target,Y.pseudoElement),S.width!==oe||S.height!==O)&&(S=G[0],S.width=oe,S.height=O,S=G[G.length-1],S.width=oe,S.height=O,Y.setKeyframes(G))}}f()},function(A){R.__reactViewTransition===N&&(R.__reactViewTransition=null);try{if(typeof A=="object"&&A!==null)switch(A.name){case"InvalidStateError":(A.message==="View transition was skipped because document visibility state is hidden."||A.message==="Skipping view transition because document visibility state has become hidden."||A.message==="Skipping view transition because viewport size changed."||A.message==="Transition was aborted because of invalid state")&&(A=null)}A!==null&&_(A)}finally{i(),o(),f()}}),N.finished.finally(function(){for(var A=0;A<z.length;A++)z[A].cancel();R.__reactViewTransition===N&&(R.__reactViewTransition=null),y()}),N}catch{return i(),o(),f(),null}}function $a(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}$a.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:$({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},$a.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),i=[],o=0;o<n.length;o++){var u=n[o].effect;u!==null&&u.target===e&&u.pseudoElement===t&&i.push(n[o])}return i},$a.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Tv(e){return{name:e,group:new $a("group",e),imagePair:new $a("image-pair",e),old:new $a("old",e),new:new $a("new",e)}}function zt(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}zt.prototype.addEventListener=function(e,t,n){var i=null,o=null;if(!(n!=null&&typeof n!="boolean"&&(i=n.signal||null,i!==null&&i.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(Av(u,e,t,n)===-1){var f=this,y=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(y=function(_){f.removeEventListener(e,t,n),typeof t=="function"?t.call(this,_):t.handleEvent(_)}),i!==null&&(o=f.removeEventListener.bind(f,e,t,n),i.addEventListener("abort",o,{once:!0}),o=i.removeEventListener.bind(i,"abort",o)),i=Bi(n),u.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:y,cleanup:o}),b(this._fragmentFiber.child,!1,ib,e,y,i)}this._eventListeners=u}};function ib(e,t,n,i){return D(e).addEventListener(t,n,i),!1}zt.prototype.removeEventListener=function(e,t,n){var i=this._eventListeners;if(i!==null&&(t=Av(i,e,t,n),t!==-1)){var o=i[t];n=o.attachedListener;var u=o.cleanup;o=Bi(o.optionsOrUseCapture),b(this._fragmentFiber.child,!1,rb,e,n,o),i.splice(t,1),u!==null&&u()}};function rb(e,t,n,i){return D(e).removeEventListener(t,n,i),!1}function Bi(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Ev(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Av(e,t,n,i){if(e.length===0)return-1;i=Ev(i);for(var o=0;o<e.length;o++){var u=e[o];if(u.type===t&&u.listener===n&&Ev(u.optionsOrUseCapture)===i)return o}return-1}zt.prototype.dispatchEvent=function(e){var t=w(this._fragmentFiber);if(t===null)return!0;t=D(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var i=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var o=0;o<n.length;o++){var u=n[o];i.addEventListener(u.type,u.attachedListener,Bi(u.optionsOrUseCapture))}if(t.appendChild(i),e=i.dispatchEvent(e),n)for(o=0;o<n.length;o++)u=n[o],i.removeEventListener(u.type,u.attachedListener,Bi(u.optionsOrUseCapture));return t.removeChild(i),e}return t.dispatchEvent(e)},zt.prototype.focus=function(e){b(this._fragmentFiber.child,!0,Ov,e,void 0,void 0)};function Ov(e,t){return e.tag===6?!1:(e=D(e),yb(e,t))}zt.prototype.focusLast=function(e){var t=[];b(this._fragmentFiber.child,!0,qc,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Ov(t[n],e);n--);};function qc(e,t){return t.push(e),!1}zt.prototype.blur=function(){var e=w(this._fragmentFiber);e!==null&&(e=D(e),e=Kr(e).activeElement,e!==null&&b(this._fragmentFiber.child,!1,sb,e,void 0,void 0))};function sb(e,t){return e.tag===6?!1:(e=D(e),e===t||e.contains(t)?(t.blur(),!0):!1)}zt.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),b(this._fragmentFiber.child,!1,lb,e,void 0,void 0)};function lb(e,t){return e.tag===6||(e=D(e),t.observe(e)),!1}zt.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),b(this._fragmentFiber.child,!1,ob,e,void 0,void 0);for(var n=t=0;n<en.length;n++){var i=en[n];i.fragmentInstance===this&&i.observer===e?e.unobserve(i.instance):en[t++]=i}en.length=t}};function ob(e,t){return e.tag===6||(e=D(e),t.unobserve(e)),!1}var en=[],Ic=!1;function ub(e,t,n){en.push({fragmentInstance:e,observer:t,instance:n}),Ic||(Ic=!0,pb(function(){Ic=!1;var i=en;en=[];for(var o=0;o<i.length;o++){var u=i[o];u.observer.unobserve(u.instance)}}))}zt.prototype.getClientRects=function(){var e=[];return b(this._fragmentFiber.child,!1,cb,e,void 0,void 0),e};function cb(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=D(e),t.push.apply(t,e.getClientRects());return!1}zt.prototype.getRootNode=function(e){var t=w(this._fragmentFiber);return t===null?this:D(t).getRootNode(e)},zt.prototype.compareDocumentPosition=function(e){var t=w(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];b(this._fragmentFiber.child,!1,qc,n,void 0,void 0);var i=D(t);if(n.length===0){if(n=i,T(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var o=i=n.compareDocumentPosition(e);return n===e?o=Node.DOCUMENT_POSITION_CONTAINS:i&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=j(t)[1],n===null?o=Node.DOCUMENT_POSITION_PRECEDING:(e=D(n).compareDocumentPosition(e),o=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),o|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=D(n[0]),o=D(n[n.length-1]);var u=T(this._fragmentFiber)?t.parentElement:i;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;i=u.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(o)&Node.DOCUMENT_POSITION_CONTAINED_BY;var f=t.compareDocumentPosition(e),y=o.compareDocumentPosition(e),_=f&Node.DOCUMENT_POSITION_CONTAINED_BY||y&Node.DOCUMENT_POSITION_CONTAINED_BY;return y=i&&u&&f&Node.DOCUMENT_POSITION_FOLLOWING&&y&Node.DOCUMENT_POSITION_PRECEDING,t=i&&t===e||u&&o===e||_||y?Node.DOCUMENT_POSITION_CONTAINED_BY:!i&&t===e||!u&&o===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:f,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||hb(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function hb(e,t,n,i,o){var u=Ea(o);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!u)e:{for(;u!==null;){if(u.tag===7&&(u===t||u.alternate===t)){n=!0;break e}u=u.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=o.ownerDocument,o===u||o===u.documentElement||o===u.body;e:{for(u=t,t=w(t);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==t&&u.alternate!==t)){u=!0;break e}u=u.return}u=!1}return u}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!u)&&!(t=u===n)&&(t=F(n,u,Te),t===null?t=!1:(b(t,!0,H,u,n),u=L,L=null,t=u!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!u)&&!(t=u===i)&&(t=F(i,u,Te),t===null?t=!1:(b(t,!0,ne,u,i),u=L,I=L=null,t=u!==null)),t):!1}function Rv(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}zt.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(l(566));var t=[];b(this._fragmentFiber.child,!1,qc,t,void 0,void 0);var n=e!==!1;if(t.length===0){var i=j(this._fragmentFiber);if(i=n?i[1]||i[0]||w(this._fragmentFiber):i[0]||i[1],i===null)return;if(i.tag===6){e=D(i),Rv(e,n);return}if(i=D(i),i.nodeType!==9){if(i.nodeType===11){n="host"in i?i.host:null,n!==null&&n.scrollIntoView(e);return}i.scrollIntoView(e)}}for(i=n?t.length-1:0;i!==(n?-1:t.length);){var o=t[i];o.tag===6?(o=D(o),Rv(o,n)):D(o).scrollIntoView(e),i+=n?-1:1}};function db(e,t){return e=D(e),Cv(e,t),!1}function Cv(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function xv(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var o=n[i];e.addEventListener(o.type,o.attachedListener,Bi(o.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(u){for(var f=0,y=0;y<en.length;y++){var _=en[y];(_.fragmentInstance!==t||_.observer!==u||_.instance!==e)&&(en[f++]=_)}en.length=f,u.observe(e)}),Cv(e,t))}function fb(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var o=n[i];e.removeEventListener(o.type,o.attachedListener,Bi(o.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(u){typeof u.rootMargin=="string"?ub(t,u,e):u.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Gc(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Gc(n),xs(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function gb(e,t,n,i){for(;e.nodeType===1;){var o=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[cr])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(u=e.getAttribute("rel"),u==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(u!==o.rel||e.getAttribute("href")!==(o.href==null||o.href===""?null:o.href)||e.getAttribute("crossorigin")!==(o.crossOrigin==null?null:o.crossOrigin)||e.getAttribute("title")!==(o.title==null?null:o.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(u=e.getAttribute("src"),(u!==(o.src==null?null:o.src)||e.getAttribute("type")!==(o.type==null?null:o.type)||e.getAttribute("crossorigin")!==(o.crossOrigin==null?null:o.crossOrigin))&&u&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var u=o.name==null?null:""+o.name;if(o.type==="hidden"&&e.getAttribute("name")===u)return e}else return e;if(e=$t(e.nextSibling),e===null)break}return null}function vb(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=$t(e.nextSibling),e===null))return null;return e}function kv(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=$t(e.nextSibling),e===null))return null;return e}function Pc(e){return e.data==="$?"||e.data==="$~"}function Vc(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function mb(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function $t(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var $c=null;function Nv(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return $t(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function jv(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function yb(e,t){function n(){i=!0}if(e.ownerDocument.activeElement===e)return!0;var i=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return i}function pb(e){pv(function(){pv(function(t){return e(t)})})}function Dv(e,t,n){switch(t=Kr(n),e){case"html":if(e=t.documentElement,!e)throw Error(l(452));return e;case"head":if(e=t.head,!e)throw Error(l(453));return e;case"body":if(e=t.body,!e)throw Error(l(454));return e;default:throw Error(l(451))}}function Uv(e,t,n){for(var i in n){var o=n[i];n.hasOwnProperty(i)&&o!=null&&Oe(e,t,i,null,Yp,o)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===ln&&(e.onclick=null),xs(e)}function Kc(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);xs(e)}var Kt=new Map,Mv=new Set;function Yr(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Bn=ie.d;ie.d={f:bb,r:_b,D:wb,C:Sb,L:Tb,m:Eb,X:Ob,S:Ab,M:Rb};function bb(){var e=Bn.f(),t=jl();return e||t}function _b(e){var t=ni(e);t!==null&&t.tag===5&&t.type==="form"?Bf(t):Bn.r(e)}var Li=typeof document>"u"?null:document;function zv(e,t,n){var i=Li;if(i&&typeof t=="string"&&t){var o=Lt(t);o='link[rel="'+e+'"][href="'+o+'"]',typeof n=="string"&&(o+='[crossorigin="'+n+'"]'),Mv.has(o)||(Mv.add(o),e={rel:e,crossOrigin:n,href:t},i.querySelector(o)===null&&(t=i.createElement("link"),rt(t,"link",e),Xe(t),i.head.appendChild(t)))}}function wb(e){Bn.D(e),zv("dns-prefetch",e,null)}function Sb(e,t){Bn.C(e,t),zv("preconnect",e,t)}function Tb(e,t,n){Bn.L(e,t,n);var i=Li;if(i&&e&&t){var o='link[rel="preload"][as="'+Lt(t)+'"]';t==="image"&&n&&n.imageSrcSet?(o+='[imagesrcset="'+Lt(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(o+='[imagesizes="'+Lt(n.imageSizes)+'"]')):o+='[href="'+Lt(e)+'"]';var u=o;switch(t){case"style":u=Hi(e);break;case"script":u=qi(e)}if(!(Kt.has(u)||(e=$({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Kt.set(u,e),i.querySelector(o)!==null||t==="style"&&i.querySelector(Xr(u))||t==="script"&&i.querySelector(Jr(u))))){var f=i.createElement("link");rt(f,"link",e),t==="style"&&(f[Cs]=!0,f.onload=f.onerror=function(){Xh(f)}),Xe(f),i.head.appendChild(f)}}}function Eb(e,t){Bn.m(e,t);var n=Li;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",o='link[rel="modulepreload"][as="'+Lt(i)+'"][href="'+Lt(e)+'"]',u=o;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=qi(e)}if(!Kt.has(u)&&(e=$({rel:"modulepreload",href:e},t),Kt.set(u,e),n.querySelector(o)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Jr(u)))return}i=n.createElement("link"),rt(i,"link",e),Xe(i),n.head.appendChild(i)}}}function Ab(e,t,n){Bn.S(e,t,n);var i=Li;if(i&&e){var o=ai(i).hoistableStyles,u=Hi(e);t=t||"default";var f=o.get(u);if(!f){var y={loading:0,preload:null};if(f=i.querySelector(Xr(u)))y.loading=5;else{e=$({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Kt.get(u))&&Yc(e,n);var _=f=i.createElement("link");Xe(_),rt(_,"link",e),_._p=new Promise(function(R,N){_.onload=R,_.onerror=N}),_.addEventListener("load",function(){y.loading|=1}),_.addEventListener("error",function(){y.loading|=2}),y.loading|=4,Hl(f,t,i)}f={type:"stylesheet",instance:f,count:1,state:y},o.set(u,f)}}}function Ob(e,t){Bn.X(e,t);var n=Li;if(n&&e){var i=ai(n).hoistableScripts,o=qi(e),u=i.get(o);u||(u=n.querySelector(Jr(o)),u||(e=$({src:e,async:!0},t),(t=Kt.get(o))&&Xc(e,t),u=n.createElement("script"),Xe(u),rt(u,"link",e),n.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},i.set(o,u))}}function Rb(e,t){Bn.M(e,t);var n=Li;if(n&&e){var i=ai(n).hoistableScripts,o=qi(e),u=i.get(o);u||(u=n.querySelector(Jr(o)),u||(e=$({src:e,async:!0,type:"module"},t),(t=Kt.get(o))&&Xc(e,t),u=n.createElement("script"),Xe(u),rt(u,"link",e),n.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},i.set(o,u))}}function Bv(e,t,n,i){var o=(o=$n.current)?Yr(o):null;if(!o)throw Error(l(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=Hi(n.href),t=ai(o).hoistableStyles,i=t.get(n),i||(i={type:"style",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Hi(n.href);var u=ai(o).hoistableStyles,f=u.get(e);if(f||(o=o.ownerDocument||o,f={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(e,f),(u=o.querySelector(Xr(e)))?u._p||(f.instance=u,f.state.loading=5):(u=Kt.get(e),u||(u={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Kt.set(e,u)),Cb(o,e,u,f.state))),t&&i===null)throw Error(l(528,""));return f}if(t&&i!==null)throw Error(l(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=qi(n),t=ai(o).hoistableScripts,i=t.get(n),i||(i={type:"script",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(l(444,e))}}function Hi(e){return'href="'+Lt(e)+'"'}function Xr(e){return'link[rel="stylesheet"]['+e+"]"}function Lv(e){return $({},e,{"data-precedence":e.precedence,precedence:null})}function Cb(e,t,n,i){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Cs]!==!0){i.loading=1;return}}else t=e.createElement("link"),t[Cs]=!0,t.onload=t.onerror=Xh.bind(null,t),rt(t,"link",n),Xe(t),e.head.appendChild(t);i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2})}function qi(e){return'[src="'+Lt(e)+'"]'}function Jr(e){return"script[async]"+e}function Hv(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+Lt(n.href)+'"]');if(i)return t.instance=i,Xe(i),i;var o=$({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),Xe(i),rt(i,"style",o),Hl(i,n.precedence,e),t.instance=i;case"stylesheet":o=Hi(n.href);var u=e.querySelector(Xr(o));if(u)return t.state.loading|=4,t.instance=u,Xe(u),u;i=Lv(n),(o=Kt.get(o))&&Yc(i,o),u=(e.ownerDocument||e).createElement("link"),Xe(u);var f=u;return f._p=new Promise(function(y,_){f.onload=y,f.onerror=_}),rt(u,"link",i),t.state.loading|=4,Hl(u,n.precedence,e),t.instance=u;case"script":return u=qi(n.src),(o=e.querySelector(Jr(u)))?(t.instance=o,Xe(o),o):(i=n,(o=Kt.get(u))&&(i=$({},n),Xc(i,o)),e=e.ownerDocument||e,o=e.createElement("script"),Xe(o),rt(o,"link",i),e.head.appendChild(o),t.instance=o);case"void":return null;default:throw Error(l(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,Hl(i,n.precedence,e));return t.instance}function Hl(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),o=i.length?i[i.length-1]:null,u=o,f=0;f<i.length;f++){var y=i[f];if(y.dataset.precedence===t)u=y;else if(u!==o)break}u?u.parentNode.insertBefore(e,u.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Yc(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Xc(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var ql=null;function qv(e,t,n){if(ql===null){var i=new Map,o=ql=new Map;o.set(n,i)}else o=ql,i=o.get(n),i||(i=new Map,o.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),o=0;o<n.length;o++){var u=n[o];if(!(u[cr]||u[et]||e==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var f=u.getAttribute(t)||"";f=e+f;var y=i.get(f);y?y.push(u):i.set(f,[u])}}return i}function Jc(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function xb(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Iv(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function Gv(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Pv(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Vv(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=Pv(t),e.suspenseyImages.push(t)),e=jb.bind(e),t.decode().then(e,e))}function kb(e,t,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var o=Hi(i.href),u=t.querySelector(Xr(o));if(u){t=u._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Qr.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=u,Xe(u);return}u=t.ownerDocument||t,i=Lv(i),(o=Kt.get(o))&&Yc(i,o),u=u.createElement("link"),Xe(u);var f=u;f._p=new Promise(function(y,_){f.onload=y,f.onerror=_}),rt(u,"link",i),n.instance=u}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=Qr.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Il=0;function Nb(e,t){return e.stylesheets&&e.count===0&&Pl(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var i=setTimeout(function(){if(e.stylesheets&&Pl(e,e.stylesheets),e.unsuspend){var u=e.unsuspend;e.unsuspend=null,u()}},6e4+t);0<e.imgBytes&&Il===0&&(Il=62500*Jp());var o=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Pl(e,e.stylesheets),e.unsuspend)){var u=e.unsuspend;e.unsuspend=null,u()}},(e.imgBytes>Il?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(o)}}:null}function $v(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Pl(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Qr(){this.count--,$v(this)}function jb(){this.imgCount--,$v(this)}var Gl=null;function Pl(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Gl=new Map,t.forEach(Db,e),Gl=null,Qr.call(e))}function Db(e,t){if(!(t.state.loading&4)){var n=Gl.get(e);if(n)var i=n.get(null);else{n=new Map,Gl.set(e,n);for(var o=e.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<o.length;u++){var f=o[u];(f.nodeName==="LINK"||f.getAttribute("media")!=="not all")&&(n.set(f.dataset.precedence,f),i=f)}i&&n.set(null,i)}o=t.instance,f=o.getAttribute("data-precedence"),u=n.get(f)||i,u===i&&n.set(null,o),n.set(f,o),this.count++,i=Qr.bind(this),o.addEventListener("load",i),o.addEventListener("error",i),u?u.parentNode.insertBefore(o,u.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(o,e.firstChild)),t.state.loading|=4}}var Ii={$$typeof:Ye,Provider:null,Consumer:null,_currentValue:Sn,_currentValue2:Sn,_threadCount:0};function Ub(e,t,n,i,o,u,f,y,_){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=xo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=xo(0),this.hiddenUpdates=xo(null),this.identifierPrefix=i,this.onUncaughtError=o,this.onCaughtError=u,this.onRecoverableError=f,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=_,this.transitionTypes=null,this.incompleteTransitions=new Map}function Kv(e,t,n,i,o,u,f,y,_,R,N,z){return e=new Ub(e,t,n,f,_,R,N,z,y),t=1,u===!0&&(t|=24),u=yt(3,null,null,t),e.current=u,u.stateNode=e,t=cu(),t.refCount++,e.pooledCache=t,t.refCount++,u.memoizedState={element:i,isDehydrated:n,cache:t},gu(u),e}function Yv(e){return e?(e=fi,e):fi}function Xv(e,t,n,i,o,u){o=Yv(o),i.context===null?i.context=o:i.pendingContext=o,i=na(t),i.payload={element:n},u=u===void 0?null:u,u!==null&&(i.callback=u),n=aa(e,i,t),n!==null&&(wt(n,e,t),Rr(n,e,t))}function Jv(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Qc(e,t){Jv(e,t),(e=e.alternate)&&Jv(e,t)}function Qv(e){if(e.tag===13||e.tag===31){var t=Ca(e,67108864);t!==null&&wt(t,e,67108864),Qc(e,67108864)}}function Zv(e){if(e.tag===13||e.tag===31){var t=Mt();t=ko(t);var n=Ca(e,t);n!==null&&wt(n,e,t),Qc(e,t)}}var Gi=!0;function Mb(e,t,n,i){var o=X.T;X.T=null;var u=ie.p;try{ie.p=2,Zc(e,t,n,i)}finally{ie.p=u,X.T=o}}function zb(e,t,n,i){var o=X.T;X.T=null;var u=ie.p;try{ie.p=8,Zc(e,t,n,i)}finally{ie.p=u,X.T=o}}function Zc(e,t,n,i){if(Gi){var o=Fc(i);if(o===null)jc(e,t,i,Vl,n),Wv(e,i);else if(Lb(o,e,t,n,i))i.stopPropagation();else if(Wv(e,i),t&4&&-1<Bb.indexOf(e)){for(;o!==null;){var u=ni(o);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var f=Ta(u.pendingLanes);if(f!==0){var y=u;for(y.pendingLanes|=2,y.entangledLanes|=2;f;){var _=1<<31-Ct(f);y.entanglements[1]|=_,f&=~_}yn(u),(_e&6)===0&&(xl=Ot()+500,Pr(0))}}break;case 31:case 13:y=Ca(u,2),y!==null&&wt(y,u,2),jl(),Qc(u,2)}if(u=Fc(i),u===null&&jc(e,t,i,Vl,n),u===o)break;o=u}o!==null&&i.stopPropagation()}else jc(e,t,i,null,n)}}function Fc(e){return e=Bo(e),Wc(e)}var Vl=null;function Wc(e){if(Vl=null,e=Ea(e),e!==null){var t=h(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=d(t),e!==null)return e;e=null}else if(n===31){if(e=g(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Vl=e,null}function Fv(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Jy()){case zh:return 2;case Bh:return 8;case Ts:case Qy:return 32;case Lh:return 268435456;default:return 32}default:return 32}}var eh=!1,va=null,ma=null,ya=null,Zr=new Map,Fr=new Map,pa=[],Bb="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Wv(e,t){switch(e){case"focusin":case"focusout":va=null;break;case"dragenter":case"dragleave":ma=null;break;case"mouseover":case"mouseout":ya=null;break;case"pointerover":case"pointerout":Zr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Fr.delete(t.pointerId)}}function Wr(e,t,n,i,o,u){return e===null||e.nativeEvent!==u?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:u,targetContainers:[o]},t!==null&&(t=ni(t),t!==null&&Qv(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function Lb(e,t,n,i,o){switch(t){case"focusin":return va=Wr(va,e,t,n,i,o),!0;case"dragenter":return ma=Wr(ma,e,t,n,i,o),!0;case"mouseover":return ya=Wr(ya,e,t,n,i,o),!0;case"pointerover":var u=o.pointerId;return Zr.set(u,Wr(Zr.get(u)||null,e,t,n,i,o)),!0;case"gotpointercapture":return u=o.pointerId,Fr.set(u,Wr(Fr.get(u)||null,e,t,n,i,o)),!0}return!1}function em(e){var t=Ea(e.target);if(t!==null){var n=h(t);if(n!==null){if(t=n.tag,t===13){if(t=d(n),t!==null){e.blockedOn=t,$h(e.priority,function(){Zv(n)});return}}else if(t===31){if(t=g(n),t!==null){e.blockedOn=t,$h(e.priority,function(){Zv(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function $l(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Fc(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);zo=i,n.target.dispatchEvent(i),zo=null}else return t=ni(n),t!==null&&Qv(t),e.blockedOn=n,!1;t.shift()}return!0}function tm(e,t,n){$l(e)&&n.delete(t)}function Hb(){eh=!1,va!==null&&$l(va)&&(va=null),ma!==null&&$l(ma)&&(ma=null),ya!==null&&$l(ya)&&(ya=null),Zr.forEach(tm),Fr.forEach(tm)}function Kl(e,t){e.blockedOn===t&&(e.blockedOn=null,eh||(eh=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,Hb)))}var Yl=null;function nm(e){Yl!==e&&(Yl=e,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){Yl===e&&(Yl=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],o=e[t+2];if(typeof i!="function"){if(Wc(i||n)===null)continue;break}var u=ni(n);u!==null&&(e.splice(t,3),t-=3,Mu(u,{pending:!0,data:o,method:n.method,action:i},i,o))}}))}function Pi(e){function t(_){return Kl(_,e)}va!==null&&Kl(va,e),ma!==null&&Kl(ma,e),ya!==null&&Kl(ya,e),Zr.forEach(t),Fr.forEach(t);for(var n=0;n<pa.length;n++){var i=pa[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<pa.length&&(n=pa[0],n.blockedOn===null);)em(n),n.blockedOn===null&&pa.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var o=n[i],u=n[i+1],f=o[mt]||null;if(typeof u=="function")f||nm(n);else if(f){var y=null;if(u&&u.hasAttribute("formAction")){if(o=u,f=u[mt]||null)y=f.formAction;else if(Wc(o)!==null)continue}else y=f.action;typeof y=="function"?n[i+1]=y:(n.splice(i,3),i-=3),nm(n)}}}function am(){function e(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(f){return o=f})},focusReset:"manual",scroll:"manual"})}function t(){o!==null&&(o(),o=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,o=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),o!==null&&(o(),o=null)}}}function th(e){this._internalRoot=e}Xl.prototype.render=th.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(l(409));var n=t.current,i=Mt();Xv(n,i,e,t,null,null)},Xl.prototype.unmount=th.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Xv(e.current,2,null,e,null,null),jl(),t[ti]=null}};function Xl(e){this._internalRoot=e}Xl.prototype.unstable_scheduleHydration=function(e){if(e){var t=Vh();e={blockedOn:null,target:e,priority:t};for(var n=0;n<pa.length&&t!==0&&t<pa[n].priority;n++);pa.splice(n,0,e),n===0&&em(e)}};var im=a.version;if(im!=="19.3.1")throw Error(l(527,im,"19.3.1"));ie.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(l(188)):(e=Object.keys(e).join(","),Error(l(268,e)));return e=m(t),e=e!==null?p(e):null,e=e===null?null:e.stateNode,e};var qb={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:X,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Jl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jl.isDisabled&&Jl.supportsFiber)try{lr=Jl.inject(qb),Rt=Jl}catch{}}return ts.createRoot=function(e,t){if(!c(e))throw Error(l(299));var n=!1,i="",o=Yf,u=Xf,f=Jf;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(u=t.onCaughtError),t.onRecoverableError!==void 0&&(f=t.onRecoverableError)),t=Kv(e,1,!1,null,null,n,i,null,o,u,f,am),e[ti]=t.current,Nc(e),new th(t)},ts.hydrateRoot=function(e,t,n){if(!c(e))throw Error(l(299));var i=!1,o="",u=Yf,f=Xf,y=Jf,_=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(y=n.onRecoverableError),n.formState!==void 0&&(_=n.formState)),t=Kv(e,1,!0,t,n??null,i,o,_,u,f,y,am),t.context=Yv(null),n=t.current,i=Mt(),i=ko(i),o=na(i),o.callback=null,aa(n,o,i),n=i,t.current.lanes=n,ur(t,n),yn(t),e[ti]=t.current,Nc(e),new Xl(t)},ts.version="19.3.1",ts}var gm;function Qb(){if(gm)return ih.exports;gm=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(a){console.error(a)}}return r(),ih.exports=Jb(),ih.exports}var Zb=Qb();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fb=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),cy=(...r)=>r.filter((a,s,l)=>!!a&&a.trim()!==""&&l.indexOf(a)===s).join(" ").trim();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Wb={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const e_=ve.forwardRef(({color:r="currentColor",size:a=24,strokeWidth:s=2,absoluteStrokeWidth:l,className:c="",children:h,iconNode:d,...g},v)=>ve.createElement("svg",{ref:v,...Wb,width:a,height:a,stroke:r,strokeWidth:l?Number(s)*24/Number(a):s,className:cy("lucide",c),...g},[...d.map(([m,p])=>ve.createElement(m,p)),...Array.isArray(h)?h:[h]]));/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vt=(r,a)=>{const s=ve.forwardRef(({className:l,...c},h)=>ve.createElement(e_,{ref:h,iconNode:a,className:cy(`lucide-${Fb(r)}`,l),...c}));return s.displayName=`${r}`,s};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t_=[["path",{d:"m21 16-4 4-4-4",key:"f6ql7i"}],["path",{d:"M17 20V4",key:"1ejh1v"}],["path",{d:"m3 8 4-4 4 4",key:"11wl7u"}],["path",{d:"M7 4v16",key:"1glfcx"}]],n_=vt("ArrowUpDown",t_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a_=[["path",{d:"M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5",key:"1osxxc"}],["path",{d:"M16 2v4",key:"4m81vk"}],["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M3 10h5",key:"r794hk"}],["path",{d:"M17.5 17.5 16 16.3V14",key:"akvzfd"}],["circle",{cx:"16",cy:"16",r:"6",key:"qoo3c4"}]],Rh=vt("CalendarClock",a_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i_=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]],r_=vt("Calendar",i_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s_=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],hy=vt("Check",s_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l_=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Ch=vt("CircleCheck",l_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o_=[["path",{d:"M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z",key:"1tn4o7"}],["path",{d:"m6.2 5.3 3.1 3.9",key:"iuk76l"}],["path",{d:"m12.4 3.4 3.1 4",key:"6hsd6n"}],["path",{d:"M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z",key:"ltgou9"}]],u_=vt("Clapperboard",o_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c_=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M7 3v18",key:"bbkbws"}],["path",{d:"M3 7.5h4",key:"zfgn84"}],["path",{d:"M3 12h18",key:"1i2n21"}],["path",{d:"M3 16.5h4",key:"1230mu"}],["path",{d:"M17 3v18",key:"in4fa5"}],["path",{d:"M17 7.5h4",key:"myr1c1"}],["path",{d:"M17 16.5h4",key:"go4c1d"}]],os=vt("Film",c_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h_=[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}],["path",{d:"M13 8H7",key:"14i4kc"}],["path",{d:"M17 12H7",key:"16if0g"}]],d_=vt("MessageSquareText",h_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f_=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],g_=vt("RefreshCw",f_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v_=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],m_=vt("RotateCcw",v_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y_=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]],p_=vt("Save",y_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b_=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]],__=vt("Search",b_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w_=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],S_=vt("TriangleAlert",w_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T_=[["rect",{width:"20",height:"15",x:"2",y:"7",rx:"2",ry:"2",key:"10ag99"}],["polyline",{points:"17 2 12 7 7 2",key:"11pgbg"}]],us=vt("Tv",T_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E_=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],dy=vt("X",E_);function po(r,a){return`${r}-${a}`}const A_="https://api.themoviedb.org/3",fy="https://image.tmdb.org/t/p",Ql="180547",vm="420",xh="marvel_tracker_tmdb_cache_v5",mm=1e3*60*30,O_=10;let Fi=null;function gy(){return"f4cdb6dda1a293296642dd41efe7e24a".trim()}function ym(){const r=gy();return!!(r&&r!=="your_tmdb_api_key_here")}function vy(r,a="w500"){return r?r.startsWith("http://")||r.startsWith("https://")||r.startsWith("./")?r:`${fy}/${a}${r}`:null}function R_(r,a="w1280"){return r?r.startsWith("http://")||r.startsWith("https://")?r:`${fy}/${a}${r}`:null}function C_(){const r=new Date,a=r.getFullYear(),s=String(r.getMonth()+1).padStart(2,"0"),l=String(r.getDate()).padStart(2,"0");return`${a}-${s}-${l}`}function pm(r){const a=/^(\d{4})-(\d{2})-(\d{2})$/.exec(r);if(!a)return null;const s=Number(a[1]),l=Number(a[2])-1,c=Number(a[3]);return Date.UTC(s,l,c)}function my(r){if(!r)return{status:"upcoming",daysUntilRelease:null};const a=C_();if(r<=a)return{status:"released",daysUntilRelease:null};const s=pm(r),l=pm(a);if(s===null||l===null)return{status:"upcoming",daysUntilRelease:null};const c=Math.ceil((s-l)/(1e3*60*60*24));return{status:"upcoming",daysUntilRelease:Math.max(1,c)}}async function bm(r,a){const s=gy();if(!s)throw new Error("Chưa cấu hình VITE_TMDB_API_KEY trong file .env");const l=new URL(`${A_}${r}`);l.searchParams.set("api_key",s);for(const[h,d]of Object.entries(a))l.searchParams.set(h,d);const c=await fetch(l.toString());if(!c.ok)throw c.status===401?new Error("TMDB API Key không hợp lệ (401 Unauthorized). Vui lòng kiểm tra lại VITE_TMDB_API_KEY."):new Error(`Lỗi TMDB API (${c.status}): ${c.statusText}`);return await c.json()}async function Vi(r,a){const s=await bm(r,{...a,page:"1"}),l=[...s.results],c=Math.min(s.total_pages,O_);if(c>1){const h=Array.from({length:c-1},(g,v)=>v+2),d=await Promise.all(h.map(g=>bm(r,{...a,page:String(g)})));for(const g of d)l.push(...g.results)}return l}function x_(r,a,s,l){const c=new Map;for(const v of[...r,...a])c.has(v.id)||c.set(v.id,v);const h=new Map;for(const v of[...s,...l])h.has(v.id)||h.set(v.id,v);const d=new Set([...c.keys(),...h.keys()]),g=[];for(const v of d){const m=c.get(v),p=h.get(v),b=m??p;if(!b)continue;const w=((m==null?void 0:m.release_date)||(p==null?void 0:p.release_date)||"").trim()||null,T=((m==null?void 0:m.title)||"").trim()||((p==null?void 0:p.title)||"").trim()||b.original_title||"Chưa rõ tên",j=((p==null?void 0:p.title)||b.original_title||T).trim(),U=((m==null?void 0:m.overview)||"").trim()||((p==null?void 0:p.overview)||"").trim()||"",{status:D,daysUntilRelease:L}=my(w),I=(m==null?void 0:m.poster_path)??(p==null?void 0:p.poster_path)??null;!I&&!w&&(b.vote_count??0)===0||g.push({key:po("movie",v),tmdbId:v,mediaType:"movie",title:T,originalTitle:j,overview:U,posterPath:I,backdropPath:(m==null?void 0:m.backdrop_path)??(p==null?void 0:p.backdrop_path)??null,releaseDate:w,voteAverage:Number(((m==null?void 0:m.vote_average)??(p==null?void 0:p.vote_average)??0).toFixed(1)),voteCount:(m==null?void 0:m.vote_count)??(p==null?void 0:p.vote_count)??0,popularity:(m==null?void 0:m.popularity)??(p==null?void 0:p.popularity)??0,status:D,daysUntilRelease:L})}return g}function k_(r,a){const s=new Map;for(const d of r)s.has(d.id)||s.set(d.id,d);const l=new Map;for(const d of a)l.has(d.id)||l.set(d.id,d);const c=new Set([...s.keys(),...l.keys()]),h=[];for(const d of c){const g=s.get(d),v=l.get(d),m=g??v;if(!m)continue;const p=((g==null?void 0:g.first_air_date)||(v==null?void 0:v.first_air_date)||"").trim()||null,b=((g==null?void 0:g.name)||"").trim()||((v==null?void 0:v.name)||"").trim()||m.original_name||"Chưa rõ tên",w=((v==null?void 0:v.name)||m.original_name||b).trim(),T=((g==null?void 0:g.overview)||"").trim()||((v==null?void 0:v.overview)||"").trim()||"",{status:j,daysUntilRelease:U}=my(p),D=(g==null?void 0:g.poster_path)??(v==null?void 0:v.poster_path)??null;!D&&!p&&(m.vote_count??0)===0||h.push({key:po("tv",d),tmdbId:d,mediaType:"tv",title:b,originalTitle:w,overview:T,posterPath:D,backdropPath:(g==null?void 0:g.backdrop_path)??(v==null?void 0:v.backdrop_path)??null,releaseDate:p,voteAverage:Number(((g==null?void 0:g.vote_average)??(v==null?void 0:v.vote_average)??0).toFixed(1)),voteCount:(g==null?void 0:g.vote_count)??(v==null?void 0:v.vote_count)??0,popularity:(g==null?void 0:g.popularity)??(v==null?void 0:v.popularity)??0,status:j,daysUntilRelease:U})}return h}function N_(){if(Fi&&Date.now()-Fi.timestamp<mm)return Fi.items;try{const r=sessionStorage.getItem(xh);if(!r)return null;const a=JSON.parse(r);if(Date.now()-a.timestamp<mm&&Array.isArray(a.items))return Fi=a,a.items}catch{}return null}function j_(r){const a={timestamp:Date.now(),items:r};Fi=a;try{sessionStorage.setItem(xh,JSON.stringify(a))}catch{}}function D_(){Fi=null;try{sessionStorage.removeItem(xh)}catch{}}async function U_(r){if(!(r!=null&&r.forceRefresh)){const p=N_();if(p)return p}const[a,s,l,c,h,d]=await Promise.all([Vi("/discover/movie",{with_keywords:Ql,language:"vi-VN",sort_by:"primary_release_date.asc",include_adult:"false"}),Vi("/discover/movie",{with_companies:vm,language:"vi-VN",sort_by:"primary_release_date.asc",include_adult:"false"}),Vi("/discover/movie",{with_keywords:Ql,language:"en-US",sort_by:"primary_release_date.asc",include_adult:"false"}),Vi("/discover/movie",{with_companies:vm,language:"en-US",sort_by:"primary_release_date.asc",include_adult:"false"}),Vi("/discover/tv",{with_keywords:Ql,language:"vi-VN",sort_by:"first_air_date.asc",include_adult:"false"}),Vi("/discover/tv",{with_keywords:Ql,language:"en-US",sort_by:"first_air_date.asc",include_adult:"false"})]),g=x_(a,s,l,c),v=k_(h,d),_base=L_(),_ids=new Set(_base.map(x=>x.key)),_noise=/assembled|legends|making of|behind the scenes|special look|voices rising|untitled/i,_future=[...g,...v].filter(x=>!_ids.has(x.key)&&x.status==="upcoming"&&x.releaseDate&&x.releaseDate>"2026-12-06"&&Boolean(x.posterPath)&&!_noise.test(x.originalTitle)),m=[..._base,..._future];return j_(m),m}function yy(r){if(!r)return"Chưa có ngày chiếu";const a=/^(\d{4})-(\d{2})-(\d{2})$/.exec(r);return a?`${a[3]}/${a[2]}/${a[1]}`:r}function py(r){return r==="movie"?"Phim lẻ":"Series"}const M_=[{tmdbId:557,mediaType:"movie",title:"Người Nhện (2002)",originalTitle:"Spider-Man",overview:"Cậu học sinh nhút nhát Peter Parker bị một con nhện biến đổi gen cắn và nhận được siêu năng lực. Sau bi kịch mất chú Ben, cậu trở thành Người Nhện bảo vệ New York trước ác nhân Green Goblin.",posterPath:"https://cdn.marvel.com/content/1x/spider-man_lob_crd_01.webp",backdropPath:null,releaseDate:"2002-05-03",voteAverage:7.3,voteCount:19200},{tmdbId:558,mediaType:"movie",title:"Người Nhện 2",originalTitle:"Spider-Man 2",overview:"Peter Parker vật lộn cân bằng giữa cuộc sống đại học, tình yêu với Mary Jane và trách nhiệm siêu anh hùng khi tiến sĩ Otto Octavius biến thành Doctor Octopus đe dọa thành phố.",posterPath:"https://cdn.marvel.com/content/1x/spider-man2_lob_crd_01.webp",backdropPath:"https://cdn.marvel.com/content/2x/spider-man2_lob_mas_dsk_01.webp",releaseDate:"2004-06-30",voteAverage:7.3,voteCount:15200},{tmdbId:559,mediaType:"movie",title:"Người Nhện 3",originalTitle:"Spider-Man 3",overview:"Một thực thể ngoài hành tinh Symbiote bám vào bộ giáp khiến Peter Parker thay đổi tính cách, đồng thời cậu phải đối đầu cùng lúc Sandman, New Goblin và Venom.",posterPath:"https://cdn.marvel.com/content/1x/spider-man3_lob_crd_01.webp",backdropPath:null,releaseDate:"2007-05-04",voteAverage:6.4,voteCount:14100},{tmdbId:1726,mediaType:"movie",title:"Người Sắt",originalTitle:"Iron Man",overview:"Sau khi bị bắt giữ trong hang động ở Afghanistan, tỷ phú thiên tài Tony Stark chế tạo bộ giáp công nghệ cao để trốn thoát và quyết định dùng trí tuệ của mình bảo vệ thế giới.",posterPath:"/78lPtwv72eTNqFW9COBYI0dWDJa.jpg",backdropPath:"/cyecB7godJ6kNHGONFjUyVN9OX5.jpg",releaseDate:"2008-05-02",voteAverage:7.6,voteCount:26300},{tmdbId:1724,mediaType:"movie",title:"Người Khổng Lồ Xanh Phi Thường",originalTitle:"The Incredible Hulk",overview:"Nhà khoa học Bruce Banner chạy trốn khắp thế giới để tìm phương thuốc chữa trị đột biến phóng xạ gamma biến anh thành quái vật Hulk mỗi khi giận dữ.",posterPath:"/gKzYx79y0AQTL4UAk1cBQJ3nvrm.jpg",backdropPath:"/xfBnQ4mgf1jYZsscJGJjr6ce0Ar.jpg",releaseDate:"2008-06-13",voteAverage:6.2,voteCount:11700},{tmdbId:10138,mediaType:"movie",title:"Người Sắt 2",originalTitle:"Iron Man 2",overview:"Sau khi công khai thân phận Iron Man, Tony Stark phải đối mặt với áp lực từ chính phủ, độc tố từ lò phản ứng hồ quang và kẻ thù mới Whiplash.",posterPath:"/6WBeq4fCfn7AN0o21W9qNcRF2l9.jpg",backdropPath:"/7lmBufEG7P7Y1HClYK3gCxYrkgS.jpg",releaseDate:"2010-05-07",voteAverage:6.8,voteCount:20900},{tmdbId:10195,mediaType:"movie",title:"Thần Sấm",originalTitle:"Thor",overview:"Vì sự kiêu ngạo gây ra chiến tranh, vị thần sấm Thor bị vua cha Odin tước bỏ sức mạnh và đày xuống Trái Đất, nơi anh học được ý nghĩa thật sự của người anh hùng.",posterPath:"/prSfAi1xGrhLQNxVSUFh61xQ4Qy.jpg",backdropPath:"/1wOu8prvnCA34l0sV5e9R499G8M.jpg",releaseDate:"2011-05-06",voteAverage:6.8,voteCount:21100},{tmdbId:1771,mediaType:"movie",title:"Captain America: Kẻ Báo Thù Đầu Tiên",originalTitle:"Captain America: The First Avenger",overview:"Trong Thế chiến II, chàng trai nhỏ bé Steve Rogers tình nguyện tham gia thí nghiệm siêu chiến binh và trở thành biểu tượng anh hùng Captain America chống lại tổ chức HYDRA.",posterPath:"/vSNxAJTlD0r02V9sPYpOjqDZXUK.jpg",backdropPath:"/4NWWpT0jiMUak8r6jfpvG4eBgRk.jpg",releaseDate:"2011-07-22",voteAverage:7,voteCount:21400},{tmdbId:24428,mediaType:"movie",title:"Biệt Đội Siêu Anh Hùng",originalTitle:"The Avengers",overview:"Khi Loki đe dọa xâm chiếm Trái Đất bằng khối Tesseract, Nick Fury tập hợp những siêu anh hùng mạnh nhất hành tinh gồm Iron Man, Captain America, Thor, Hulk, Black Widow và Hawkeye.",posterPath:"/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg",backdropPath:"/9BBTo63ANSmhC4e6r62OJFuK2GL.jpg",releaseDate:"2012-05-04",voteAverage:7.7,voteCount:30900},{tmdbId:68721,mediaType:"movie",title:"Người Sắt 3",originalTitle:"Iron Man 3",overview:"Khi thế giới riêng bị kẻ khủng bố Mandarin phá hủy, Tony Stark phải dựa vào trí thông minh và bản lĩnh của mình mà không có bộ giáp để bảo vệ những người thân yêu.",posterPath:"/qhPtAc1TKbMPqNvcdXSOn9Bn7hZ.jpg",backdropPath:"/aFTYFqrWp4RS46Twm87l5e0ItYb.jpg",releaseDate:"2013-05-03",voteAverage:6.9,voteCount:22100},{tmdbId:76338,mediaType:"movie",title:"Thor: Thế Giới Bóng Tối",originalTitle:"Thor: The Dark World",overview:"Thor buộc phải bắt tay với người em trai đầy mưu mô Loki để ngăn chặn chủng tộc Dark Elves và thủ lĩnh Malekith nhấn chìm Cửu Giới vào bóng tối.",posterPath:"/wp6OxE4poJ4G7c0U2ZIXasTSMR7.jpg",backdropPath:"/3FweBee0x3Y7zqBXzEXflqL2t6U.jpg",releaseDate:"2013-11-08",voteAverage:6.5,voteCount:17200},{tmdbId:100402,mediaType:"movie",title:"Captain America: Chiến Binh Mùa Đông",originalTitle:"Captain America: The Winter Soldier",overview:"Steve Rogers cùng Black Widow và Falcon khám phá âm mưu đen tối ngay bên trong tổ chức S.H.I.E.L.D. đồng thời đối đầu sát thủ bí ẩn Winter Soldier.",posterPath:"/tVFRpFw3xTedgPGqxW0AOI8Qhh0.jpg",backdropPath:"/yHB0eNR8rvCpn0VdghEwBsXAC0N.jpg",releaseDate:"2014-04-04",voteAverage:7.7,voteCount:18700},{tmdbId:118340,mediaType:"movie",title:"Vệ Binh Dải Ngân Hà",originalTitle:"Guardians of the Galaxy",overview:"Nhà thám hiểm không gian Peter Quill cùng nhóm tội phạm bất đắc dĩ Rocket, Groot, Gamora và Drax phải hợp sức ngăn chặn Ronan phá hủy hành tinh Xandar.",posterPath:"/r7vmZjiyZw9rpJMQJdXpjgiCOk9.jpg",backdropPath:"/uLtVbjvS1O7gXL8lUOwsFOH4man.jpg",releaseDate:"2014-08-01",voteAverage:7.9,voteCount:28100},{tmdbId:99861,mediaType:"movie",title:"Avengers: Đế Chế Ultron",originalTitle:"Avengers: Age of Ultron",overview:"Khi Tony Stark kích hoạt chương trình trí tuệ nhân tạo bảo vệ hòa bình nhưng mất kiểm soát, nhóm Avengers phải ngăn chặn Ultron hủy diệt nhân loại.",posterPath:"/4ssDuvEDkSArWEdyBl2X5EHvYKU.jpg",backdropPath:"/6YwkGolwdOMNpbTOmLjoehlVWs5.jpg",releaseDate:"2015-05-01",voteAverage:7.3,voteCount:23e3},{tmdbId:102899,mediaType:"movie",title:"Người Kiến",originalTitle:"Ant-Man",overview:"Tên trộm siêu hạng Scott Lang được tiến sĩ Hank Pym chọn mặc bộ giáp có khả năng thu nhỏ cơ thể nhưng tăng sức mạnh phi thường để thực hiện phi vụ cứu thế giới.",posterPath:"/rQRnQfUl3kfp78nCWq8Ks04vnq1.jpg",backdropPath:"/1K3JmSNUN8WBjYtBDpls2u3ihaN.jpg",releaseDate:"2015-07-17",voteAverage:7.1,voteCount:19700},{tmdbId:271110,mediaType:"movie",title:"Captain America: Nội Chiến Siêu Anh Hùng",originalTitle:"Captain America: Civil War",overview:"Hiệp định Sokovia chia rẽ nhóm Avengers thành hai phe đối đầu do Iron Man và Captain America dẫn dắt, đẩy tình bạn của họ vào thử thách khốc liệt.",posterPath:"/rAGiXaUfPzY7CDEyNKUofk3Kw2e.jpg",backdropPath:"/wdwcOBMkt3zmPQuEMxB3FUtMio2.jpg",releaseDate:"2016-05-06",voteAverage:7.4,voteCount:22800},{tmdbId:284052,mediaType:"movie",title:"Phù Thủy Tối Thượng",originalTitle:"Doctor Strange",overview:"Sau tai nạn khiến đôi tay mất khả năng phẫu thuật, bác sĩ Stephen Strange tới Kamar-Taj và khám phá thế giới phép thuật đa chiều.",posterPath:"/uGBVj3bEbCoZbDjjl9wTxcygko1.jpg",backdropPath:"/eQN31P4IEbl6NkdftnlGY3XPAID.jpg",releaseDate:"2016-11-04",voteAverage:7.4,voteCount:22100},{tmdbId:283995,mediaType:"movie",title:"Vệ Binh Dải Ngân Hà 2",originalTitle:"Guardians of the Galaxy Vol. 2",overview:"Nhóm Vệ Binh tiếp tục hành trình bảo vệ thiên hà đồng thời khám phá bí mật về nguồn gốc thực sự của cha đẻ Peter Quill — thực thể hành tinh Ego.",posterPath:"/y4MBh0EjBlMuOzv9axM4qJlmhzz.jpg",backdropPath:"/aJn9XeesqsrSLKcHfHP4u5985hn.jpg",releaseDate:"2017-05-05",voteAverage:7.6,voteCount:21500},{tmdbId:315635,mediaType:"movie",title:"Người Nhện: Trở Về Nhà",originalTitle:"Spider-Man: Homecoming",overview:"Cậu học sinh Peter Parker dưới sự dìu dắt của Tony Stark cố gắng cân bằng cuộc sống trung học và trách nhiệm siêu anh hùng khi đối đầu ác nhân Vulture.",posterPath:"/c24sv2weTHPsmDa7jEMN0m2P3RT.jpg",backdropPath:"/fn4n6uOYcB6Uh89nbNPoU2w80RV.jpg",releaseDate:"2017-07-07",voteAverage:7.3,voteCount:21800},{tmdbId:284053,mediaType:"movie",title:"Thor: Tận Thế Ragnarok",originalTitle:"Thor: Ragnarok",overview:"Bị giam cầm ở hành tinh Sakaar mà không có búa Mjolnir, Thor phải chạy đua với thời gian để trở về Asgard ngăn chặn Hela và thảm họa Ragnarok.",posterPath:"/rzRwTcFvttcN1ZpX2xv4j3tSdJu.jpg",backdropPath:"/kaIfm5ryEOwYg8mLbq8HkPuM1Fo.jpg",releaseDate:"2017-11-03",voteAverage:7.6,voteCount:20700},{tmdbId:284054,mediaType:"movie",title:"Chiến Binh Báo Đen",originalTitle:"Black Panther",overview:"T’Challa trở về vương quốc công nghệ cao Wakanda để kế vị ngai vàng nhưng phải đối mặt với kẻ thách thức Killmonger và bí mật quá khứ của hoàng gia.",posterPath:"/uxzzxijgPIY7slzFvMotPv8wjKA.jpg",backdropPath:"/b6ZJZHUdMEFECvGiDpJjlfUWela.jpg",releaseDate:"2018-02-16",voteAverage:7.4,voteCount:22200},{tmdbId:299536,mediaType:"movie",title:"Avengers: Cuộc Chiến Vô Cực",originalTitle:"Avengers: Infinity War",overview:"Biệt đội Avengers cùng các đồng minh phải liều mình ngăn chặn bạo chúa Thanos thu thập đủ 6 Viên Đá Vô Cực nhằm xóa sổ một nửa sự sống trong vũ trụ.",posterPath:"/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg",backdropPath:"/mDfJG3LC3Dqb67AZ52x3Z0jU0uB.jpg",releaseDate:"2018-04-27",voteAverage:8.2,voteCount:29800},{tmdbId:363088,mediaType:"movie",title:"Người Kiến và Chiến Binh Ong",originalTitle:"Ant-Man and the Wasp",overview:"Trong thời gian bị quản thúc tại gia, Scott Lang tái hợp Hope van Dyne và tiến sĩ Hank Pym để thực hiện sứ mệnh giải cứu Janet van Dyne khỏi Lượng Tử Giới.",posterPath:"/cFQEO687n1K6umXbInzocxcnAQz.jpg",backdropPath:"/6P3c80EOm7BodndGBUAJHHsHKrp.jpg",releaseDate:"2018-07-06",voteAverage:6.9,voteCount:13200},{tmdbId:299537,mediaType:"movie",title:"Đại Úy Marvel",originalTitle:"Captain Marvel",overview:"Nữ phi công Carol Danvers trở thành một trong những siêu anh hùng hùng mạnh nhất vũ trụ khi Trái Đất bị cuốn vào cuộc chiến giữa hai chủng tộc ngoài hành tinh Kree và Skrull.",posterPath:"/AtsgWhDnHTq68L0lLsUrCnM7TjG.jpg",backdropPath:"/w2PMyoyLU22YvrGK3smVM9fW1jj.jpg",releaseDate:"2019-03-08",voteAverage:6.8,voteCount:15700},{tmdbId:299534,mediaType:"movie",title:"Avengers: Hồi Kết",originalTitle:"Avengers: Endgame",overview:"Sau cú búng tay định mệnh của Thanos, những siêu anh hùng còn sống tập hợp một lần cuối để đảo ngược thời gian và mang mọi người trở lại.",posterPath:"/or06FN3Dka5tukK1e9sl16pB3iy.jpg",backdropPath:"/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg",releaseDate:"2019-04-26",voteAverage:8.3,voteCount:25800},{tmdbId:429617,mediaType:"movie",title:"Người Nhện: Xa Nhà",originalTitle:"Spider-Man: Far From Home",overview:"Chuyến du lịch châu Âu của Peter Parker bị gián đoạn khi Nick Fury chiêu mộ cậu cùng Mysterio đối phó những sinh vật nguyên tố bí ẩn.",posterPath:"/4q2NNj4S5dG2RLF9CpXsej7yXl.jpg",backdropPath:"/5myQbDzw3l8K9yofUXRJ4UTVgam.jpg",releaseDate:"2019-07-02",voteAverage:7.4,voteCount:15800},{tmdbId:85271,mediaType:"tv",title:"WandaVision",originalTitle:"WandaVision",overview:"Wanda Maximoff và Vision sống cuộc sống gia đình lý tưởng theo phong cách sitcom các thập niên tại thị trấn Westview, cho đến khi những vết nứt thực tại dần lộ diện.",posterPath:"/glKDfE6btIRcVB5zrjspRIs4r52.jpg",backdropPath:"/57vVjteucIF3bGnZj6PmaoJRScw.jpg",releaseDate:"2021-01-15",voteAverage:8.2,voteCount:11900},{tmdbId:88396,mediaType:"tv",title:"Chim Ưng và Chiến Binh Mùa Đông",originalTitle:"The Falcon and the Winter Soldier",overview:"Sam Wilson và Bucky Barnes hợp tác trong chuyến phiêu lưu toàn cầu đầy thử thách sau khi chiếc khiên Captain America được truyền lại.",posterPath:"/6kbAMLteGO8yyewYau6bJ683sw7.jpg",backdropPath:"/b0WmHGc8LHTdGCVzxRb3IBMur57.jpg",releaseDate:"2021-03-19",voteAverage:7.7,voteCount:8400},{tmdbId:84958,mediaType:"tv",title:"Loki (Mùa 1)",originalTitle:"Loki: Season 1",overview:"Sau khi đánh cắp khối Tesseract trong Endgame, biến thể Loki bị tổ chức TVA bắt giữ và cuốn vào hành trình giải cứu đa vũ trụ hỗn loạn.",posterPath:"/voHUmluYmKyleFkTu3lOXQG702u.jpg",backdropPath:"/q3jHCb4dMfYF6ojikKuHd6LscxC.jpg",releaseDate:"2021-06-09",voteAverage:8.2,voteCount:11500},{tmdbId:497698,mediaType:"movie",title:"Góa Phụ Đen",originalTitle:"Black Widow",overview:"Natasha Romanoff đối mặt với những góc tối trong quá khứ và tái hợp gia đình điệp viên cũ để triệt phá tổ chức Phòng Đỏ.",posterPath:"/qAZ0pzat24kLdO3o8ejmbLxyOac.jpg",backdropPath:"/keIxh0wPr2Ymj0Btjh4gW7JJ89e.jpg",releaseDate:"2021-07-09",voteAverage:7.2,voteCount:10200},{tmdbId:91363,mediaType:"tv",title:"Giả Sử...?",originalTitle:"What If...?",overview:"Series hoạt hình khám phá những nhánh thời gian song song trong đa vũ trụ Marvel, nơi các khoảnh khắc kinh điển rẽ theo hướng hoàn toàn khác biệt.",posterPath:"/rWg4Jk7NwVEz2BtU1aKKDoDJPeB.jpg",backdropPath:"/4N6zEMfZ57zNEQcM8gWeERFupMv.jpg",releaseDate:"2021-08-11",voteAverage:8.1,voteCount:4100},{tmdbId:566525,mediaType:"movie",title:"Shang-Chi và Huyền Thoại Thập Luân",originalTitle:"Shang-Chi and the Legend of the Ten Rings",overview:"Shang-Chi buộc phải đối mặt với quá khứ mà anh tưởng mình đã bỏ lại khi bị cuốn vào mạng lưới tổ chức bí ẩn Thập Luân do chính cha mình lãnh đạo.",posterPath:"/1BIoJGKbXjdFDAqUEiA2VHqkK1Z.jpg",backdropPath:"/cinER0ESG0eJ49kXlExM0MEWGxW.jpg",releaseDate:"2021-09-03",voteAverage:7.5,voteCount:9500},{tmdbId:524434,mediaType:"movie",title:"Chủng Tộc Bất Tử",originalTitle:"Eternals",overview:"Các chiến binh bất tử Eternals sống ẩn mình trên Trái Đất suốt hàng nghìn năm buộc phải tái hợp để bảo vệ nhân loại khỏi sự trở lại của loài Deviants.",posterPath:"/lFByFSLV5WDJEv3KabbdAF959F2.jpg",backdropPath:"/c6H7Z4u73ir3cIoCteuhJh7UCAR.jpg",releaseDate:"2021-11-05",voteAverage:6.9,voteCount:8300},{tmdbId:88329,mediaType:"tv",title:"Hawkeye",originalTitle:"Hawkeye",overview:"Ngay trước dịp Giáng sinh tại New York, Clint Barton hợp tác cùng nữ cung thủ trẻ tài năng Kate Bishop để xử lý những kẻ thù từ quá khứ Ronin.",posterPath:"/ct5pNE5dDHryHLDnxyZPYcqO1sz.jpg",backdropPath:"/1R68vl3d5s86JsS2NPjl8UoMqIS.jpg",releaseDate:"2021-11-24",voteAverage:7.9,voteCount:3300},{tmdbId:634649,mediaType:"movie",title:"Người Nhện: Không Còn Nhà",originalTitle:"Spider-Man: No Way Home",overview:"Khi danh tính thật bị tiết lộ, Peter Parker nhờ Doctor Strange làm phép xóa ký ức nhưng sự cố đã mở toang cánh cổng đa vũ trụ, kéo theo các kẻ thù từ những vũ trụ khác.",posterPath:"/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",backdropPath:"/14QbnygCuTO0vl7CAFmPf1fgZfV.jpg",releaseDate:"2021-12-17",voteAverage:8,voteCount:20200},{tmdbId:92749,mediaType:"tv",title:"Hiệp Sĩ Ánh Trăng",originalTitle:"Moon Knight",overview:"Steven Grant, nhân viên bảo tàng mắc chứng rối loạn đa nhân cách, phát hiện mình chia sẻ cơ thể với lính đánh thuê Marc Spector và là hóa thân của thần Ai Cập Khonshu.",posterPath:"/vKDUmKO6F9bSKKyHhg7YGbgcEeF.jpg",backdropPath:"/iHSwvRVsRyxpX7FE7GbviaDvgGZ.jpg",releaseDate:"2022-03-30",voteAverage:7.7,voteCount:3100},{tmdbId:453395,mediaType:"movie",title:"Phù Thủy Tối Thượng Trong Đa Vũ Trụ Hỗn Loạn",originalTitle:"Doctor Strange in the Multiverse of Madness",overview:"Doctor Strange bước vào hành trình xuyên qua các thực tại kỳ bí để bảo vệ cô gái sở hữu năng lực du hành đa vũ trụ America Chavez.",posterPath:"/9Gtg2DzBhmYamXBS1hKAhiwbBKS.jpg",backdropPath:"/wcKFYIiVDvRURrzglV9kGu7fpfY.jpg",releaseDate:"2022-05-06",voteAverage:7.3,voteCount:9100},{tmdbId:92782,mediaType:"tv",title:"Ms. Marvel",originalTitle:"Ms. Marvel",overview:"Kamala Khan — cô nữ sinh người Mỹ gốc Pakistan mê mẩn Avengers — bất ngờ sở hữu siêu năng lực ánh sáng từ chiếc vòng tay gia truyền.",posterPath:"https://static.tvmaze.com/uploads/images/original_untouched/405/1013952.jpg",backdropPath:null,releaseDate:"2022-06-08",voteAverage:6.4,voteCount:1350},{tmdbId:616037,mediaType:"movie",title:"Thor: Tình Yêu và Sấm Sét",originalTitle:"Thor: Love and Thunder",overview:"Hành trình tìm kiếm sự bình yên của Thor bị phá vỡ bởi Gorr — Kẻ Đồ Tể Thần Thánh, buộc anh phải nhờ đến Valkyrie, Korg và Mighty Thor Jane Foster.",posterPath:"/pIkRyD18kl4FhoCNQuWxWu5cBLM.jpg",backdropPath:"/jsoz1HlxczSuTx0mDl2h0lxy36l.jpg",releaseDate:"2022-07-08",voteAverage:6.4,voteCount:7700},{tmdbId:114478,mediaType:"tv",title:"Ta Là Groot",originalTitle:"I Am Groot",overview:"Loạt phim ngắn vui nhộn theo chân Baby Groot nghịch ngợm trong những chuyến phiêu lưu hài hước khắp thiên hà.",posterPath:"https://static.tvmaze.com/uploads/images/original_untouched/475/1188797.jpg",backdropPath:"/60UN7vfhCFcEYWUSNvwZ3x0f6mI.jpg",releaseDate:"2022-08-10",voteAverage:7.3,voteCount:620},{tmdbId:92783,mediaType:"tv",title:"She-Hulk: Nữ Luật Sư Siêu Đẳng",originalTitle:"She-Hulk: Attorney at Law",overview:"Nữ luật sư Jennifer Walters phải cân bằng giữa sự nghiệp bào chữa cho các siêu anh hùng và thân phận mới là She-Hulk cao hơn 2 mét.",posterPath:"/hJfI6AGrmr4uSHRccfJuSsapvOb.jpg",backdropPath:"/9GvhICVI1wQA6Aqkzv6RNhbAwfj.jpg",releaseDate:"2022-08-18",voteAverage:6.3,voteCount:2150},{tmdbId:894205,mediaType:"movie",title:"Ma Sói Đêm Trăng",originalTitle:"Werewolf by Night",overview:"Đặc phẩm phong cách kinh dị cổ điển kể về hội thợ săn quái vật tụ họp tại lâu đài Bloodstone để tranh giành cổ vật đầy quyền năng.",posterPath:"https://cdn.marvel.com/content/2x/werewolfbynight_lob_crd_01.webp",backdropPath:"https://cdn.marvel.com/content/2x/werewolfbynight_lob_mas_dsk_01-2.webp",releaseDate:"2022-10-07",voteAverage:7,voteCount:1250},{tmdbId:505642,mediaType:"movie",title:"Chiến Binh Báo Đen: Wakanda Bất Diệt",originalTitle:"Black Panther: Wakanda Forever",overview:"Nữ hoàng Ramonda, Shuri và các chiến binh Wakanda phải đoàn kết bảo vệ vương quốc trước mối đe dọa từ đế chế dưới đáy biển Talokan do Namor dẫn dắt.",posterPath:"/sv1xJUazXeYqALzczSZ3O6nkH75.jpg",backdropPath:"/xDMIl84Qo5Tsu62c9DGWhmPI67A.jpg",releaseDate:"2022-11-11",voteAverage:7.1,voteCount:6500},{tmdbId:774752,mediaType:"movie",title:"Vệ Binh Dải Ngân Hà: Đặc Biệt Giáng Sinh",originalTitle:"The Guardians of the Galaxy Holiday Special",overview:"Mantis và Drax bay tới Trái Đất với sứ mệnh hài hước: tìm món quà Giáng sinh tuyệt vời nhất để làm Peter Quill vui trở lại.",posterPath:"/8dqXyslZ2hv49Oiob9UjlGSHSTR.jpg",backdropPath:"/53BC9F2tpZnsGno2cLhzvGprDYS.jpg",releaseDate:"2022-11-25",voteAverage:7.1,voteCount:2050},{tmdbId:640146,mediaType:"movie",title:"Người Kiến và Chiến Binh Ong: Thế Giới Lượng Tử",originalTitle:"Ant-Man and the Wasp: Quantumania",overview:"Gia đình Scott Lang và Hope van Dyne bị hút vào Lượng Tử Giới và phải đối đầu kẻ chinh phục thời gian Kang the Conqueror.",posterPath:"/qnqGbB22YJ7dSs4o6M7exTpNxPz.jpg",backdropPath:"/m8JTwHFwX7I7JY5fPe4SjqejWag.jpg",releaseDate:"2023-02-17",voteAverage:6.3,voteCount:5100},{tmdbId:447365,mediaType:"movie",title:"Vệ Binh Dải Ngân Hà 3",originalTitle:"Guardians of the Galaxy Vol. 3",overview:"Nhóm Vệ Binh thực hiện nhiệm vụ cuối cùng đầy cảm xúc để cứu lấy mạng sống của Rocket và đối đầu tên khoa học gia điên loạn High Evolutionary.",posterPath:"/r2J02Z2OpNTctfOSN1Ydgii51I3.jpg",backdropPath:"/5YZbUmjbMa3ClvSW1Wj3D6XGolb.jpg",releaseDate:"2023-05-05",voteAverage:8,voteCount:6900},{tmdbId:114472,mediaType:"tv",title:"Cuộc Xâm Lược Bí Mật",originalTitle:"Secret Invasion",overview:"Nick Fury trở về Trái Đất khi phát hiện một phe phái Skrull cực đoan đang âm thầm thay thế các nhân vật quyền lực trên toàn cầu.",posterPath:"/f5ZMzzCvt2IzVDxr54gHPv9jlC9.jpg",backdropPath:"/8YFL5QQVPy3AgrEQxNYVSgiPEbe.jpg",releaseDate:"2023-06-21",voteAverage:7.1,voteCount:1020},{tmdbId:849582,mediaType:"tv",title:"Loki (Mùa 2)",originalTitle:"Loki: Season 2",overview:"Tiếp nối sự kiện Mùa 1, Loki bị trượt thời gian không kiểm soát và phải hợp tác cùng Mobius, Ouroboros cùng các đồng minh tại TVA để cứu lấy dòng thời gian và toàn bộ đa vũ trụ đang trên bờ vực sụp đổ.",posterPath:"/oJdVHUYrjdS2IqiNztVIP4GPB1p.jpg",backdropPath:"/q3jHCb4dMfYF6ojikKuHd6LscxC.jpg",releaseDate:"2023-10-05",voteAverage:8.3,voteCount:5200},{tmdbId:609681,mediaType:"movie",title:"Biệt Đội Marvels",originalTitle:"The Marvels",overview:"Sức mạnh của Captain Marvel, Monica Rambeau và Ms. Marvel bất ngờ bị liên kết khiến họ hoán đổi vị trí mỗi khi sử dụng năng lực, buộc bộ ba phải phối hợp cứu thiên hà.",posterPath:"/9GBhzXMFjgcZ3FdR9w3bUMMTps5.jpg",backdropPath:"/tLxjbT5ROZRwYcpNT3nfQbqkApk.jpg",releaseDate:"2023-11-10",voteAverage:6.1,voteCount:2800},{tmdbId:122226,mediaType:"tv",title:"Echo",originalTitle:"Echo",overview:"Maya Lopez trở về quê nhà ở Oklahoma để đối mặt với quá khứ, kết nối lại với cội nguồn bản địa và thoát khỏi tầm kiểm soát của Kingpin.",posterPath:"/vFyJH630cF68LohVYjQW49074Sy.jpg",backdropPath:"/1X7vow16X7CnCoexXh4H4F2yDJv.jpg",releaseDate:"2024-01-09",voteAverage:6.3,voteCount:510},{tmdbId:533535,mediaType:"movie",title:"Deadpool & Wolverine",originalTitle:"Deadpool & Wolverine",overview:"Wade Wilson bị TVA kéo khỏi cuộc sống yên bình và buộc phải hợp tác với một biến thể Wolverine bất đắc dĩ để cứu lấy vũ trụ của chính mình.",posterPath:"/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg",backdropPath:"/yDHYTfA3R0jFYba16jBB1ef8oIt.jpg",releaseDate:"2024-07-26",voteAverage:7.7,voteCount:6200},{tmdbId:138501,mediaType:"tv",title:"Agatha All Along",originalTitle:"Agatha All Along",overview:"Sau khi thoát khỏi lời nguyền ở Westview, phù thủy Agatha Harkness tập hợp một hội phù thủy kỳ quặc để bước vào thử thách Con Đường Phù Thủy nhằm lấy lại sức mạnh.",posterPath:"https://cdn.marvel.com/content/1x/agathaallalong_lob_crd_02.webp",backdropPath:"/tCKWksaQI8XkAQLVou0AlGab5S6.jpg",releaseDate:"2024-09-18",voteAverage:7.6,voteCount:780},{tmdbId:138503,mediaType:"tv",title:"Người Nhện Thân Thiện Khu Phố Của Bạn",originalTitle:"Your Friendly Neighborhood Spider-Man",overview:"Series hoạt hình kể về những năm tháng đầu làm siêu anh hùng của Peter Parker trong một dòng thời gian nơi Norman Osborn trở thành người cố vấn của cậu.",posterPath:"https://static.tvmaze.com/uploads/images/original_untouched/646/1615177.jpg",backdropPath:null,releaseDate:"2025-01-29",voteAverage:7.8,voteCount:410},{tmdbId:822119,mediaType:"movie",title:"Captain America: Thế Giới Mới",originalTitle:"Captain America: Brave New World",overview:"Sam Wilson chính thức gánh vác chiếc khiên Captain America và bị cuốn vào một âm mưu quốc tế nguy hiểm ngay sau cuộc gặp với Tổng thống Thaddeus Ross.",posterPath:"/pzIddUEMWhWzfvLI3TwxUG2wGoi.jpg",backdropPath:"/gsQJOfeW45KLiQeEIsom94QPQwb.jpg",releaseDate:"2025-02-14",voteAverage:6.2,voteCount:1850},{tmdbId:202555,mediaType:"tv",title:"Daredevil: Tái Sinh",originalTitle:"Daredevil: Born Again",overview:"Luật sư mù Matt Murdock tiếp tục chiến đấu vì công lý tại New York trong khi cựu trùm tội phạm Wilson Fisk theo đuổi tham vọng chính trị mới.",posterPath:"/9lLuhV703HGCbnz6FxnqCwIwzAZ.jpg",backdropPath:"/zOpe0eHsq0A2NvNyBbtT6sj53qV.jpg",releaseDate:"2025-03-04",voteAverage:8.1,voteCount:640},{tmdbId:986056,mediaType:"movie",title:"Biệt Đội Sấm Sét*",originalTitle:"Thunderbolts*",overview:"Một nhóm phản anh hùng gồm Yelena Belova, Bucky Barnes, Red Guardian, Ghost và US Agent bị đẩy vào cái bẫy chết người và buộc phải hợp lực thực hiện nhiệm vụ nguy hiểm.",posterPath:"/m9EtP1Yrzv6v7dMaC9mRaGhd1um.jpg",backdropPath:"/rthMuZfFv4fqEU4JVbgSW9wQ8rs.jpg",releaseDate:"2025-05-02",voteAverage:7.4,voteCount:1920},{tmdbId:114471,mediaType:"tv",title:"Ironheart",originalTitle:"Ironheart",overview:"Nữ thiên tài công nghệ trẻ Riri Williams trở về Chicago và chế tạo bộ giáp hiện đại bậc nhất, nơi công nghệ đối đầu trực diện với phép thuật hắc ám của The Hood.",posterPath:"https://static.tvmaze.com/uploads/images/original_untouched/571/1428213.jpg",backdropPath:null,releaseDate:"2025-06-24",voteAverage:6.7,voteCount:420},{tmdbId:617126,mediaType:"movie",title:"Bộ Tứ Siêu Đẳng: Bước Đi Đầu Tiên",originalTitle:"The Fantastic Four: First Steps",overview:"Lấy bối cảnh thế giới retro-futuristic thập niên 1960, gia đình siêu anh hùng đầu tiên của Marvel phải bảo vệ Trái Đất khỏi thực thể nuốt chửng hành tinh Galactus.",posterPath:"/x26MtUlwtWD26d0G0FXcppxCJio.jpg",backdropPath:"/s94NjfKkcSczZ1FembwmQZwsuwY.jpg",releaseDate:"2025-07-25",voteAverage:7.5,voteCount:1540},{tmdbId:241388,mediaType:"tv",title:"Đôi Mắt Của Wakanda",originalTitle:"Eyes of Wakanda",overview:"Series hoạt hình theo chân các chiến binh dũng cảm của Wakanda xuyên suốt lịch sử trong hành trình thu hồi những cổ vật Vibranium thất lạc khắp thế giới.",posterPath:"https://static.tvmaze.com/uploads/images/original_untouched/580/1451968.jpg",backdropPath:null,releaseDate:"2025-08-01",voteAverage:7.2,voteCount:280},{tmdbId:138505,mediaType:"tv",title:"Marvel Zombies",originalTitle:"Marvel Zombies",overview:"Thế hệ siêu anh hùng mới phải chiến đấu sinh tồn trong thế giới Marvel bị đại dịch xác sống càn quét.",posterPath:"https://cdn.marvel.com/content/1x/marvelzombies_lob_crd_03.webp",backdropPath:null,releaseDate:"2025-09-24",voteAverage:7.4,voteCount:350},{tmdbId:198178,mediaType:"tv",title:"Wonder Man",originalTitle:"Wonder Man",overview:"Simon Williams — diễn viên Hollywood sở hữu siêu năng lực ion — bước vào thế giới giải trí đầy bất ngờ của Vũ trụ Marvel.",posterPath:"https://static.tvmaze.com/uploads/images/original_untouched/613/1532943.jpg",backdropPath:null,releaseDate:"2026-01-27",voteAverage:7.1,voteCount:290},{tmdbId:969681,mediaType:"movie",title:"Người Nhện: Ngày Mới",originalTitle:"Spider-Man: Brand New Day",overview:"Peter Parker bắt đầu chương mới hoàn toàn đơn độc tại New York sau khi cả thế giới quên đi thân phận thật của cậu.",posterPath:"https://cdn.marvel.com/content/1x/spidermanbrandnewday_lob_crd_02.webp",backdropPath:"https://cdn.marvel.com/content/2x/spidermanbrandnewday_lob_mas_dsk_02_0.webp",releaseDate:"2026-07-29",voteAverage:7.8,voteCount:820},{tmdbId:1003596,mediaType:"movie",title:"Avengers: Ngày Tận Thế",originalTitle:"Avengers: Doomsday",overview:"Các siêu anh hùng từ khắp đa vũ trụ phải hợp sức đối mặt với mối đe dọa lớn nhất từ trước đến nay: Doctor Doom.",posterPath:"https://cdn.marvel.com/content/1x/avengersdoomsday_lob_crd_03.webp",backdropPath:"https://cdn.marvel.com/content/2x/avengersdoomsday_lob_mas_dsk_03.webp",releaseDate:"2026-12-16",voteAverage:0,voteCount:0},{tmdbId:213375,mediaType:"tv",title:"VisionQuest",originalTitle:"VisionQuest",overview:"White Vision bắt đầu hành trình đi tìm lại ký ức, bản ngã và ý nghĩa nhân tính của chính mình sau các sự kiện của WandaVision.",posterPath:"https://static.tvmaze.com/uploads/images/original_untouched/636/1592334.jpg",backdropPath:null,releaseDate:"2026-10-13",voteAverage:0,voteCount:0},{tmdbId:1003598,mediaType:"movie",title:"Avengers: Chiến Tranh Bí Mật",originalTitle:"Avengers: Secret Wars",overview:"Hồi kết vĩ đại của kỷ nguyên Đa Vũ Trụ (Multiverse Saga), nơi mọi thực tại hội tụ trong trận chiến định mệnh cuối cùng.",posterPath:"https://cdn.marvel.com/content/1x/avengerssecretwars_lob_crd_02.webp",backdropPath:"https://cdn.marvel.com/content/2x/avengerssecretwars_lob_mas_dsk_02.webp",releaseDate:"2027-12-15",voteAverage:0,voteCount:0}];function z_(){const r=new Date,a=r.getFullYear(),s=String(r.getMonth()+1).padStart(2,"0"),l=String(r.getDate()).padStart(2,"0");return`${a}-${s}-${l}`}function B_(r){if(!r)return{status:"upcoming",daysUntilRelease:null};const a=z_();if(r<=a)return{status:"released",daysUntilRelease:null};const[s,l,c]=a.split("-").map(Number),[h,d,g]=r.split("-").map(Number),v=Math.ceil((Date.UTC(h,d-1,g)-Date.UTC(s,l-1,c))/(1e3*60*60*24));return{status:"upcoming",daysUntilRelease:Math.max(1,v)}}function L_(){return M_.map(r=>{const{status:a,daysUntilRelease:s}=B_(r.releaseDate);return{key:po(r.mediaType,r.tmdbId),tmdbId:r.tmdbId,mediaType:r.mediaType,title:r.title,originalTitle:r.originalTitle,overview:r.overview,posterPath:r.posterPath,backdropPath:r.backdropPath,releaseDate:r.releaseDate,voteAverage:r.voteAverage,voteCount:r.voteCount,popularity:100,status:a,daysUntilRelease:s}})}function H_(){const[r,a]=ve.useState([]),[s,l]=ve.useState(!0),[c,h]=ve.useState(!1),[d,g]=ve.useState(null),[v,m]=ve.useState(!ym()),p=ve.useCallback(async(w=!1)=>{if(!ym()){m(!0),g(null),a(L_()),l(!1),h(!1);return}try{w?(h(!0),D_()):l(!0),g(null),m(!1);const T=await U_({forceRefresh:w});a(T)}catch(T){g(T instanceof Error?T.message:"Không thể tải danh sách phim từ TMDB.")}finally{l(!1),h(!1)}},[]);ve.useEffect(()=>{p(!1)},[p]);const b=ve.useCallback(()=>p(!0),[p]);return{items:r,loading:s,refreshing:c,error:d,isDemoMode:v,refresh:b}}const q_=Symbol.for("@supabase/supabase-js.traceContextExtractor");function I_(){return globalThis[q_]}function bo(r,a){var s={};for(var l in r)Object.prototype.hasOwnProperty.call(r,l)&&a.indexOf(l)<0&&(s[l]=r[l]);if(r!=null&&typeof Object.getOwnPropertySymbols=="function")for(var c=0,l=Object.getOwnPropertySymbols(r);c<l.length;c++)a.indexOf(l[c])<0&&Object.prototype.propertyIsEnumerable.call(r,l[c])&&(s[l[c]]=r[l[c]]);return s}function G_(r,a,s,l){function c(h){return h instanceof s?h:new s(function(d){d(h)})}return new(s||(s=Promise))(function(h,d){function g(p){try{m(l.next(p))}catch(b){d(b)}}function v(p){try{m(l.throw(p))}catch(b){d(b)}}function m(p){p.done?h(p.value):c(p.value).then(g,v)}m((l=l.apply(r,a||[])).next())})}const P_=r=>r?(...a)=>r(...a):(...a)=>fetch(...a);class kh extends Error{constructor(a,s="FunctionsError",l){super(a),this.name=s,this.context=l}toJSON(){return{name:this.name,message:this.message,context:this.context}}}class V_ extends kh{constructor(a){super("Failed to send a request to the Edge Function","FunctionsFetchError",a)}}class _m extends kh{constructor(a){super("Relay Error invoking the Edge Function","FunctionsRelayError",a)}}class wm extends kh{constructor(a){super("Edge Function returned a non-2xx status code","FunctionsHttpError",a)}}var vh;(function(r){r.Any="any",r.ApNortheast1="ap-northeast-1",r.ApNortheast2="ap-northeast-2",r.ApSouth1="ap-south-1",r.ApSoutheast1="ap-southeast-1",r.ApSoutheast2="ap-southeast-2",r.CaCentral1="ca-central-1",r.EuCentral1="eu-central-1",r.EuWest1="eu-west-1",r.EuWest2="eu-west-2",r.EuWest3="eu-west-3",r.SaEast1="sa-east-1",r.UsEast1="us-east-1",r.UsWest1="us-west-1",r.UsWest2="us-west-2"})(vh||(vh={}));class $_{constructor(a,{headers:s={},customFetch:l,region:c=vh.Any}={}){this.url=a,this.headers=s,this.region=c,this.fetch=P_(l)}setAuth(a){this.headers.Authorization=`Bearer ${a}`}invoke(a){return G_(this,arguments,void 0,function*(s,l={}){var c,h;let d,g,v;try{const{headers:m,method:p,body:b,signal:w,timeout:T}=l;let j={},{region:U}=l;U||(U=this.region);const D=new URL(`${this.url}/${s}`);U&&U!=="any"&&(j["x-region"]=U,D.searchParams.set("forceFunctionRegion",U));let L;const I=!!m&&Object.keys(m).some(se=>se.toLowerCase()==="content-type");b&&!I?typeof Blob<"u"&&b instanceof Blob||b instanceof ArrayBuffer?(j["Content-Type"]=b.type||"application/octet-stream",L=b):typeof b=="string"?(j["Content-Type"]="text/plain",L=b):typeof FormData<"u"&&b instanceof FormData?L=b:(j["Content-Type"]="application/json",L=JSON.stringify(b)):b&&typeof b!="string"&&!(typeof Blob<"u"&&b instanceof Blob)&&!(b instanceof ArrayBuffer)&&!(typeof FormData<"u"&&b instanceof FormData)?L=JSON.stringify(b):L=b;let H=w;T&&(g=new AbortController,d=setTimeout(()=>g.abort(),T),w?(H=g.signal,v=()=>g.abort(),w.addEventListener("abort",v)):H=g.signal);const ne=yield this.fetch(D.toString(),{method:p||"POST",headers:Object.assign(Object.assign(Object.assign({},j),this.headers),m),body:L,signal:H}).catch(se=>{throw new V_(se)}),Te=ne.headers.get("x-relay-error");if(Te&&Te==="true")throw new _m(ne);if(!ne.ok)throw new wm(ne);let F=((c=ne.headers.get("Content-Type"))!==null&&c!==void 0?c:"text/plain").split(";")[0].trim().toLowerCase(),$;return F==="application/json"?$=yield ne.json():F==="application/octet-stream"||F==="application/pdf"?$=yield ne.blob():F==="text/event-stream"?$=ne:F==="multipart/form-data"?$=yield ne.formData():$=yield ne.text(),{data:$,error:null,response:ne}}catch(m){return{data:null,error:m,response:m instanceof wm||m instanceof _m?m.context:void 0}}finally{d&&clearTimeout(d),v&&((h=l.signal)===null||h===void 0||h.removeEventListener("abort",v))}})}}var Wi=class extends Error{constructor(r){super(r.message),this.name="PostgrestError",this.details=r.details,this.hint=r.hint,this.code=r.code}toJSON(){return{name:this.name,message:this.message,details:this.details,hint:this.hint,code:this.code}}};const by=3,Sm=r=>Math.min(1e3*2**r,3e4),K_=[520,503],_y=["GET","HEAD","OPTIONS"];function cs(r){"@babel/helpers - typeof";return cs=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(a){return typeof a}:function(a){return a&&typeof Symbol=="function"&&a.constructor===Symbol&&a!==Symbol.prototype?"symbol":typeof a},cs(r)}function Y_(r,a){if(cs(r)!="object"||!r)return r;var s=r[Symbol.toPrimitive];if(s!==void 0){var l=s.call(r,a);if(cs(l)!="object")return l;throw new TypeError("@@toPrimitive must return a primitive value.")}return(a==="string"?String:Number)(r)}function X_(r){var a=Y_(r,"string");return cs(a)=="symbol"?a:a+""}function J_(r,a,s){return(a=X_(a))in r?Object.defineProperty(r,a,{value:s,enumerable:!0,configurable:!0,writable:!0}):r[a]=s,r}function Tm(r,a){var s=Object.keys(r);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(r);a&&(l=l.filter(function(c){return Object.getOwnPropertyDescriptor(r,c).enumerable})),s.push.apply(s,l)}return s}function Ja(r){for(var a=1;a<arguments.length;a++){var s=arguments[a]!=null?arguments[a]:{};a%2?Tm(Object(s),!0).forEach(function(l){J_(r,l,s[l])}):Object.getOwnPropertyDescriptors?Object.defineProperties(r,Object.getOwnPropertyDescriptors(s)):Tm(Object(s)).forEach(function(l){Object.defineProperty(r,l,Object.getOwnPropertyDescriptor(s,l))})}return r}function Em(r,a){return new Promise(s=>{if(a!=null&&a.aborted){s();return}const l=setTimeout(()=>{a==null||a.removeEventListener("abort",c),s()},r);function c(){clearTimeout(l),s()}a==null||a.addEventListener("abort",c)})}function Q_(r,a,s,l){return!(!l||s>=by||!_y.includes(r)||!K_.includes(a))}async function wy(r,a,s,l){let c=0;for(;;){const v=Ja({},s.headers);c>0&&(v["X-Retry-Count"]=String(c));let m;try{m=await r(a,{method:s.method,headers:v,body:s.body,signal:s.signal})}catch(p){var h;if((p==null?void 0:p.name)==="AbortError"||(p==null?void 0:p.code)==="ABORT_ERR"||(p==null?void 0:p.name)==="TimeoutError"&&(!((h=s.signal)===null||h===void 0)&&h.aborted)||!_y.includes(s.method))throw p;if(l&&c<by){const b=Sm(c);c++,await Em(b,s.signal);continue}throw p}if(Q_(s.method,m.status,c,l)){var d,g;const p=(d=(g=m.headers)===null||g===void 0?void 0:g.get("Retry-After"))!==null&&d!==void 0?d:null,b=p!==null?Math.max(0,parseInt(p,10)||0)*1e3:Sm(c);await m.text(),c++,await Em(b,s.signal);continue}return m}}var Z_=class{constructor(r){var a,s,l,c,h;this.shouldThrowOnError=!1,this.retryEnabled=!0,this.method=r.method,this.url=r.url,this.headers=new Headers(r.headers),this.schema=r.schema,this.body=r.body,this.shouldThrowOnError=(a=r.shouldThrowOnError)!==null&&a!==void 0?a:!1,this.signal=r.signal,this.isMaybeSingle=(s=r.isMaybeSingle)!==null&&s!==void 0?s:!1,this.shouldStripNulls=(l=r.shouldStripNulls)!==null&&l!==void 0?l:!1,this.urlLengthLimit=(c=r.urlLengthLimit)!==null&&c!==void 0?c:8e3,this.retryEnabled=(h=r.retry)!==null&&h!==void 0?h:!0,r.fetch?this.fetch=r.fetch:this.fetch=fetch}throwOnError(){return this.shouldThrowOnError=!0,this}stripNulls(){if(this.headers.get("Accept")==="text/csv")throw new Error("stripNulls() cannot be used with csv()");return this.shouldStripNulls=!0,this}setHeader(r,a){return this.headers=new Headers(this.headers),this.headers.set(r,a),this}retry(r){return this.retryEnabled=r,this}then(r,a){var s=this;if(this.schema===void 0||(["GET","HEAD"].includes(this.method)?this.headers.set("Accept-Profile",this.schema):this.headers.set("Content-Profile",this.schema)),this.method!=="GET"&&this.method!=="HEAD"&&this.headers.set("Content-Type","application/json"),this.shouldStripNulls){const d=this.headers.get("Accept");d==="application/vnd.pgrst.object+json"?this.headers.set("Accept","application/vnd.pgrst.object+json;nulls=stripped"):(!d||d==="application/json")&&this.headers.set("Accept","application/vnd.pgrst.array+json;nulls=stripped")}const l=this.fetch;let h=(async()=>{const d={};s.headers.forEach((v,m)=>{d[m]=v});const g=await wy(l,s.url.toString(),{method:s.method,headers:d,body:JSON.stringify(s.body,(v,m)=>typeof m=="bigint"?m.toString():m),signal:s.signal},s.retryEnabled);return await s.processResponse(g)})();return this.shouldThrowOnError||(h=h.catch(d=>{var g;let v="",m="",p="";const b=d==null?void 0:d.cause;if(b){var w,T,j,U;const I=(w=b==null?void 0:b.message)!==null&&w!==void 0?w:"",H=(T=b==null?void 0:b.code)!==null&&T!==void 0?T:"";v=`${(j=d==null?void 0:d.name)!==null&&j!==void 0?j:"FetchError"}: ${d==null?void 0:d.message}`,v+=`

Caused by: ${(U=b==null?void 0:b.name)!==null&&U!==void 0?U:"Error"}: ${I}`,H&&(v+=` (${H})`),b!=null&&b.stack&&(v+=`
${b.stack}`)}else{var D;v=(D=d==null?void 0:d.stack)!==null&&D!==void 0?D:""}const L=this.url.toString().length;return(d==null?void 0:d.name)==="AbortError"||(d==null?void 0:d.code)==="ABORT_ERR"?(p="",m="Request was aborted (timeout or manual cancellation)",L>this.urlLengthLimit&&(m+=`. Note: Your request URL is ${L} characters, which may exceed server limits. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [many IDs])), consider using an RPC function to pass values server-side.`)):((b==null?void 0:b.name)==="HeadersOverflowError"||(b==null?void 0:b.code)==="UND_ERR_HEADERS_OVERFLOW")&&(p="",m="HTTP headers exceeded server limits (typically 16KB)",L>this.urlLengthLimit&&(m+=`. Your request URL is ${L} characters. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [200+ IDs])), consider using an RPC function instead.`)),{success:!1,error:{message:`${(g=d==null?void 0:d.name)!==null&&g!==void 0?g:"FetchError"}: ${d==null?void 0:d.message}`,details:v,hint:m,code:p},data:null,count:null,status:0,statusText:""}})),h.then(r,a)}async processResponse(r){var a=this;let s=null,l=null,c=null,h=r.status,d=r.statusText;if(r.ok){var g,v;if(a.method!=="HEAD"){var m;const T=await r.text();if(T!=="")if(a.headers.get("Accept")==="text/csv")l=T;else if(a.headers.get("Accept")&&(!((m=a.headers.get("Accept"))===null||m===void 0)&&m.includes("application/vnd.pgrst.plan+text")))l=T;else try{l=JSON.parse(T)}catch{if(s={message:T},l=null,a.shouldThrowOnError)throw new Wi({message:T,details:"",hint:"",code:""})}}const b=(g=a.headers.get("Prefer"))===null||g===void 0?void 0:g.match(/count=(exact|planned|estimated)/),w=(v=r.headers.get("content-range"))===null||v===void 0?void 0:v.split("/");if(b&&w&&w.length>1&&(c=parseInt(w[1])),a.isMaybeSingle&&Array.isArray(l))if(l.length>1){if(s={code:"PGRST116",details:`Results contain ${l.length} rows, application/vnd.pgrst.object+json requires 1 row`,hint:null,message:"JSON object requested, multiple (or no) rows returned"},l=null,c=null,h=406,d="Not Acceptable",a.shouldThrowOnError){var p;throw new Wi(Ja(Ja({},s),{},{hint:(p=s.hint)!==null&&p!==void 0?p:""}))}}else l.length===1?l=l[0]:l=null}else{const b=await r.text();try{s=JSON.parse(b),Array.isArray(s)&&r.status===404&&(l=[],s=null,h=200,d="OK")}catch{r.status===404&&b===""?(h=204,d="No Content"):s={message:b}}if(s&&a.shouldThrowOnError)throw new Wi(s)}return{success:s===null,error:s,data:l,count:c,status:h,statusText:d}}returns(){return this}overrideTypes(){return this}},F_=class extends Z_{throwOnError(){return super.throwOnError()}select(r){let a=!1;const s=(r??"*").split("").map(l=>/\s/.test(l)&&!a?"":(l==='"'&&(a=!a),l)).join("");return this.url.searchParams.set("select",s),this.headers.append("Prefer","return=representation"),this}order(r,{ascending:a=!0,nullsFirst:s,foreignTable:l,referencedTable:c=l}={}){const h=c?`${c}.order`:"order",d=this.url.searchParams.get(h);return this.url.searchParams.set(h,`${d?`${d},`:""}${r}.${a?"asc":"desc"}${s===void 0?"":s?".nullsfirst":".nullslast"}`),this}limit(r,{foreignTable:a,referencedTable:s=a}={}){const l=typeof s>"u"?"limit":`${s}.limit`;return this.url.searchParams.set(l,`${r}`),this}range(r,a,{foreignTable:s,referencedTable:l=s}={}){const c=typeof l>"u"?"offset":`${l}.offset`,h=typeof l>"u"?"limit":`${l}.limit`;return this.url.searchParams.set(c,`${r}`),this.url.searchParams.set(h,`${a-r+1}`),this}abortSignal(r){return this.signal=r,this}single(){return this.headers.set("Accept","application/vnd.pgrst.object+json"),this}maybeSingle(){return this.isMaybeSingle=!0,this}csv(){return this.headers.set("Accept","text/csv"),this}geojson(){return this.headers.set("Accept","application/geo+json"),this}explain({analyze:r=!1,verbose:a=!1,settings:s=!1,buffers:l=!1,wal:c=!1,format:h="text"}={}){var d;const g=[r?"analyze":null,a?"verbose":null,s?"settings":null,l?"buffers":null,c?"wal":null].filter(Boolean).join("|"),v=(d=this.headers.get("Accept"))!==null&&d!==void 0?d:"application/json";return this.headers.set("Accept",`application/vnd.pgrst.plan+${h}; for="${v}"; options=${g};`),h==="json"?this:this}rollback(){return this.headers.append("Prefer","tx=rollback"),this}returns(){return this}maxAffected(r){return this.headers.append("Prefer","handling=strict"),this.headers.append("Prefer",`max-affected=${r}`),this}};const Am=new RegExp("[,()]");var Ji=class extends F_{throwOnError(){return super.throwOnError()}eq(r,a){return this.url.searchParams.append(r,`eq.${a}`),this}neq(r,a){return this.url.searchParams.append(r,`neq.${a}`),this}gt(r,a){return this.url.searchParams.append(r,`gt.${a}`),this}gte(r,a){return this.url.searchParams.append(r,`gte.${a}`),this}lt(r,a){return this.url.searchParams.append(r,`lt.${a}`),this}lte(r,a){return this.url.searchParams.append(r,`lte.${a}`),this}like(r,a){return this.url.searchParams.append(r,`like.${a}`),this}likeAllOf(r,a){return this.url.searchParams.append(r,`like(all).{${a.join(",")}}`),this}likeAnyOf(r,a){return this.url.searchParams.append(r,`like(any).{${a.join(",")}}`),this}ilike(r,a){return this.url.searchParams.append(r,`ilike.${a}`),this}ilikeAllOf(r,a){return this.url.searchParams.append(r,`ilike(all).{${a.join(",")}}`),this}ilikeAnyOf(r,a){return this.url.searchParams.append(r,`ilike(any).{${a.join(",")}}`),this}regexMatch(r,a){return this.url.searchParams.append(r,`match.${a}`),this}regexIMatch(r,a){return this.url.searchParams.append(r,`imatch.${a}`),this}is(r,a){return this.url.searchParams.append(r,`is.${a}`),this}isDistinct(r,a){return this.url.searchParams.append(r,`isdistinct.${a}`),this}in(r,a){const s=Array.from(new Set(a)).map(l=>typeof l=="string"&&Am.test(l)?`"${l}"`:`${l}`).join(",");return this.url.searchParams.append(r,`in.(${s})`),this}notIn(r,a){const s=Array.from(new Set(a)).map(l=>typeof l=="string"&&Am.test(l)?`"${l}"`:`${l}`).join(",");return this.url.searchParams.append(r,`not.in.(${s})`),this}contains(r,a){return typeof a=="string"?this.url.searchParams.append(r,`cs.${a}`):Array.isArray(a)?this.url.searchParams.append(r,`cs.{${a.join(",")}}`):this.url.searchParams.append(r,`cs.${JSON.stringify(a)}`),this}containedBy(r,a){return typeof a=="string"?this.url.searchParams.append(r,`cd.${a}`):Array.isArray(a)?this.url.searchParams.append(r,`cd.{${a.join(",")}}`):this.url.searchParams.append(r,`cd.${JSON.stringify(a)}`),this}rangeGt(r,a){return this.url.searchParams.append(r,`sr.${a}`),this}rangeGte(r,a){return this.url.searchParams.append(r,`nxl.${a}`),this}rangeLt(r,a){return this.url.searchParams.append(r,`sl.${a}`),this}rangeLte(r,a){return this.url.searchParams.append(r,`nxr.${a}`),this}rangeAdjacent(r,a){return this.url.searchParams.append(r,`adj.${a}`),this}overlaps(r,a){return typeof a=="string"?this.url.searchParams.append(r,`ov.${a}`):this.url.searchParams.append(r,`ov.{${a.join(",")}}`),this}textSearch(r,a,{config:s,type:l}={}){let c="";l==="plain"?c="pl":l==="phrase"?c="ph":l==="websearch"&&(c="w");const h=s===void 0?"":`(${s})`;return this.url.searchParams.append(r,`${c}fts${h}.${a}`),this}match(r){return Object.entries(r).filter(([a,s])=>s!==void 0).forEach(([a,s])=>{this.url.searchParams.append(a,`eq.${s}`)}),this}not(r,a,s){return this.url.searchParams.append(r,`not.${a}.${s}`),this}or(r,{foreignTable:a,referencedTable:s=a}={}){const l=s?`${s}.or`:"or";return this.url.searchParams.append(l,`(${r})`),this}filter(r,a,s){return this.url.searchParams.append(r,`${a}.${s}`),this}},W_=class{constructor(r,{headers:a={},schema:s,fetch:l,urlLengthLimit:c=8e3,retry:h}){this.url=r,this.headers=new Headers(a),this.schema=s,this.fetch=l,this.urlLengthLimit=c,this.retry=h}cloneRequestState(){return{url:new URL(this.url.toString()),headers:new Headers(this.headers)}}select(r,a){const{head:s=!1,count:l}=a??{},c=s?"HEAD":"GET";let h=!1;const d=(r??"*").split("").map(m=>/\s/.test(m)&&!h?"":(m==='"'&&(h=!h),m)).join(""),{url:g,headers:v}=this.cloneRequestState();return g.searchParams.set("select",d),l&&v.append("Prefer",`count=${l}`),new Ji({method:c,url:g,headers:v,schema:this.schema,fetch:this.fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}insert(r,{count:a,defaultToNull:s=!0}={}){var l;const c="POST",{url:h,headers:d}=this.cloneRequestState();if(a&&d.append("Prefer",`count=${a}`),s||d.append("Prefer","missing=default"),Array.isArray(r)){const g=r.reduce((v,m)=>v.concat(Object.keys(m)),[]);if(g.length>0){const v=[...new Set(g)].map(m=>`"${m}"`);h.searchParams.set("columns",v.join(","))}}return new Ji({method:c,url:h,headers:d,schema:this.schema,body:r,fetch:(l=this.fetch)!==null&&l!==void 0?l:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}upsert(r,{onConflict:a,ignoreDuplicates:s=!1,count:l,defaultToNull:c=!0}={}){var h;const d="POST",{url:g,headers:v}=this.cloneRequestState();if(v.append("Prefer",`resolution=${s?"ignore":"merge"}-duplicates`),a!==void 0&&g.searchParams.set("on_conflict",a),l&&v.append("Prefer",`count=${l}`),c||v.append("Prefer","missing=default"),Array.isArray(r)){const m=r.reduce((p,b)=>p.concat(Object.keys(b)),[]);if(m.length>0){const p=[...new Set(m)].map(b=>`"${b}"`);g.searchParams.set("columns",p.join(","))}}return new Ji({method:d,url:g,headers:v,schema:this.schema,body:r,fetch:(h=this.fetch)!==null&&h!==void 0?h:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}update(r,{count:a}={}){var s;const l="PATCH",{url:c,headers:h}=this.cloneRequestState();return a&&h.append("Prefer",`count=${a}`),new Ji({method:l,url:c,headers:h,schema:this.schema,body:r,fetch:(s=this.fetch)!==null&&s!==void 0?s:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}delete({count:r}={}){var a;const s="DELETE",{url:l,headers:c}=this.cloneRequestState();return r&&c.append("Prefer",`count=${r}`),new Ji({method:s,url:l,headers:c,schema:this.schema,fetch:(a=this.fetch)!==null&&a!==void 0?a:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}};function ew(r,a){try{const d=JSON.parse(r);if(d&&typeof d=="object"&&!Array.isArray(d)){var s,l,c,h;return new Wi({message:String((s=d.message)!==null&&s!==void 0?s:r),details:(l=d.details)!==null&&l!==void 0?l:"",hint:(c=d.hint)!==null&&c!==void 0?c:"",code:(h=d.code)!==null&&h!==void 0?h:""})}}catch{}return new Wi({message:r||a,details:"",hint:"",code:""})}function Om(r,a,s){var l;const c=r;return{success:!1,error:new Wi({message:`${(l=c==null?void 0:c.name)!==null&&l!==void 0?l:"FetchError"}: ${c==null?void 0:c.message}`,details:"",hint:"",code:""}),data:null,count:null,status:a,statusText:s}}function tw(r,a){return a===void 0||a<=0?r:(s,l)=>{const c=new AbortController,h=setTimeout(()=>c.abort(),a),d=l==null?void 0:l.signal;if(d){if(d.aborted)return clearTimeout(h),r(s,l);const g=()=>{clearTimeout(h),c.abort()};return d.addEventListener("abort",g,{once:!0}),r(s,Ja(Ja({},l),{},{signal:c.signal})).finally(()=>{clearTimeout(h),d.removeEventListener("abort",g)})}return r(s,Ja(Ja({},l),{},{signal:c.signal})).finally(()=>clearTimeout(h))}}var nw=class Sy{constructor(a,{headers:s={},schema:l,fetch:c,timeout:h,urlLengthLimit:d=8e3,retry:g,wrapFetch:v}={}){this.url=a,this.headers=new Headers(s),this.schemaName=l,this.urlLengthLimit=d,this.timeout=h,this.wrapFetch=v,this.baseFetch=c??globalThis.fetch,this.fetch=this.baseFetch?this.decorateFetch(this.baseFetch):void 0,this.retry=g}decorateFetch(a){return tw(this.wrapFetch?this.wrapFetch(a):a,this.timeout)}from(a,s){var l,c;if(!a||typeof a!="string"||a.trim()==="")throw new Error("Invalid relation name: relation must be a non-empty string.");return new W_(new URL(`${this.url}/${a}`),{headers:new Headers(this.headers),schema:this.schemaName,fetch:s!=null&&s.fetch?this.decorateFetch(s.fetch):this.fetch,urlLengthLimit:(l=s==null?void 0:s.urlLengthLimit)!==null&&l!==void 0?l:this.urlLengthLimit,retry:(c=s==null?void 0:s.retry)!==null&&c!==void 0?c:this.retry})}schema(a){return new Sy(this.url,{headers:this.headers,schema:a,fetch:this.baseFetch,timeout:this.timeout,wrapFetch:this.wrapFetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}async getOpenApiSpec(){var a=this,s;const l=new Headers(a.headers);l.set("Accept","application/openapi+json"),a.schemaName&&l.set("Accept-Profile",a.schemaName);const c={};l.forEach((m,p)=>{c[p]=m});const h=(s=a.fetch)!==null&&s!==void 0?s:globalThis.fetch;let d;try{var g;d=await wy(h,`${a.url}/`,{method:"GET",headers:c},(g=a.retry)!==null&&g!==void 0?g:!0)}catch(m){return Om(m,0,"")}let v;try{v=await d.text()}catch(m){return Om(m,d.status,d.statusText)}if(d.ok)try{return{success:!0,error:null,data:JSON.parse(v),count:null,status:d.status,statusText:d.statusText}}catch{}return{success:!1,error:ew(v,d.statusText),data:null,count:null,status:d.status,statusText:d.statusText}}rpc(a,s={},{head:l=!1,get:c=!1,count:h}={}){var d;let g;const v=new URL(`${this.url}/rpc/${a}`);let m;const p=T=>T!==null&&typeof T=="object"&&(!Array.isArray(T)||T.some(p)),b=l&&Object.values(s).some(p);b?(g="POST",m=s):l||c?(g=l?"HEAD":"GET",Object.entries(s).filter(([T,j])=>j!==void 0).map(([T,j])=>[T,Array.isArray(j)?`{${j.join(",")}}`:`${j}`]).forEach(([T,j])=>{v.searchParams.append(T,j)})):(g="POST",m=s);const w=new Headers(this.headers);return b?w.set("Prefer",h?`count=${h},return=minimal`:"return=minimal"):h&&w.set("Prefer",`count=${h}`),new Ji({method:g,url:v,headers:w,schema:this.schemaName,body:m,fetch:(d=this.fetch)!==null&&d!==void 0?d:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}};class aw{constructor(){}static detectEnvironment(){var a;if(typeof WebSocket<"u")return{type:"native",wsConstructor:WebSocket};const s=globalThis;if(typeof globalThis<"u"&&typeof s.WebSocket<"u")return{type:"native",wsConstructor:s.WebSocket};const l=typeof global<"u"?global:void 0;if(l&&typeof l.WebSocket<"u")return{type:"native",wsConstructor:l.WebSocket};if(typeof globalThis<"u"&&typeof s.WebSocketPair<"u"&&typeof globalThis.WebSocket>"u")return{type:"cloudflare",error:"Cloudflare Workers detected. WebSocket clients are not supported in Cloudflare Workers.",workaround:"Use Cloudflare Workers WebSocket API for server-side WebSocket handling, or deploy to a different runtime."};if(typeof globalThis<"u"&&s.EdgeRuntime||typeof navigator<"u"&&(!((a=navigator.userAgent)===null||a===void 0)&&a.includes("Vercel-Edge")))return{type:"unsupported",error:"Edge runtime detected (Vercel Edge/Netlify Edge). WebSockets are not supported in edge functions.",workaround:"Use serverless functions or a different deployment target for WebSocket functionality."};const c=globalThis.process;if(c){const h=c.versions;if(h&&h.node)return{type:"unsupported",error:"Node.js detected but native WebSocket not found.",workaround:"Ensure you are running Node.js 22+ or provide a WebSocket implementation via the transport option."}}return{type:"unsupported",error:"Unknown JavaScript runtime without WebSocket support.",workaround:"Ensure you're running in a supported environment (browser, Node.js, Deno) or provide a custom WebSocket implementation."}}static getWebSocketConstructor(){const a=this.detectEnvironment();if(a.wsConstructor)return a.wsConstructor;let s=a.error||"WebSocket not supported in this environment.";throw a.workaround&&(s+=`

Suggested solution: ${a.workaround}`),new Error(s)}static isWebSocketSupported(){try{return this.detectEnvironment().type==="native"}catch{return!1}}}const iw="2.120.0",rw=`realtime-js/${iw}`,Ty="1.0.0",Ey="2.0.0",sw=Ey,lw=1e4,ow=15e3,uw=1e4,cw=100,_a={closed:"closed",errored:"errored",joined:"joined",joining:"joining",leaving:"leaving"},Ay={close:"phx_close",error:"phx_error",join:"phx_join",leave:"phx_leave",access_token:"access_token"},mh={connecting:"connecting",closing:"closing",closed:"closed"};class hs{constructor(a){this.HEADER_LENGTH=1,this.USER_BROADCAST_PUSH_META_LENGTH=6,this.KINDS={userBroadcastPush:3,userBroadcast:4},this.BINARY_ENCODING=0,this.JSON_ENCODING=1,this.BROADCAST_EVENT="broadcast",this.allowedMetadataKeys=hs.DEFAULT_METADATA_KEYS,this.allowedMetadataKeys=a??hs.DEFAULT_METADATA_KEYS}encode(a,s){if(a.event===this.BROADCAST_EVENT&&!(a.payload instanceof ArrayBuffer)&&typeof a.payload.event=="string")return s(this._binaryEncodeUserBroadcastPush(a));let l=[a.join_ref,a.ref,a.topic,a.event,a.payload];return s(JSON.stringify(l))}_binaryEncodeUserBroadcastPush(a){var s;return this._isArrayBuffer((s=a.payload)===null||s===void 0?void 0:s.payload)?this._encodeBinaryUserBroadcastPush(a):this._encodeJsonUserBroadcastPush(a)}_encodeBinaryUserBroadcastPush(a){var s,l;const c=(l=(s=a.payload)===null||s===void 0?void 0:s.payload)!==null&&l!==void 0?l:new ArrayBuffer(0);return this._encodeUserBroadcastPush(a,this.BINARY_ENCODING,c)}_encodeJsonUserBroadcastPush(a){var s,l;const c=(l=(s=a.payload)===null||s===void 0?void 0:s.payload)!==null&&l!==void 0?l:{},d=new TextEncoder().encode(JSON.stringify(c)).buffer;return this._encodeUserBroadcastPush(a,this.JSON_ENCODING,d)}_encodeUserBroadcastPush(a,s,l){var c,h;const d=new TextEncoder,g=d.encode(a.topic),v=d.encode((c=a.ref)!==null&&c!==void 0?c:""),m=d.encode((h=a.join_ref)!==null&&h!==void 0?h:""),p=d.encode(a.payload.event),b=this.allowedMetadataKeys?this._pick(a.payload,this.allowedMetadataKeys):{},w=d.encode(Object.keys(b).length===0?"":JSON.stringify(b));if(m.length>255)throw new Error(`joinRef length ${m.length} exceeds maximum of 255`);if(v.length>255)throw new Error(`ref length ${v.length} exceeds maximum of 255`);if(g.length>255)throw new Error(`topic length ${g.length} exceeds maximum of 255`);if(p.length>255)throw new Error(`userEvent length ${p.length} exceeds maximum of 255`);if(w.length>255)throw new Error(`metadata length ${w.length} exceeds maximum of 255`);const T=this.USER_BROADCAST_PUSH_META_LENGTH+m.length+v.length+g.length+p.length+w.length,j=new ArrayBuffer(this.HEADER_LENGTH+T),U=new DataView(j),D=new Uint8Array(j);let L=0;U.setUint8(L++,this.KINDS.userBroadcastPush),U.setUint8(L++,m.length),U.setUint8(L++,v.length),U.setUint8(L++,g.length),U.setUint8(L++,p.length),U.setUint8(L++,w.length),U.setUint8(L++,s),D.set(m,L),L+=m.length,D.set(v,L),L+=v.length,D.set(g,L),L+=g.length,D.set(p,L),L+=p.length,D.set(w,L),L+=w.length;var I=new Uint8Array(j.byteLength+l.byteLength);return I.set(new Uint8Array(j),0),I.set(new Uint8Array(l),j.byteLength),I.buffer}decode(a,s){if(this._isArrayBuffer(a)){let l=this._binaryDecode(a);return s(l)}if(typeof a=="string"){const l=JSON.parse(a),[c,h,d,g,v]=l;return s({join_ref:c,ref:h,topic:d,event:g,payload:v})}return s({})}_binaryDecode(a){const s=new DataView(a),l=s.getUint8(0),c=new TextDecoder;switch(l){case this.KINDS.userBroadcast:return this._decodeUserBroadcast(a,s,c)}}_decodeUserBroadcast(a,s,l){const c=s.getUint8(1),h=s.getUint8(2),d=s.getUint8(3),g=s.getUint8(4);let v=this.HEADER_LENGTH+4;const m=l.decode(a.slice(v,v+c));v=v+c;const p=l.decode(a.slice(v,v+h));v=v+h;const b=l.decode(a.slice(v,v+d));v=v+d;const w=a.slice(v,a.byteLength),T=g===this.JSON_ENCODING?JSON.parse(l.decode(w)):w,j={type:this.BROADCAST_EVENT,event:p,payload:T};return d>0&&(j.meta=JSON.parse(b)),{join_ref:null,ref:null,topic:m,event:this.BROADCAST_EVENT,payload:j}}_isArrayBuffer(a){var s;return a instanceof ArrayBuffer||((s=a==null?void 0:a.constructor)===null||s===void 0?void 0:s.name)==="ArrayBuffer"}_pick(a,s){return!a||typeof a!="object"?{}:Object.fromEntries(Object.entries(a).filter(([l])=>s.includes(l)))}}hs.DEFAULT_METADATA_KEYS=["persist"];var De;(function(r){r.abstime="abstime",r.bool="bool",r.date="date",r.daterange="daterange",r.float4="float4",r.float8="float8",r.int2="int2",r.int4="int4",r.int4range="int4range",r.int8="int8",r.int8range="int8range",r.json="json",r.jsonb="jsonb",r.money="money",r.numeric="numeric",r.oid="oid",r.reltime="reltime",r.text="text",r.time="time",r.timestamp="timestamp",r.timestamptz="timestamptz",r.timetz="timetz",r.tsrange="tsrange",r.tstzrange="tstzrange"})(De||(De={}));const Rm=(r,a,s={})=>{var l;const c=(l=s.skipTypes)!==null&&l!==void 0?l:[];return a?Object.keys(a).reduce((h,d)=>(h[d]=hw(d,r,a,c),h),{}):{}},hw=(r,a,s,l)=>{const c=a.find(g=>g.name===r),h=c==null?void 0:c.type,d=s[r];return h&&!l.includes(h)?Oy(h,d):yh(d)},Oy=(r,a)=>{if(r.charAt(0)==="_"){const s=r.slice(1,r.length);return vw(a,s)}switch(r){case De.bool:return dw(a);case De.float4:case De.float8:case De.int2:case De.int4:case De.int8:case De.numeric:case De.oid:return fw(a);case De.json:case De.jsonb:return gw(a);case De.timestamp:return mw(a);case De.abstime:case De.date:case De.daterange:case De.int4range:case De.int8range:case De.money:case De.reltime:case De.text:case De.time:case De.timestamptz:case De.timetz:case De.tsrange:case De.tstzrange:return yh(a);default:return yh(a)}},yh=r=>r,dw=r=>{switch(r){case"t":return!0;case"f":return!1;default:return r}},fw=r=>{if(typeof r=="string"){const a=parseFloat(r);if(!Number.isNaN(a))return a}return r},gw=r=>{if(typeof r=="string")try{return JSON.parse(r)}catch{return r}return r},vw=(r,a)=>{if(typeof r!="string")return r;const s=r.length-1,l=r[s];if(r[0]==="{"&&l==="}"){let h;const d=r.slice(1,s);try{h=JSON.parse("["+d+"]")}catch{h=d?d.split(","):[]}return h.map(g=>Oy(a,g))}return r},mw=r=>typeof r=="string"?r.replace(" ","T"):r,Ry=r=>{const a=new URL(r);return a.protocol=a.protocol.replace(/^ws/i,"http"),a.pathname=a.pathname.replace(/\/+$/,"").replace(/\/socket\/websocket$/i,"").replace(/\/socket$/i,"").replace(/\/websocket$/i,""),a.pathname===""||a.pathname==="/"?a.pathname="/api/broadcast":a.pathname=a.pathname+"/api/broadcast",a.href};var er=r=>typeof r=="function"?r:function(){return r},yw=typeof self<"u"?self:null,Qi=typeof window<"u"?window:null,pn=yw||Qi||globalThis,pw="2.0.0",bw=1e4,_w=1e3,ww=100,bn={connecting:0,open:1,closing:2,closed:3},St={closed:"closed",errored:"errored",joined:"joined",joining:"joining",leaving:"leaving"},Hn={close:"phx_close",error:"phx_error",join:"phx_join",reply:"phx_reply",leave:"phx_leave"},ph={longpoll:"longpoll",websocket:"websocket"},Sw={complete:4},bh="base64url.bearer.phx.",Zl=class{constructor(r,a,s,l){this.channel=r,this.event=a,this.payload=s||function(){return{}},this.receivedResp=null,this.timeout=l,this.timeoutTimer=null,this.recHooks=[],this.sent=!1,this.ref=void 0}resend(r){this.timeout=r,this.reset(),this.send()}send(){this.hasReceived("timeout")||(this.startTimeout(),this.sent=!0,this.channel.socket.push({topic:this.channel.topic,event:this.event,payload:this.payload(),ref:this.ref,join_ref:this.channel.joinRef()}))}receive(r,a){return this.hasReceived(r)&&a(this.receivedResp.response),this.recHooks.push({status:r,callback:a}),this}reset(){this.cancelRefEvent(),this.ref=null,this.refEvent=null,this.receivedResp=null,this.sent=!1}destroy(){this.cancelRefEvent(),this.cancelTimeout()}matchReceive({status:r,response:a,_ref:s}){this.recHooks.filter(l=>l.status===r).forEach(l=>l.callback(a))}cancelRefEvent(){this.refEvent&&this.channel.off(this.refEvent)}cancelTimeout(){clearTimeout(this.timeoutTimer),this.timeoutTimer=null}startTimeout(){this.timeoutTimer&&this.cancelTimeout(),this.ref=this.channel.socket.makeRef(),this.refEvent=this.channel.replyEventName(this.ref),this.channel.on(this.refEvent,r=>{this.cancelRefEvent(),this.cancelTimeout(),this.receivedResp=r,this.matchReceive(r)}),this.timeoutTimer=setTimeout(()=>{this.trigger("timeout",{})},this.timeout)}hasReceived(r){return this.receivedResp&&this.receivedResp.status===r}trigger(r,a){this.channel.trigger(this.refEvent,{status:r,response:a})}},Cy=class{constructor(r,a){this.callback=r,this.timerCalc=a,this.timer=void 0,this.tries=0}reset(){this.tries=0,clearTimeout(this.timer)}scheduleTimeout(){clearTimeout(this.timer),this.timer=setTimeout(()=>{this.tries=this.tries+1,this.callback()},this.timerCalc(this.tries+1))}},Tw=class{constructor(r,a,s){this.state=St.closed,this.topic=r,this.params=er(a||{}),this.socket=s,this.bindings=[],this.bindingRef=0,this.timeout=this.socket.timeout,this.joinedOnce=!1,this.joinPush=new Zl(this,Hn.join,this.params,this.timeout),this.pushBuffer=[],this.stateChangeRefs=[],this.rejoinTimer=new Cy(()=>{this.socket.isConnected()&&this.rejoin()},this.socket.rejoinAfterMs),this.stateChangeRefs.push(this.socket.onError(()=>this.rejoinTimer.reset())),this.stateChangeRefs.push(this.socket.onOpen(()=>{this.rejoinTimer.reset(),this.isErrored()&&this.rejoin()})),this.joinPush.receive("ok",()=>{this.state=St.joined,this.rejoinTimer.reset(),this.pushBuffer.forEach(l=>l.send()),this.pushBuffer=[]}),this.joinPush.receive("error",l=>{this.state=St.errored,this.socket.hasLogger()&&this.socket.log("channel",`error ${this.topic}`,l),this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.onClose(()=>{this.rejoinTimer.reset(),this.socket.hasLogger()&&this.socket.log("channel",`close ${this.topic}`),this.state=St.closed,this.socket.remove(this)}),this.onError(l=>{this.socket.hasLogger()&&this.socket.log("channel",`error ${this.topic}`,l),this.isJoining()&&this.joinPush.reset(),this.state=St.errored,this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.joinPush.receive("timeout",()=>{this.socket.hasLogger()&&this.socket.log("channel",`timeout ${this.topic}`,this.joinPush.timeout),new Zl(this,Hn.leave,er({}),this.timeout).send(),this.state=St.errored,this.joinPush.reset(),this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.on(Hn.reply,(l,c)=>{this.trigger(this.replyEventName(c),l)})}join(r=this.timeout){if(this.joinedOnce)throw new Error("tried to join multiple times. 'join' can only be called a single time per channel instance");return this.timeout=r,this.joinedOnce=!0,this.rejoin(),this.joinPush}teardown(){this.pushBuffer.forEach(r=>r.destroy()),this.pushBuffer=[],this.rejoinTimer.reset(),this.joinPush.destroy(),this.state=St.closed,this.bindings=[]}onClose(r){this.on(Hn.close,r)}onError(r){return this.on(Hn.error,a=>r(a))}on(r,a){let s=this.bindingRef++;return this.bindings.push({event:r,ref:s,callback:a}),s}off(r,a){this.bindings=this.bindings.filter(s=>!(s.event===r&&(typeof a>"u"||a===s.ref)))}canPush(){return this.socket.isConnected()&&this.isJoined()}push(r,a,s=this.timeout){if(a=a||{},!this.joinedOnce)throw new Error(`tried to push '${r}' to '${this.topic}' before joining. Use channel.join() before pushing events`);let l=new Zl(this,r,function(){return a},s);return this.canPush()?l.send():(l.startTimeout(),this.pushBuffer.push(l)),l}leave(r=this.timeout){this.rejoinTimer.reset(),this.joinPush.cancelTimeout(),this.state=St.leaving;let a=()=>{this.socket.hasLogger()&&this.socket.log("channel",`leave ${this.topic}`),this.trigger(Hn.close,"leave")},s=new Zl(this,Hn.leave,er({}),r);return s.receive("ok",()=>a()).receive("timeout",()=>a()),s.send(),this.canPush()||s.trigger("ok",{}),s}onMessage(r,a,s){return a}filterBindings(r,a,s){return!0}isMember(r,a,s,l){return this.topic!==r?!1:l&&l!==this.joinRef()?(this.socket.hasLogger()&&this.socket.log("channel","dropping outdated message",{topic:r,event:a,payload:s,joinRef:l}),!1):!0}joinRef(){return this.joinPush.ref}rejoin(r=this.timeout){this.isLeaving()||(this.socket.leaveOpenTopic(this.topic),this.state=St.joining,this.joinPush.resend(r))}trigger(r,a,s,l){let c=this.onMessage(r,a,s,l);if(a&&!c)throw new Error("channel onMessage callbacks must return the payload, modified or unmodified");let h=this.bindings.filter(d=>d.event===r&&this.filterBindings(d,a,s));for(let d=0;d<h.length;d++)h[d].callback(c,s,l||this.joinRef())}replyEventName(r){return`chan_reply_${r}`}isClosed(){return this.state===St.closed}isErrored(){return this.state===St.errored}isJoined(){return this.state===St.joined}isJoining(){return this.state===St.joining}isLeaving(){return this.state===St.leaving}},oo=class{static request(r,a,s,l,c,h,d){if(pn.XDomainRequest){let g=new pn.XDomainRequest;return this.xdomainRequest(g,r,a,l,c,h,d)}else if(pn.XMLHttpRequest){let g=new pn.XMLHttpRequest;return this.xhrRequest(g,r,a,s,l,c,h,d)}else{if(pn.fetch&&pn.AbortController)return this.fetchRequest(r,a,s,l,c,h,d);throw new Error("No suitable XMLHttpRequest implementation found")}}static fetchRequest(r,a,s,l,c,h,d){let g={method:r,headers:s,body:l},v=null;return c&&(v=new AbortController,setTimeout(()=>v.abort(),c),g.signal=v.signal),pn.fetch(a,g).then(m=>m.text()).then(m=>this.parseJSON(m)).then(m=>d&&d(m)).catch(m=>{m.name==="AbortError"&&h?h():d&&d(null)}),v}static xdomainRequest(r,a,s,l,c,h,d){return r.timeout=c,r.open(a,s),r.onload=()=>{let g=this.parseJSON(r.responseText);d&&d(g)},h&&(r.ontimeout=h),r.onprogress=()=>{},r.send(l),r}static xhrRequest(r,a,s,l,c,h,d,g){r.open(a,s,!0),r.timeout=h;for(let[v,m]of Object.entries(l))r.setRequestHeader(v,m);return r.onerror=()=>g&&g(null),r.onreadystatechange=()=>{if(r.readyState===Sw.complete&&g){let v=this.parseJSON(r.responseText);g(v)}},d&&(r.ontimeout=d),r.send(c),r}static parseJSON(r){if(!r||r==="")return null;try{return JSON.parse(r)}catch{return console&&console.log("failed to parse JSON response",r),null}}static serialize(r,a){let s=[];for(var l in r){if(!Object.prototype.hasOwnProperty.call(r,l))continue;let c=a?`${a}[${l}]`:l,h=r[l];typeof h=="object"?s.push(this.serialize(h,c)):s.push(encodeURIComponent(c)+"="+encodeURIComponent(h))}return s.join("&")}static appendParams(r,a){if(Object.keys(a).length===0)return r;let s=r.match(/\?/)?"&":"?";return`${r}${s}${this.serialize(a)}`}},Ew=r=>{let a="",s=new Uint8Array(r),l=s.byteLength;for(let c=0;c<l;c++)a+=String.fromCharCode(s[c]);return btoa(a)},$i=class{constructor(r,a){a&&a.length===2&&a[1].startsWith(bh)&&(this.authToken=atob(a[1].slice(bh.length))),this.endPoint=null,this.token=null,this.skipHeartbeat=!0,this.reqs=new Set,this.awaitingBatchAck=!1,this.currentBatch=null,this.currentBatchTimer=null,this.batchBuffer=[],this.onopen=function(){},this.onerror=function(){},this.onmessage=function(){},this.onclose=function(){},this.pollEndpoint=this.normalizeEndpoint(r),this.readyState=bn.connecting,setTimeout(()=>this.poll(),0)}normalizeEndpoint(r){return r.replace("ws://","http://").replace("wss://","https://").replace(new RegExp("(.*)/"+ph.websocket),"$1/"+ph.longpoll)}endpointURL(){return oo.appendParams(this.pollEndpoint,{token:this.token})}closeAndRetry(r,a,s){this.close(r,a,s),this.readyState=bn.connecting}ontimeout(){this.onerror("timeout"),this.closeAndRetry(1005,"timeout",!1)}isActive(){return this.readyState===bn.open||this.readyState===bn.connecting}poll(){const r={Accept:"application/json"};this.authToken&&(r["X-Phoenix-AuthToken"]=this.authToken),this.ajax("GET",r,null,()=>this.ontimeout(),a=>{if(a){var{status:s,token:l,messages:c}=a;if(s===410&&this.token!==null){this.onerror(410),this.closeAndRetry(3410,"session_gone",!1);return}this.token=l}else s=0;switch(s){case 200:c.forEach(h=>{setTimeout(()=>this.onmessage({data:h}),0)}),this.poll();break;case 204:this.poll();break;case 410:this.readyState=bn.open,this.onopen({}),this.poll();break;case 403:this.onerror(403),this.close(1008,"forbidden",!1);break;case 0:case 500:this.onerror(500),this.closeAndRetry(1011,"internal server error",500);break;default:throw new Error(`unhandled poll status ${s}`)}})}send(r){typeof r!="string"&&(r=Ew(r)),this.currentBatch?this.currentBatch.push(r):this.awaitingBatchAck?this.batchBuffer.push(r):(this.currentBatch=[r],this.currentBatchTimer=setTimeout(()=>{this.batchSend(this.currentBatch),this.currentBatch=null},0))}batchSend(r,a=0){this.awaitingBatchAck=!0;const s=a+ww,l=r.slice(a,s);this.ajax("POST",{"Content-Type":"application/x-ndjson"},l.join(`
`),()=>this.onerror("timeout"),c=>{!c||c.status!==200?(this.awaitingBatchAck=!1,this.onerror(c&&c.status),this.closeAndRetry(1011,"internal server error",!1)):s<r.length?this.batchSend(r,s):this.batchBuffer.length>0?(this.batchSend(this.batchBuffer),this.batchBuffer=[]):this.awaitingBatchAck=!1})}close(r,a,s){for(let c of this.reqs)c.abort();this.readyState=bn.closed;let l=Object.assign({code:1e3,reason:void 0,wasClean:!0},{code:r,reason:a,wasClean:s});this.batchBuffer=[],clearTimeout(this.currentBatchTimer),this.currentBatchTimer=null,typeof CloseEvent<"u"?this.onclose(new CloseEvent("close",l)):this.onclose(l)}ajax(r,a,s,l,c){let h,d=()=>{this.reqs.delete(h),l()};h=oo.request(r,this.endpointURL(),a,s,this.timeout,d,g=>{this.reqs.delete(h),this.isActive()&&c(g)}),this.reqs.add(h)}},Aw=class rs{constructor(a,s={}){let l=s.events||{state:"presence_state",diff:"presence_diff"};this.state=Object.create(null),this.pendingDiffs=[],this.channel=a,this.joinRef=null,this.caller={onJoin:function(){},onLeave:function(){},onSync:function(){}},this.channel.on(l.state,c=>{let{onJoin:h,onLeave:d,onSync:g}=this.caller;this.joinRef=this.channel.joinRef(),this.state=rs.syncState(this.state,c,h,d),this.pendingDiffs.forEach(v=>{this.state=rs.syncDiff(this.state,v,h,d)}),this.pendingDiffs=[],g()}),this.channel.on(l.diff,c=>{let{onJoin:h,onLeave:d,onSync:g}=this.caller;this.inPendingSyncState()?this.pendingDiffs.push(c):(this.state=rs.syncDiff(this.state,c,h,d),g())})}onJoin(a){this.caller.onJoin=a}onLeave(a){this.caller.onLeave=a}onSync(a){this.caller.onSync=a}list(a){return rs.list(this.state,a)}inPendingSyncState(){return!this.joinRef||this.joinRef!==this.channel.joinRef()}static syncState(a,s,l,c){let h=this.toNullProtoObj(this.clone(a));s=this.toNullProtoObj(s);let d=Object.create(null),g=Object.create(null);return this.map(h,(v,m)=>{s[v]||(g[v]=m)}),this.map(s,(v,m)=>{let p=h[v];if(p){let b=m.metas.map(U=>U.phx_ref),w=p.metas.map(U=>U.phx_ref),T=m.metas.filter(U=>w.indexOf(U.phx_ref)<0),j=p.metas.filter(U=>b.indexOf(U.phx_ref)<0);T.length>0&&(d[v]=m,d[v].metas=T),j.length>0&&(g[v]=this.clone(p),g[v].metas=j)}else d[v]=m}),this.syncDiff(h,{joins:d,leaves:g},l,c)}static syncDiff(a,s,l,c){a=this.toNullProtoObj(a);let{joins:h,leaves:d}=this.clone(s);return l||(l=function(){}),c||(c=function(){}),this.map(h,(g,v)=>{let m=a[g];if(a[g]=this.clone(v),m){let p=a[g].metas.map(w=>w.phx_ref),b=m.metas.filter(w=>p.indexOf(w.phx_ref)<0);a[g].metas.unshift(...b)}l(g,m,v)}),this.map(d,(g,v)=>{let m=a[g];if(!m)return;let p=v.metas.map(b=>b.phx_ref);m.metas=m.metas.filter(b=>p.indexOf(b.phx_ref)<0),c(g,m,v),m.metas.length===0&&delete a[g]}),a}static list(a,s){return s||(s=function(l,c){return c}),this.map(a,(l,c)=>s(l,c))}static map(a,s){return Object.getOwnPropertyNames(a).map(l=>s(l,a[l]))}static toNullProtoObj(a){if(Object.getPrototypeOf(a)===null)return a;let s=Object.create(null);return Object.getOwnPropertyNames(a).forEach(l=>{s[l]=a[l]}),s}static clone(a){return JSON.parse(JSON.stringify(a))}},Fl={HEADER_LENGTH:1,META_LENGTH:4,KINDS:{push:0,reply:1,broadcast:2},encode(r,a){if(r.payload.constructor===ArrayBuffer)return a(this.binaryEncode(r));{let s=[r.join_ref,r.ref,r.topic,r.event,r.payload];return a(JSON.stringify(s))}},decode(r,a){if(r.constructor===ArrayBuffer)return a(this.binaryDecode(r));{let[s,l,c,h,d]=JSON.parse(r);return a({join_ref:s,ref:l,topic:c,event:h,payload:d})}},binaryEncode(r){let{join_ref:a,ref:s,event:l,topic:c,payload:h}=r,d=new TextEncoder,g=d.encode(a),v=d.encode(s),m=d.encode(c),p=d.encode(l);this.assertFieldSize(g.byteLength,"join_ref"),this.assertFieldSize(v.byteLength,"ref"),this.assertFieldSize(m.byteLength,"topic"),this.assertFieldSize(p.byteLength,"event");let b=this.META_LENGTH+g.byteLength+v.byteLength+m.byteLength+p.byteLength,w=new ArrayBuffer(this.HEADER_LENGTH+b),T=new Uint8Array(w),j=new DataView(w),U=0;j.setUint8(U++,this.KINDS.push),j.setUint8(U++,g.byteLength),j.setUint8(U++,v.byteLength),j.setUint8(U++,m.byteLength),j.setUint8(U++,p.byteLength),T.set(g,U),U+=g.byteLength,T.set(v,U),U+=v.byteLength,T.set(m,U),U+=m.byteLength,T.set(p,U),U+=p.byteLength;var D=new Uint8Array(w.byteLength+h.byteLength);return D.set(T,0),D.set(new Uint8Array(h),w.byteLength),D.buffer},assertFieldSize(r,a){if(r>255)throw new Error(`unable to convert ${a} to binary: must be less than or equal to 255 bytes, but is ${r} bytes`)},binaryDecode(r){let a=new DataView(r),s=a.getUint8(0),l=new TextDecoder;switch(s){case this.KINDS.push:return this.decodePush(r,a,l);case this.KINDS.reply:return this.decodeReply(r,a,l);case this.KINDS.broadcast:return this.decodeBroadcast(r,a,l)}},decodePush(r,a,s){let l=a.getUint8(1),c=a.getUint8(2),h=a.getUint8(3),d=this.HEADER_LENGTH+this.META_LENGTH-1,g=s.decode(r.slice(d,d+l));d=d+l;let v=s.decode(r.slice(d,d+c));d=d+c;let m=s.decode(r.slice(d,d+h));d=d+h;let p=r.slice(d,r.byteLength);return{join_ref:g,ref:null,topic:v,event:m,payload:p}},decodeReply(r,a,s){let l=a.getUint8(1),c=a.getUint8(2),h=a.getUint8(3),d=a.getUint8(4),g=this.HEADER_LENGTH+this.META_LENGTH,v=s.decode(r.slice(g,g+l));g=g+l;let m=s.decode(r.slice(g,g+c));g=g+c;let p=s.decode(r.slice(g,g+h));g=g+h;let b=s.decode(r.slice(g,g+d));g=g+d;let w=r.slice(g,r.byteLength),T={status:b,response:w};return{join_ref:v,ref:m,topic:p,event:Hn.reply,payload:T}},decodeBroadcast(r,a,s){let l=a.getUint8(1),c=a.getUint8(2),h=this.HEADER_LENGTH+2,d=s.decode(r.slice(h,h+l));h=h+l;let g=s.decode(r.slice(h,h+c));h=h+c;let v=r.slice(h,r.byteLength);return{join_ref:null,ref:null,topic:d,event:g,payload:v}}},Ow=class{constructor(r,a={}){this.stateChangeCallbacks={open:[],close:[],error:[],message:[]},this.channels=[],this.sendBuffer=[],this.ref=0,this.fallbackRef=null,this.timeout=a.timeout||bw,this.transport=a.transport||pn.WebSocket||$i,this.conn=void 0,this.primaryPassedHealthCheck=!1,this.longPollFallbackMs=a.longPollFallbackMs,this.fallbackTimer=null;let s=null;try{s=pn&&pn.sessionStorage}catch{}this.sessionStore=a.sessionStorage||s,this.establishedConnections=0,this.defaultEncoder=Fl.encode.bind(Fl),this.defaultDecoder=Fl.decode.bind(Fl),this.closeWasClean=!0,this.disconnecting=!1,this.binaryType=a.binaryType||"arraybuffer",this.connectClock=1,this.pageHidden=!1,this.encode=void 0,this.decode=void 0,this.transport!==$i?(this.encode=a.encode||this.defaultEncoder,this.decode=a.decode||this.defaultDecoder):(this.encode=this.defaultEncoder,this.decode=this.defaultDecoder);let l=null;Qi&&Qi.addEventListener&&(Qi.addEventListener("pagehide",c=>{this.conn&&(this.disconnect(),l=this.connectClock)}),Qi.addEventListener("pageshow",c=>{l===this.connectClock&&(l=null,this.connect())}),Qi.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?this.pageHidden=!0:(this.pageHidden=!1,!this.isConnected()&&!this.closeWasClean&&this.teardown(()=>this.connect()))})),this.heartbeatIntervalMs=a.heartbeatIntervalMs||3e4,this.autoSendHeartbeat=a.autoSendHeartbeat??!0,this.heartbeatCallback=a.heartbeatCallback??(()=>{}),this.rejoinAfterMs=c=>a.rejoinAfterMs?a.rejoinAfterMs(c):[1e3,2e3,5e3][c-1]||1e4,this.reconnectAfterMs=c=>a.reconnectAfterMs?a.reconnectAfterMs(c):[10,50,100,150,200,250,500,1e3,2e3][c-1]||5e3,this.logger=a.logger||null,!this.logger&&a.debug&&(this.logger=(c,h,d)=>{console.log(`${c}: ${h}`,d)}),this.longpollerTimeout=a.longpollerTimeout||2e4,this.params=er(a.params||{}),this.endPoint=`${r}/${ph.websocket}`,this.vsn=a.vsn||pw,this.heartbeatTimeoutTimer=null,this.heartbeatTimer=null,this.heartbeatSentAt=null,this.pendingHeartbeatRef=null,this.reconnectTimer=new Cy(()=>{if(this.pageHidden){this.log("Not reconnecting as page is hidden!"),this.teardown();return}this.teardown(async()=>{a.beforeReconnect&&await a.beforeReconnect(),this.connect()})},this.reconnectAfterMs),this.authToken=a.authToken&&er(a.authToken)}getLongPollTransport(){return $i}replaceTransport(r){this.connectClock++,this.closeWasClean=!0,clearTimeout(this.fallbackTimer),this.reconnectTimer.reset(),this.conn&&(this.conn.close(),this.conn=null),this.transport=r}protocol(){return location.protocol.match(/^https/)?"wss":"ws"}endPointURL(){let r=oo.appendParams(oo.appendParams(this.endPoint,this.params()),{vsn:this.vsn});return r.charAt(0)!=="/"?r:r.charAt(1)==="/"?`${this.protocol()}:${r}`:`${this.protocol()}://${location.host}${r}`}disconnect(r,a,s){this.connectClock++,this.disconnecting=!0,this.closeWasClean=!0,clearTimeout(this.fallbackTimer),this.reconnectTimer.reset(),this.teardown(()=>{this.disconnecting=!1,r&&r()},a,s)}connect(r){r&&(console&&console.log("passing params to connect is deprecated. Instead pass :params to the Socket constructor"),this.params=er(r)),!(this.conn&&!this.disconnecting)&&(this.longPollFallbackMs&&this.transport!==$i?this.connectWithFallback($i,this.longPollFallbackMs):this.transportConnect())}log(r,a,s){this.logger&&this.logger(r,a,s)}hasLogger(){return this.logger!==null}onOpen(r){let a=this.makeRef();return this.stateChangeCallbacks.open.push([a,r]),a}onClose(r){let a=this.makeRef();return this.stateChangeCallbacks.close.push([a,r]),a}onError(r){let a=this.makeRef();return this.stateChangeCallbacks.error.push([a,r]),a}onMessage(r){let a=this.makeRef();return this.stateChangeCallbacks.message.push([a,r]),a}onHeartbeat(r){this.heartbeatCallback=r}ping(r){if(!this.isConnected())return!1;let a=this.makeRef(),s=Date.now();this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:a});let l=this.onMessage(c=>{c.ref===a&&(this.off([l]),r(Date.now()-s))});return!0}transportName(r){switch(r){case $i:return"LongPoll";default:return r.name}}transportConnect(){this.connectClock++,this.closeWasClean=!1;let r;this.authToken&&(r=["phoenix",`${bh}${btoa(this.authToken()).replace(/=/g,"")}`]),this.conn=new this.transport(this.endPointURL(),r),this.conn.binaryType=this.binaryType,this.conn.timeout=this.longpollerTimeout,this.conn.onopen=()=>this.onConnOpen(),this.conn.onerror=a=>this.onConnError(a),this.conn.onmessage=a=>this.onConnMessage(a),this.conn.onclose=a=>this.onConnClose(a)}getSession(r){return this.sessionStore&&this.sessionStore.getItem(r)}storeSession(r,a){this.sessionStore&&this.sessionStore.setItem(r,a)}connectWithFallback(r,a=2500){clearTimeout(this.fallbackTimer);let s=!1,l=!0,c,h,d=this.transportName(r),g=v=>{this.log("transport",`falling back to ${d}...`,v),this.off([c,h]),l=!1,this.replaceTransport(r),this.transportConnect()};if(this.getSession(`phx:fallback:${d}`))return g("memorized");this.fallbackTimer=setTimeout(g,a),h=this.onError(v=>{this.log("transport","error",v),l&&!s&&(clearTimeout(this.fallbackTimer),g(v))}),this.fallbackRef&&this.off([this.fallbackRef]),this.fallbackRef=this.onOpen(()=>{if(s=!0,!l){let v=this.transportName(r);return this.primaryPassedHealthCheck||this.storeSession(`phx:fallback:${v}`,"true"),this.log("transport",`established ${v} fallback`)}clearTimeout(this.fallbackTimer),this.fallbackTimer=setTimeout(g,a),this.ping(v=>{this.log("transport","connected to primary after",v),this.primaryPassedHealthCheck=!0,clearTimeout(this.fallbackTimer)})}),this.transportConnect()}clearHeartbeats(){clearTimeout(this.heartbeatTimer),clearTimeout(this.heartbeatTimeoutTimer)}onConnOpen(){this.hasLogger()&&this.log("transport",`connected to ${this.endPointURL()}`),this.closeWasClean=!1,this.disconnecting=!1,this.establishedConnections++,this.flushSendBuffer(),this.reconnectTimer.reset(),this.autoSendHeartbeat&&this.resetHeartbeat(),this.triggerStateCallbacks("open")}heartbeatTimeout(){if(this.pendingHeartbeatRef){this.pendingHeartbeatRef=null,this.heartbeatSentAt=null,this.hasLogger()&&this.log("transport","heartbeat timeout. Attempting to re-establish connection");try{this.heartbeatCallback("timeout")}catch(r){this.log("error","error in heartbeat callback",r)}this.triggerChanError(new Error("heartbeat timeout")),this.closeWasClean=!1,this.teardown(()=>this.reconnectTimer.scheduleTimeout(),_w,"heartbeat timeout")}}resetHeartbeat(){this.conn&&this.conn.skipHeartbeat||(this.pendingHeartbeatRef=null,this.clearHeartbeats(),this.heartbeatTimer=setTimeout(()=>this.sendHeartbeat(),this.heartbeatIntervalMs))}teardown(r,a,s){if(!this.conn)return r&&r();const l=this.conn;this.waitForBufferDone(l,()=>{a?l.close(a,s||""):l.close(),this.waitForSocketClosed(l,()=>{this.conn===l&&(this.conn.onopen=function(){},this.conn.onerror=function(){},this.conn.onmessage=function(){},this.conn.onclose=function(){},this.conn=null),r&&r()})})}waitForBufferDone(r,a,s=1){if(s===5||!r.bufferedAmount){a();return}setTimeout(()=>{this.waitForBufferDone(r,a,s+1)},150*s)}waitForSocketClosed(r,a,s=1){if(s===5||r.readyState===bn.closed){a();return}setTimeout(()=>{this.waitForSocketClosed(r,a,s+1)},150*s)}onConnClose(r){this.conn&&(this.conn.onclose=()=>{}),this.hasLogger()&&this.log("transport","close",r),this.triggerChanError(r),this.clearHeartbeats(),this.closeWasClean||this.reconnectTimer.scheduleTimeout(),this.triggerStateCallbacks("close",r)}onConnError(r){this.hasLogger()&&this.log("transport","error",r);let a=this.transport,s=this.establishedConnections;this.triggerStateCallbacks("error",r,a,s),(a===this.transport||s>0)&&this.triggerChanError(r)}triggerChanError(r){this.channels.forEach(a=>{a.isErrored()||a.isLeaving()||a.isClosed()||a.trigger(Hn.error,r)})}connectionState(){switch(this.conn&&this.conn.readyState){case bn.connecting:return"connecting";case bn.open:return"open";case bn.closing:return"closing";default:return"closed"}}isConnected(){return this.connectionState()==="open"}remove(r){this.off(r.stateChangeRefs),this.channels=this.channels.filter(a=>a!==r)}off(r){for(let a in this.stateChangeCallbacks)this.stateChangeCallbacks[a]=this.stateChangeCallbacks[a].filter(([s])=>r.indexOf(s)===-1)}channel(r,a={}){let s=new Tw(r,a,this);return this.channels.push(s),s}push(r){if(this.hasLogger()){let{topic:a,event:s,payload:l,ref:c,join_ref:h}=r;this.log("push",`${a} ${s} (${h}, ${c})`,l)}this.isConnected()?this.encode(r,a=>this.conn.send(a)):this.sendBuffer.push(()=>this.encode(r,a=>this.conn.send(a)))}makeRef(){let r=this.ref+1;return r===this.ref?this.ref=0:this.ref=r,this.ref.toString()}sendHeartbeat(){if(!this.isConnected()){try{this.heartbeatCallback("disconnected")}catch(r){this.log("error","error in heartbeat callback",r)}return}if(this.pendingHeartbeatRef){this.heartbeatTimeout();return}this.pendingHeartbeatRef=this.makeRef(),this.heartbeatSentAt=Date.now(),this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:this.pendingHeartbeatRef});try{this.heartbeatCallback("sent")}catch(r){this.log("error","error in heartbeat callback",r)}this.heartbeatTimeoutTimer=setTimeout(()=>this.heartbeatTimeout(),this.heartbeatIntervalMs)}flushSendBuffer(){this.isConnected()&&this.sendBuffer.length>0&&(this.sendBuffer.forEach(r=>r()),this.sendBuffer=[])}onConnMessage(r){this.decode(r.data,a=>{let{topic:s,event:l,payload:c,ref:h,join_ref:d}=a;if(h&&h===this.pendingHeartbeatRef){const g=this.heartbeatSentAt?Date.now()-this.heartbeatSentAt:void 0;this.clearHeartbeats();try{this.heartbeatCallback(c.status==="ok"?"ok":"error",g)}catch(v){this.log("error","error in heartbeat callback",v)}this.pendingHeartbeatRef=null,this.heartbeatSentAt=null,this.autoSendHeartbeat&&(this.heartbeatTimer=setTimeout(()=>this.sendHeartbeat(),this.heartbeatIntervalMs))}this.hasLogger()&&this.log("receive",`${c.status||""} ${s} ${l} ${h&&"("+h+")"||""}`.trim(),c);for(let g=0;g<this.channels.length;g++){const v=this.channels[g];v.isMember(s,l,c,d)&&v.trigger(l,c,h,d)}this.triggerStateCallbacks("message",a)})}triggerStateCallbacks(r,...a){try{this.stateChangeCallbacks[r].forEach(([s,l])=>{try{l(...a)}catch(c){this.log("error",`error in ${r} callback`,c)}})}catch(s){this.log("error",`error triggering ${r} callbacks`,s)}}leaveOpenTopic(r){let a=this.channels.find(s=>s.topic===r&&(s.isJoined()||s.isJoining()));a&&(this.hasLogger()&&this.log("transport",`leaving duplicate topic "${r}"`),a.leave())}};class ls{constructor(a,s){const l=Cw(s);this.presence=new Aw(a.getChannel(),l),this.presence.onJoin((c,h,d)=>{const g=ls.onJoinPayload(c,h,d);a.getChannel().trigger("presence",g)}),this.presence.onLeave((c,h,d)=>{const g=ls.onLeavePayload(c,h,d);a.getChannel().trigger("presence",g)}),this.presence.onSync(()=>{a.getChannel().trigger("presence",{event:"sync"})})}get state(){return ls.transformState(this.presence.state)}static transformState(a){return a=Rw(a),Object.getOwnPropertyNames(a).reduce((s,l)=>{const c=a[l];return s[l]=ro(c),s},{})}static onJoinPayload(a,s,l){const c=Cm(s),h=ro(l);return{event:"join",key:a,currentPresences:c,newPresences:h}}static onLeavePayload(a,s,l){const c=Cm(s),h=ro(l);return{event:"leave",key:a,currentPresences:c,leftPresences:h}}}function ro(r){return r.metas.map(a=>{const s=Object.getOwnPropertyDescriptors(a),l=Object.defineProperties({},s);return l.presence_ref=l.phx_ref,delete l.phx_ref,delete l.phx_ref_prev,l})}function Rw(r){return JSON.parse(JSON.stringify(r))}function Cw(r){return(r==null?void 0:r.events)&&{events:r.events}}function Cm(r){return r!=null&&r.metas?ro(r):[]}var xm;(function(r){r.SYNC="sync",r.JOIN="join",r.LEAVE="leave"})(xm||(xm={}));class xw{get state(){return this.presenceAdapter.state}constructor(a,s){this.channel=a,this.presenceAdapter=new ls(this.channel.channelAdapter,s)}}function kw(r){if(r instanceof Error)return r;if(typeof r=="string")return new Error(r);if(r&&typeof r=="object"){const a=r;if(typeof a.code=="number"){const s=typeof a.reason=="string"&&a.reason?` (${a.reason})`:"";return new Error(`socket closed: ${a.code}${s}`,{cause:r})}return new Error("channel error: transport failure",{cause:r})}return new Error("channel error: connection lost")}class Nw{constructor(a,s,l){const c=jw(l);this.channel=a.getSocket().channel(s,c),this.socket=a}get state(){return this.channel.state}set state(a){this.channel.state=a}get joinedOnce(){return this.channel.joinedOnce}get joinPush(){return this.channel.joinPush}get rejoinTimer(){return this.channel.rejoinTimer}on(a,s){return this.channel.on(a,s)}off(a,s){this.channel.off(a,s)}subscribe(a){return this.channel.join(a)}unsubscribe(a){return this.channel.leave(a)}teardown(){this.channel.teardown()}onClose(a){this.channel.onClose(a)}onError(a){return this.channel.onError(a)}push(a,s,l){let c;try{c=this.channel.push(a,s,l)}catch{throw new Error(`tried to push '${a}' to '${this.channel.topic}' before joining. Use channel.subscribe() before pushing events`)}if(this.channel.pushBuffer.length>cw){const h=this.channel.pushBuffer.shift();h.cancelTimeout(),this.socket.log("channel",`discarded push due to buffer overflow: ${h.event}`,h.payload())}return c}updateJoinPayload(a){const s=this.channel.joinPush.payload();this.channel.joinPush.payload=()=>Object.assign(Object.assign({},s),a)}canPush(){return this.socket.isConnected()&&this.state===_a.joined}isJoined(){return this.state===_a.joined}isJoining(){return this.state===_a.joining}isClosed(){return this.state===_a.closed}isLeaving(){return this.state===_a.leaving}updateFilterBindings(a){this.channel.filterBindings=a}updatePayloadTransform(a){this.channel.onMessage=a}getChannel(){return this.channel}}function jw(r){return{config:Object.assign({broadcast:{ack:!1,self:!1},presence:{key:"",enabled:!1},private:!1},r.config)}}const Dw=/[,()"\\]/,Uw=r=>Dw.test(r)||r!==r.trim(),Mw=r=>`"${r.replace(/\\/g,"\\\\").replace(/"/g,'\\"')}"`,km=r=>{const a=r===null?"null":String(r);return Uw(a)?Mw(a):a},zw=r=>r===null?"null":String(r),Bw=(r,a)=>{if(r==="in"){const s=Array.isArray(a)?a:[a];if(s.length===0)throw new Error("Realtime `in` filter requires at least one value.");return`in.(${Array.from(new Set(s)).map(c=>km(c)).join(",")})`}return r==="is"?`is.${zw(a)}`:`${r}.${km(a)}`};class Lw{constructor(){this.filters=[]}add(a,s,l,c=!1){const h=c?"not.":"";return this.filters.push(`${a}=${h}${Bw(s,l)}`),this}eq(a,s){return this.add(a,"eq",s)}neq(a,s){return this.add(a,"neq",s)}gt(a,s){return this.add(a,"gt",s)}gte(a,s){return this.add(a,"gte",s)}lt(a,s){return this.add(a,"lt",s)}lte(a,s){return this.add(a,"lte",s)}in(a,s){return this.add(a,"in",s)}like(a,s){return this.add(a,"like",s)}ilike(a,s){return this.add(a,"ilike",s)}match(a,s){return this.add(a,"match",s)}imatch(a,s){return this.add(a,"imatch",s)}is(a,s){return this.add(a,"is",s)}isDistinct(a,s){return this.add(a,"isdistinct",s)}not(a,s,l){return this.add(a,s,l,!0)}build(){return this.filters.join(",")}toString(){return this.build()}}var Nm;(function(r){r.ALL="*",r.INSERT="INSERT",r.UPDATE="UPDATE",r.DELETE="DELETE"})(Nm||(Nm={}));var Xa;(function(r){r.BROADCAST="broadcast",r.PRESENCE="presence",r.POSTGRES_CHANGES="postgres_changes",r.SYSTEM="system"})(Xa||(Xa={}));var qn;(function(r){r.SUBSCRIBED="SUBSCRIBED",r.TIMED_OUT="TIMED_OUT",r.CLOSED="CLOSED",r.CHANNEL_ERROR="CHANNEL_ERROR"})(qn||(qn={}));class In{get state(){return this.channelAdapter.state}set state(a){this.channelAdapter.state=a}get joinedOnce(){return this.channelAdapter.joinedOnce}get timeout(){return this.socket.timeout}get joinPush(){return this.channelAdapter.joinPush}get rejoinTimer(){return this.channelAdapter.rejoinTimer}constructor(a,s={config:{}},l){var c,h;if(this.topic=a,this.params=s,this.socket=l,this.bindings={},this.subTopic=a.replace(/^realtime:/i,""),this.params.config=Object.assign({broadcast:{ack:!1,self:!1},presence:{key:"",enabled:!1},private:!1},s.config),this.channelAdapter=new Nw(this.socket.socketAdapter,a,this.params),this.presence=new xw(this),this._onClose(()=>{this.socket._remove(this)}),this._updateFilterTransform(),this.broadcastEndpointURL=Ry(this.socket.socketAdapter.endPointURL()),this.private=this.params.config.private||!1,!this.private&&(!((h=(c=this.params.config)===null||c===void 0?void 0:c.broadcast)===null||h===void 0)&&h.replay))throw new Error(`tried to use replay on public channel '${this.topic}'. It must be a private channel.`)}subscribe(a,s=this.timeout){var l,c,h,d;if(this.socket.isConnected()||this.socket.connect(),this.channelAdapter.isClosed()){const{config:{broadcast:g,presence:v,private:m,postgres_changes_options:p}}=this.params,b=(c=(l=this.bindings.postgres_changes)===null||l===void 0?void 0:l.map(D=>D.filter))!==null&&c!==void 0?c:[],w=!!this.bindings[Xa.PRESENCE]&&this.bindings[Xa.PRESENCE].length>0||((h=this.params.config.presence)===null||h===void 0?void 0:h.enabled)===!0,T={},j=Object.assign({broadcast:g,presence:Object.assign(Object.assign({},v),{enabled:w}),postgres_changes:b,private:m},p?{postgres_changes_options:p}:{});this.socket.accessTokenValue&&(T.access_token=this.socket.accessTokenValue),this._onError(D=>{a==null||a(qn.CHANNEL_ERROR,kw(D))}),this._onClose(()=>a==null?void 0:a(qn.CLOSED)),this.updateJoinPayload(Object.assign({config:j},T)),this._updateFilterMessage();const U=p!=null&&p.wait&&b.length>0?Math.max(s,((d=p.timeout)!==null&&d!==void 0?d:ow)+uw):s;this.channelAdapter.subscribe(U).receive("ok",async({postgres_changes:D})=>{if(this.socket._isManualToken()||this.socket.setAuth(),D===void 0){a==null||a(qn.SUBSCRIBED);return}this._updatePostgresBindings(D,a)}).receive("error",D=>{this.state=_a.errored;const L=Object.values(D).join(", ")||"error";a==null||a(qn.CHANNEL_ERROR,new Error(L,{cause:D}))}).receive("timeout",()=>{a==null||a(qn.TIMED_OUT)})}return this}_updatePostgresBindings(a,s){var l;const c=this.bindings.postgres_changes,h=(l=c==null?void 0:c.length)!==null&&l!==void 0?l:0,d=[];for(let g=0;g<h;g++){const v=c[g],{filter:{event:m,schema:p,table:b,filter:w}}=v,T=a&&a[g];if(T&&T.event===m&&In.isFilterValueEqual(T.schema,p)&&In.isFilterValueEqual(T.table,b)&&In.isFilterValueEqual(T.filter,w))d.push(Object.assign(Object.assign({},v),{id:T.id}));else{this.unsubscribe(),this.state=_a.errored,s==null||s(qn.CHANNEL_ERROR,new Error("mismatch between server and client bindings for postgres changes"));return}}this.bindings.postgres_changes=d,this.state!=_a.errored&&s&&s(qn.SUBSCRIBED)}presenceState(){return this.presence.state}async track(a,s={}){return await this.send({type:"presence",event:"track",payload:a},s)}async untrack(a={}){return await this.send({type:"presence",event:"untrack"},a)}on(a,s,l){const c=this.channelAdapter.isJoined()||this.channelAdapter.isJoining(),h=a===Xa.PRESENCE||a===Xa.POSTGRES_CHANGES;if(c&&h)throw this.socket.log("channel",`cannot add \`${a}\` callbacks for ${this.topic} after \`subscribe()\`.`),new Error(`cannot add \`${a}\` callbacks for ${this.topic} after \`subscribe()\`.`);return this._on(a,s,l)}async httpSend(a,s,l={}){var c;if(s==null)return Promise.reject(new Error("Payload is required for httpSend()"));const h=s instanceof ArrayBuffer||ArrayBuffer.isView(s),d={apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":h?"application/octet-stream":"application/json"};this.socket.accessTokenValue&&(d.Authorization=`Bearer ${this.socket.accessTokenValue}`);const g=new URL(this.broadcastEndpointURL);if(g.pathname+=`/${encodeURIComponent(this.subTopic)}/events/${encodeURIComponent(a)}`,this.private&&g.searchParams.set("private","true"),l.persist){if(!this.private)return Promise.reject(new Error("Realtime httpSend() cannot store a message on a public channel."));const b=typeof l.persist=="object"?l.persist.ttl:void 0;b===void 0?g.searchParams.set("persist","true"):g.searchParams.set("persist[ttl]",String(b))}const v={method:"POST",headers:d,body:h?s:JSON.stringify(s)},m=await this._fetchWithTimeout(g.toString(),v,(c=l.timeout)!==null&&c!==void 0?c:this.timeout);if(m.status===202)return{success:!0};if(m.status===404)return Promise.reject(new Error("httpSend() requires Realtime server v2.97.0 or newer; the endpoint returned 404. Update your Supabase CLI to a recent version, or upgrade the Realtime server in your self-hosted setup. See https://github.com/supabase/supabase-js/blob/master/packages/core/realtime-js/migrations/httpsend-server-version.md"));let p=m.statusText;try{const b=await m.json();p=b.error||b.message||p}catch{}return Promise.reject(new Error(p))}async send(a,s={}){var l,c;if(a.type==="broadcast"&&a.persist&&(!this.private||this.socket.vsn===Ty)){const h=this.private?"Realtime send() cannot store a message with protocol 1.0.0. Use httpSend() or connect with vsn 2.0.0.":"Realtime send() cannot store a message on a public channel.";return this.socket.hasLogger()?this.socket.log("channel",h):console.error(h),"error"}if(!this.channelAdapter.canPush()&&a.type==="broadcast"){const h="Realtime send() is automatically falling back to REST API. This behavior will be deprecated in the future. Please use httpSend() explicitly for REST delivery.";this.socket.hasLogger()?this.socket.log("channel",h):console.warn(h);const{event:d,payload:g}=a;if(a.persist){const p="Realtime send() fell back to REST and cannot store this message. The batch endpoint does not support persistence. Use httpSend() or send after the channel is connected and subscribed.";return this.socket.hasLogger()?this.socket.log("channel",p):console.error(p),"error"}const v={apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":"application/json"};this.socket.accessTokenValue&&(v.Authorization=`Bearer ${this.socket.accessTokenValue}`);const m={method:"POST",headers:v,body:JSON.stringify({messages:[{topic:this.subTopic,event:d,payload:g,private:this.private}]})};try{const p=await this._fetchWithTimeout(this.broadcastEndpointURL,m,(l=s.timeout)!==null&&l!==void 0?l:this.timeout);return await((c=p.body)===null||c===void 0?void 0:c.cancel()),p.ok?"ok":"error"}catch(p){return p instanceof Error&&p.name==="AbortError"?"timed out":"error"}}else return new Promise(h=>{var d,g,v;const m=this.channelAdapter.push(a.type,a,s.timeout||this.timeout);a.type==="broadcast"&&!(!((v=(g=(d=this.params)===null||d===void 0?void 0:d.config)===null||g===void 0?void 0:g.broadcast)===null||v===void 0)&&v.ack)&&h("ok"),m.receive("ok",()=>h("ok")),m.receive("error",p=>h(a.persist&&typeof(p==null?void 0:p.error)=="string"?p.error:"error")),m.receive("timeout",()=>h("timed out"))})}updateJoinPayload(a){this.channelAdapter.updateJoinPayload(a)}async unsubscribe(a=this.timeout){return new Promise(s=>{this.channelAdapter.unsubscribe(a).receive("ok",()=>s("ok")).receive("timeout",()=>s("timed out")).receive("error",()=>s("error"))})}teardown(){this.channelAdapter.teardown()}async _fetchWithTimeout(a,s,l){const c=new AbortController,h=setTimeout(()=>c.abort(),l),d=await this.socket.fetch(a,Object.assign(Object.assign({},s),{signal:c.signal}));return clearTimeout(h),d}_on(a,s,l){var c;const h=a.toLocaleLowerCase(),d=s==null?void 0:s.filter;if((d instanceof Lw||typeof d=="object"&&d!==null&&typeof d.build=="function")&&(s=Object.assign(Object.assign({},s),{filter:d.build()})),h===Xa.POSTGRES_CHANGES&&((c=this.bindings[h])===null||c===void 0?void 0:c.find(p=>In.isSamePostgresFilter(p.filter,s))))return this.socket.log("error",`duplicate \`postgres_changes\` binding for ${this.topic} ignored`,s),this;const g=this.channelAdapter.on(a,l),v={type:h,filter:s,callback:l,ref:g};return this.bindings[h]?this.bindings[h].push(v):this.bindings[h]=[v],this._updateFilterMessage(),this}_onClose(a){this.channelAdapter.onClose(a)}_onError(a){this.channelAdapter.onError(a)}_updateFilterMessage(){this.channelAdapter.updateFilterBindings((a,s,l)=>{var c,h,d,g,v,m,p;const b=a.event.toLocaleLowerCase();if(this._notThisChannelEvent(b,l))return!1;const w=(c=this.bindings[b])===null||c===void 0?void 0:c.find(T=>T.ref===a.ref);if(!w)return!0;if(["broadcast","presence","postgres_changes"].includes(b))if("id"in w){const T=w.id,j=(h=w.filter)===null||h===void 0?void 0:h.event;return T&&((d=s.ids)===null||d===void 0?void 0:d.includes(T))&&(j==="*"||(j==null?void 0:j.toLocaleLowerCase())===((g=s.data)===null||g===void 0?void 0:g.type.toLocaleLowerCase()))}else{const T=(m=(v=w==null?void 0:w.filter)===null||v===void 0?void 0:v.event)===null||m===void 0?void 0:m.toLocaleLowerCase();return T==="*"||T===((p=s==null?void 0:s.event)===null||p===void 0?void 0:p.toLocaleLowerCase())}else return w.type.toLocaleLowerCase()===b})}_notThisChannelEvent(a,s){const{close:l,error:c,leave:h,join:d}=Ay;return s&&[l,c,h,d].includes(a)&&s!==this.joinPush.ref}_updateFilterTransform(){this.channelAdapter.updatePayloadTransform((a,s,l)=>{if(typeof s=="object"&&"ids"in s){const c=s.data,{schema:h,table:d,commit_timestamp:g,type:v,errors:m}=c;return Object.assign(Object.assign({},{schema:h,table:d,commit_timestamp:g,eventType:v,new:{},old:{},errors:m}),this._getPayloadRecords(c))}return s})}copyBindings(a){if(this.joinedOnce)throw new Error("cannot copy bindings into joined channel");for(const s in a.bindings)for(const l of a.bindings[s])this._on(l.type,l.filter,l.callback)}static isFilterValueEqual(a,s){return(a??void 0)===(s??void 0)}static isSamePostgresFilter(a,s){var l,c,h,d;const g=(c=(l=a==null?void 0:a.select)===null||l===void 0?void 0:l.join())!==null&&c!==void 0?c:void 0,v=(d=(h=s==null?void 0:s.select)===null||h===void 0?void 0:h.join())!==null&&d!==void 0?d:void 0;return(a==null?void 0:a.event)===(s==null?void 0:s.event)&&In.isFilterValueEqual(a==null?void 0:a.schema,s==null?void 0:s.schema)&&In.isFilterValueEqual(a==null?void 0:a.table,s==null?void 0:s.table)&&In.isFilterValueEqual(a==null?void 0:a.filter,s==null?void 0:s.filter)&&g===v}_getPayloadRecords(a){const s={new:{},old:{}};return(a.type==="INSERT"||a.type==="UPDATE")&&(s.new=Rm(a.columns,a.record)),(a.type==="UPDATE"||a.type==="DELETE")&&(s.old=Rm(a.columns,a.old_record)),s}}class Hw{constructor(a,s){this.socket=new Ow(a,s)}get timeout(){return this.socket.timeout}get endPoint(){return this.socket.endPoint}get transport(){return this.socket.transport}get heartbeatIntervalMs(){return this.socket.heartbeatIntervalMs}get heartbeatCallback(){return this.socket.heartbeatCallback}set heartbeatCallback(a){this.socket.heartbeatCallback=a}get heartbeatTimer(){return this.socket.heartbeatTimer}get pendingHeartbeatRef(){return this.socket.pendingHeartbeatRef}get reconnectTimer(){return this.socket.reconnectTimer}get vsn(){return this.socket.vsn}get encode(){return this.socket.encode}get decode(){return this.socket.decode}get reconnectAfterMs(){return this.socket.reconnectAfterMs}get sendBuffer(){return this.socket.sendBuffer}get stateChangeCallbacks(){return this.socket.stateChangeCallbacks}connect(){this.socket.connect()}disconnect(a,s,l,c=1e4){return new Promise(h=>{setTimeout(()=>h("timeout"),c),this.socket.disconnect(()=>{a(),h("ok")},s,l)})}push(a){this.socket.push(a)}log(a,s,l){this.socket.log(a,s,l)}hasLogger(){return this.socket.hasLogger()}makeRef(){return this.socket.makeRef()}onOpen(a){this.socket.onOpen(a)}onClose(a){this.socket.onClose(a)}onError(a){this.socket.onError(a)}onMessage(a){this.socket.onMessage(a)}isConnected(){return this.socket.isConnected()}isConnecting(){return this.socket.connectionState()==mh.connecting}isDisconnecting(){return this.socket.connectionState()==mh.closing}connectionState(){return this.socket.connectionState()}endPointURL(){return this.socket.endPointURL()}sendHeartbeat(){this.socket.sendHeartbeat()}getSocket(){return this.socket}}const jm={HEARTBEAT_INTERVAL:25e3},qw=[1e3,2e3,5e3,1e4],Iw=1e4;function Gw(){const r=new Map;return{get length(){return r.size},clear(){r.clear()},getItem(a){return r.has(a)?r.get(a):null},key(a){var s;return(s=Array.from(r.keys())[a])!==null&&s!==void 0?s:null},removeItem(a){r.delete(a)},setItem(a,s){r.set(a,String(s))}}}function Pw(){try{if(typeof globalThis<"u"&&globalThis.sessionStorage)return globalThis.sessionStorage}catch{}return Gw()}const Vw=`
  addEventListener("message", (e) => {
    if (e.data.event === "start") {
      setInterval(() => postMessage({ event: "keepAlive" }), e.data.interval);
    }
  });`;class $w{get endPoint(){return this.socketAdapter.endPoint}get timeout(){return this.socketAdapter.timeout}get transport(){return this.socketAdapter.transport}get heartbeatCallback(){return this.socketAdapter.heartbeatCallback}get heartbeatIntervalMs(){return this.socketAdapter.heartbeatIntervalMs}get heartbeatTimer(){return this.worker?this._workerHeartbeatTimer:this.socketAdapter.heartbeatTimer}get pendingHeartbeatRef(){return this.worker?this._pendingWorkerHeartbeatRef:this.socketAdapter.pendingHeartbeatRef}get reconnectTimer(){return this.socketAdapter.reconnectTimer}get vsn(){return this.socketAdapter.vsn}get encode(){return this.socketAdapter.encode}get decode(){return this.socketAdapter.decode}get reconnectAfterMs(){return this.socketAdapter.reconnectAfterMs}get sendBuffer(){return this.socketAdapter.sendBuffer}get stateChangeCallbacks(){return this.socketAdapter.stateChangeCallbacks}constructor(a,s){var l;if(this.channels=new Array,this.accessTokenValue=null,this.accessToken=null,this.apiKey=null,this.httpEndpoint="",this.headers={},this.params={},this.ref=0,this.serializer=new hs,this._manuallySetToken=!1,this._authPromise=null,this._authGeneration=0,this._workerHeartbeatTimer=void 0,this._pendingWorkerHeartbeatRef=null,this._pendingDisconnectTimer=null,this._disconnectOnEmptyChannelsAfterMs=0,this._resolveFetch=h=>h?(...d)=>h(...d):(...d)=>fetch(...d),!(!((l=s==null?void 0:s.params)===null||l===void 0)&&l.apikey))throw new Error("API key is required to connect to Realtime");this.apiKey=s.params.apikey;const c=this._initializeOptions(s);this.socketAdapter=new Hw(a,c),this.httpEndpoint=Ry(a),this.fetch=this._resolveFetch(s==null?void 0:s.fetch)}connect(){if(!(this.isConnecting()||this.isDisconnecting()||this.isConnected())){this.accessToken&&!this._authPromise&&this._setAuthSafely("connect"),this._setupConnectionHandlers();try{this.socketAdapter.connect()}catch(a){const s=a.message;throw new Error(`WebSocket not available: ${s}`)}this._handleNodeJsRaceCondition()}}endpointURL(){return this.socketAdapter.endPointURL()}async disconnect(a,s){return this._cancelPendingDisconnect(),this.isDisconnecting()?"ok":await this.socketAdapter.disconnect(()=>{clearInterval(this._workerHeartbeatTimer),this._terminateWorker()},a,s)}getChannels(){return this.channels}async removeChannel(a){const s=await a.unsubscribe();return s==="ok"&&a.teardown(),s}async removeAllChannels(){const a=this.channels.map(async l=>{const c=await l.unsubscribe();return l.teardown(),c}),s=await Promise.all(a);return await this.disconnect(),s}log(a,s,l){this.socketAdapter.log(a,s,l)}hasLogger(){return this.socketAdapter.hasLogger()}connectionState(){return this.socketAdapter.connectionState()||mh.closed}isConnected(){return this.socketAdapter.isConnected()}isConnecting(){return this.socketAdapter.isConnecting()}isDisconnecting(){return this.socketAdapter.isDisconnecting()}channel(a,s={config:{}}){const l=`realtime:${a}`,c=this.getChannels().find(h=>h.topic===l);if(c)return c;{const h=new In(`realtime:${a}`,s,this);return this._cancelPendingDisconnect(),this.channels.push(h),h}}push(a){this.socketAdapter.push(a)}async setAuth(a=null){const s=++this._authGeneration,l=this._performAuth(a,s);s===this._authGeneration&&(this._authPromise=l);try{await l}finally{this._authPromise===l&&(this._authPromise=null)}}_isManualToken(){return this._manuallySetToken}async sendHeartbeat(){this.socketAdapter.sendHeartbeat()}onHeartbeat(a){this.socketAdapter.heartbeatCallback=this._wrapHeartbeatCallback(a)}_makeRef(){return this.socketAdapter.makeRef()}_remove(a){this.channels=this.channels.filter(s=>s.topic!==a.topic),this.channels.length===0&&(this.log("transport","no channels remaining, scheduling disconnect"),this._schedulePendingDisconnect())}_schedulePendingDisconnect(){if(this._cancelPendingDisconnect(),this._disconnectOnEmptyChannelsAfterMs===0){this.log("transport","disconnecting immediately - no channels"),this.disconnect();return}this._pendingDisconnectTimer=setTimeout(()=>{this._pendingDisconnectTimer=null,this.channels.length===0&&(this.log("transport","deferred disconnect fired - no channels, disconnecting"),this.disconnect())},this._disconnectOnEmptyChannelsAfterMs),this.log("transport",`deferred disconnect scheduled in ${this._disconnectOnEmptyChannelsAfterMs}ms`)}_cancelPendingDisconnect(){this._pendingDisconnectTimer!==null&&(this.log("transport","pending disconnect cancelled - channel activity detected"),clearTimeout(this._pendingDisconnectTimer),this._pendingDisconnectTimer=null)}async _performAuth(a,s){let l,c=!1;if(a)l=a,c=!0;else if(this.accessToken)try{l=await this.accessToken()}catch(h){this.log("error","Error fetching access token from callback",h),l=this.accessTokenValue}else l=this.accessTokenValue;s===this._authGeneration&&(this.accessToken?this._manuallySetToken=!1:c&&(this._manuallySetToken=!0),this.accessTokenValue!=l&&(this.accessTokenValue=l,this.channels.forEach(h=>{const d={access_token:l,version:rw};h.updateJoinPayload(d),h.joinedOnce&&h.channelAdapter.isJoined()&&h.channelAdapter.push(Ay.access_token,{access_token:l})})))}async _waitForAuthIfNeeded(){this._authPromise&&await this._authPromise}_setAuthSafely(a="general"){this._isManualToken()||this.setAuth().catch(s=>{this.log("error",`Error setting auth in ${a}`,s)})}_setupConnectionHandlers(){this.socketAdapter.onOpen(()=>{(this._authPromise||(this.accessToken&&!this.accessTokenValue?this.setAuth():Promise.resolve())).catch(s=>{this.log("error","error waiting for auth on connect",s)}),this.worker&&!this.workerRef&&this._startWorkerHeartbeat()}),this.socketAdapter.onClose(()=>{this.worker&&this.workerRef&&this._terminateWorker()}),this.socketAdapter.onMessage(a=>{a.ref&&a.ref===this._pendingWorkerHeartbeatRef&&(this._pendingWorkerHeartbeatRef=null)})}_handleNodeJsRaceCondition(){this.socketAdapter.isConnected()&&this.socketAdapter.getSocket().onConnOpen()}_wrapHeartbeatCallback(a){return(s,l)=>{s!=="disconnected"&&(s=="sent"&&this._setAuthSafely(),a&&a(s,l))}}_startWorkerHeartbeat(){this.workerUrl?this.log("worker",`starting worker for from ${this.workerUrl}`):this.log("worker","starting default worker");const a=this._workerObjectUrl(this.workerUrl);this.workerRef=new Worker(a),this.workerRef.onerror=s=>{this.log("worker","worker error",s.message),this._terminateWorker(),this.disconnect()},this.workerRef.onmessage=s=>{s.data.event==="keepAlive"&&this.sendHeartbeat()},this.workerRef.postMessage({event:"start",interval:this.heartbeatIntervalMs})}_terminateWorker(){this.workerRef&&(this.log("worker","terminating worker"),this.workerRef.terminate(),this.workerRef=void 0)}_workerObjectUrl(a){let s;if(a)s=a;else{const l=new Blob([Vw],{type:"application/javascript"});s=URL.createObjectURL(l)}return s}_initializeOptions(a){var s,l,c,h,d,g,v,m,p,b,w,T;this.worker=(s=a==null?void 0:a.worker)!==null&&s!==void 0?s:!1,this.accessToken=(l=a==null?void 0:a.accessToken)!==null&&l!==void 0?l:null;const j={};j.timeout=(c=a==null?void 0:a.timeout)!==null&&c!==void 0?c:lw,j.heartbeatIntervalMs=(h=a==null?void 0:a.heartbeatIntervalMs)!==null&&h!==void 0?h:jm.HEARTBEAT_INTERVAL,this._disconnectOnEmptyChannelsAfterMs=(d=a==null?void 0:a.disconnectOnEmptyChannelsAfterMs)!==null&&d!==void 0?d:2*((g=a==null?void 0:a.heartbeatIntervalMs)!==null&&g!==void 0?g:jm.HEARTBEAT_INTERVAL),j.transport=(v=a==null?void 0:a.transport)!==null&&v!==void 0?v:aw.getWebSocketConstructor(),j.params=a==null?void 0:a.params,j.logger=a==null?void 0:a.logger,j.heartbeatCallback=this._wrapHeartbeatCallback(a==null?void 0:a.heartbeatCallback),j.sessionStorage=(m=a==null?void 0:a.sessionStorage)!==null&&m!==void 0?m:Pw(),j.reconnectAfterMs=(p=a==null?void 0:a.reconnectAfterMs)!==null&&p!==void 0?p:(I=>qw[I-1]||Iw);let U,D;const L=(b=a==null?void 0:a.vsn)!==null&&b!==void 0?b:sw;switch(L){case Ty:U=(I,H)=>H(JSON.stringify(I)),D=(I,H)=>H(JSON.parse(I));break;case Ey:U=this.serializer.encode.bind(this.serializer),D=this.serializer.decode.bind(this.serializer);break;default:throw new Error(`Unsupported serializer version: ${L}`)}if(j.vsn=L,j.encode=(w=a==null?void 0:a.encode)!==null&&w!==void 0?w:U,j.decode=(T=a==null?void 0:a.decode)!==null&&T!==void 0?T:D,j.beforeReconnect=this._reconnectAuth.bind(this),(a!=null&&a.logLevel||a!=null&&a.log_level)&&(this.logLevel=a.logLevel||a.log_level,j.params=Object.assign(Object.assign({},j.params),{log_level:this.logLevel})),this.worker){if(typeof window<"u"&&!window.Worker)throw new Error("Web Worker is not supported");this.workerUrl=a==null?void 0:a.workerUrl,j.autoSendHeartbeat=!this.worker}return j}async _reconnectAuth(){await this._waitForAuthIfNeeded(),this.isConnected()||this.connect()}}var ds=class extends Error{constructor(r,a){var s;super(r),this.name="IcebergError",this.status=a.status,this.icebergType=a.icebergType,this.icebergCode=a.icebergCode,this.details=a.details,this.isCommitStateUnknown=a.icebergType==="CommitStateUnknownException"||[500,502,504].includes(a.status)&&((s=a.icebergType)==null?void 0:s.includes("CommitState"))===!0}isNotFound(){return this.status===404}isConflict(){return this.status===409}isAuthenticationTimeout(){return this.status===419}};function Kw(r,a,s){const l=new URL(a,r);if(s)for(const[c,h]of Object.entries(s))h!==void 0&&l.searchParams.set(c,h);return l.toString()}async function Yw(r){return!r||r.type==="none"?{}:r.type==="bearer"?{Authorization:`Bearer ${r.token}`}:r.type==="header"?{[r.name]:r.value}:r.type==="custom"?await r.getHeaders():{}}function Xw(r){const a=r.fetchImpl??globalThis.fetch;return{async request({method:s,path:l,query:c,body:h,headers:d}){const g=Kw(r.baseUrl,l,c),v=await Yw(r.auth),m=await a(g,{method:s,headers:{...h?{"Content-Type":"application/json"}:{},...v,...d},body:h?JSON.stringify(h):void 0}),p=await m.text(),b=(m.headers.get("content-type")||"").includes("application/json"),w=b&&p?JSON.parse(p):p;if(!m.ok){const T=b?w:void 0,j=T==null?void 0:T.error;throw new ds((j==null?void 0:j.message)??`Request failed with status ${m.status}`,{status:m.status,icebergType:j==null?void 0:j.type,icebergCode:j==null?void 0:j.code,details:T})}return{status:m.status,headers:m.headers,data:w}}}}function Wl(r){return r.join("")}var Jw=class{constructor(r,a=""){this.client=r,this.prefix=a}async listNamespaces(r){const a=r?{parent:Wl(r.namespace)}:void 0;return(await this.client.request({method:"GET",path:`${this.prefix}/namespaces`,query:a})).data.namespaces.map(l=>({namespace:l}))}async createNamespace(r,a){const s={namespace:r.namespace,properties:a==null?void 0:a.properties};return(await this.client.request({method:"POST",path:`${this.prefix}/namespaces`,body:s})).data}async dropNamespace(r){await this.client.request({method:"DELETE",path:`${this.prefix}/namespaces/${Wl(r.namespace)}`})}async loadNamespaceMetadata(r){return{properties:(await this.client.request({method:"GET",path:`${this.prefix}/namespaces/${Wl(r.namespace)}`})).data.properties}}async namespaceExists(r){try{return await this.client.request({method:"HEAD",path:`${this.prefix}/namespaces/${Wl(r.namespace)}`}),!0}catch(a){if(a instanceof ds&&a.status===404)return!1;throw a}}async createNamespaceIfNotExists(r,a){try{return await this.createNamespace(r,a)}catch(s){if(s instanceof ds&&s.status===409)return;throw s}}};function Ki(r){return r.join("")}var Qw=class{constructor(r,a="",s){this.client=r,this.prefix=a,this.accessDelegation=s}async listTables(r){return(await this.client.request({method:"GET",path:`${this.prefix}/namespaces/${Ki(r.namespace)}/tables`})).data.identifiers}async createTable(r,a){const s={};return this.accessDelegation&&(s["X-Iceberg-Access-Delegation"]=this.accessDelegation),(await this.client.request({method:"POST",path:`${this.prefix}/namespaces/${Ki(r.namespace)}/tables`,body:a,headers:s})).data.metadata}async updateTable(r,a){const s=await this.client.request({method:"POST",path:`${this.prefix}/namespaces/${Ki(r.namespace)}/tables/${r.name}`,body:a});return{"metadata-location":s.data["metadata-location"],metadata:s.data.metadata}}async dropTable(r,a){await this.client.request({method:"DELETE",path:`${this.prefix}/namespaces/${Ki(r.namespace)}/tables/${r.name}`,query:{purgeRequested:String((a==null?void 0:a.purge)??!1)}})}async loadTable(r){const a={};return this.accessDelegation&&(a["X-Iceberg-Access-Delegation"]=this.accessDelegation),(await this.client.request({method:"GET",path:`${this.prefix}/namespaces/${Ki(r.namespace)}/tables/${r.name}`,headers:a})).data.metadata}async tableExists(r){const a={};this.accessDelegation&&(a["X-Iceberg-Access-Delegation"]=this.accessDelegation);try{return await this.client.request({method:"HEAD",path:`${this.prefix}/namespaces/${Ki(r.namespace)}/tables/${r.name}`,headers:a}),!0}catch(s){if(s instanceof ds&&s.status===404)return!1;throw s}}async createTableIfNotExists(r,a){try{return await this.createTable(r,a)}catch(s){if(s instanceof ds&&s.status===409)return await this.loadTable({namespace:r.namespace,name:a.name});throw s}}},Zw=class{constructor(r){var l;let a="v1";r.catalogName&&(a+=`/${r.catalogName}`);const s=r.baseUrl.endsWith("/")?r.baseUrl:`${r.baseUrl}/`;this.client=Xw({baseUrl:s,auth:r.auth,fetchImpl:r.fetch}),this.accessDelegation=(l=r.accessDelegation)==null?void 0:l.join(","),this.namespaceOps=new Jw(this.client,a),this.tableOps=new Qw(this.client,a,this.accessDelegation)}async listNamespaces(r){return this.namespaceOps.listNamespaces(r)}async createNamespace(r,a){return this.namespaceOps.createNamespace(r,a)}async dropNamespace(r){await this.namespaceOps.dropNamespace(r)}async loadNamespaceMetadata(r){return this.namespaceOps.loadNamespaceMetadata(r)}async listTables(r){return this.tableOps.listTables(r)}async createTable(r,a){return this.tableOps.createTable(r,a)}async updateTable(r,a){return this.tableOps.updateTable(r,a)}async dropTable(r,a){await this.tableOps.dropTable(r,a)}async loadTable(r){return this.tableOps.loadTable(r)}async namespaceExists(r){return this.namespaceOps.namespaceExists(r)}async tableExists(r){return this.tableOps.tableExists(r)}async createNamespaceIfNotExists(r,a){return this.namespaceOps.createNamespaceIfNotExists(r,a)}async createTableIfNotExists(r,a){return this.tableOps.createTableIfNotExists(r,a)}};function fs(r){"@babel/helpers - typeof";return fs=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(a){return typeof a}:function(a){return a&&typeof Symbol=="function"&&a.constructor===Symbol&&a!==Symbol.prototype?"symbol":typeof a},fs(r)}function Fw(r,a){if(fs(r)!="object"||!r)return r;var s=r[Symbol.toPrimitive];if(s!==void 0){var l=s.call(r,a);if(fs(l)!="object")return l;throw new TypeError("@@toPrimitive must return a primitive value.")}return(a==="string"?String:Number)(r)}function Ww(r){var a=Fw(r,"string");return fs(a)=="symbol"?a:a+""}function eS(r,a,s){return(a=Ww(a))in r?Object.defineProperty(r,a,{value:s,enumerable:!0,configurable:!0,writable:!0}):r[a]=s,r}function Dm(r,a){var s=Object.keys(r);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(r);a&&(l=l.filter(function(c){return Object.getOwnPropertyDescriptor(r,c).enumerable})),s.push.apply(s,l)}return s}function W(r){for(var a=1;a<arguments.length;a++){var s=arguments[a]!=null?arguments[a]:{};a%2?Dm(Object(s),!0).forEach(function(l){eS(r,l,s[l])}):Object.getOwnPropertyDescriptors?Object.defineProperties(r,Object.getOwnPropertyDescriptors(s)):Dm(Object(s)).forEach(function(l){Object.defineProperty(r,l,Object.getOwnPropertyDescriptor(s,l))})}return r}var ps=class extends Error{constructor(r,a="storage",s,l){super(r),this.__isStorageError=!0,this.namespace=a,this.name=a==="vectors"?"StorageVectorsError":"StorageError",this.status=s,this.statusCode=l}toJSON(){return{name:this.name,message:this.message,status:this.status,statusCode:this.statusCode}}};function Nh(r){return typeof r=="object"&&r!==null&&"__isStorageError"in r}var _h=class extends ps{constructor(r,a,s,l="storage",c){super(r,l,a,s),this.name=l==="vectors"?"StorageVectorsApiError":"StorageApiError",this.status=a,this.statusCode=s,this.code=c}toJSON(){return W(W({},super.toJSON()),{},{code:this.code})}},tS=class extends ps{constructor(r,a,s="storage"){super(r,s),this.name=s==="vectors"?"StorageVectorsUnknownError":"StorageUnknownError",this.originalError=a}};function uo(r,a,s){const l=W({},r),c=a.toLowerCase();for(const h of Object.keys(l))h.toLowerCase()===c&&delete l[h];return l[c]=s,l}function nS(r){const a={};for(const[s,l]of Object.entries(r))a[s.toLowerCase()]=l;return a}const aS=r=>r?(...a)=>r(...a):(...a)=>fetch(...a),iS=r=>{if(typeof r!="object"||r===null)return!1;const a=Object.getPrototypeOf(r);return(a===null||a===Object.prototype||Object.getPrototypeOf(a)===null)&&!(Symbol.toStringTag in r)&&!(Symbol.iterator in r)},wh=r=>{if(Array.isArray(r))return r.map(s=>wh(s));if(typeof r=="function"||r!==Object(r))return r;const a={};return Object.entries(r).forEach(([s,l])=>{const c=s.replace(/([-_][a-z])/gi,h=>h.toUpperCase().replace(/[-_]/g,""));a[c]=wh(l)}),a},rS=r=>!r||typeof r!="string"||r.length===0||r.length>100||r.trim()!==r||r.includes("/")||r.includes("\\")?!1:/^[\w!.\*'() &$@=;:+,?-]+$/.test(r),co=r=>r.split("/").map(encodeURIComponent).join("/"),Um=r=>{if(typeof r=="object"&&r!==null){const a=r;if(typeof a.msg=="string")return a.msg;if(typeof a.message=="string")return a.message;if(typeof a.error_description=="string")return a.error_description;if(typeof a.error=="string")return a.error;if(typeof a.error=="object"&&a.error!==null){const s=a.error;if(typeof s.message=="string")return s.message}}return JSON.stringify(r)},sS=async(r,a,s,l)=>{if(r!==null&&typeof r=="object"&&"json"in r&&typeof r.json=="function"){const c=r;let h=parseInt(String(c.status),10);Number.isFinite(h)||(h=500),c.json().then(d=>{const g=(d==null?void 0:d.statusCode)||(d==null?void 0:d.code)||h+"";a(new _h(Um(d),h,g,l,d==null?void 0:d.code))}).catch(()=>{const d=h+"";a(new _h(c.statusText||`HTTP ${h} error`,h,d,l))})}else a(new tS(Um(r),r,l))},lS=(r,a,s,l)=>{const c={method:r,headers:(a==null?void 0:a.headers)||{}};if(r==="GET"||r==="HEAD"||!l)return W(W({},c),s);if(iS(l)){var h;const d=(a==null?void 0:a.headers)||{};let g;for(const[v,m]of Object.entries(d))v.toLowerCase()==="content-type"&&(g=m);c.headers=uo(d,"Content-Type",(h=g)!==null&&h!==void 0?h:"application/json"),c.body=JSON.stringify(l)}else c.body=l;return a!=null&&a.duplex&&(c.duplex=a.duplex),W(W({},c),s)};async function ns(r,a,s,l,c,h,d){return new Promise((g,v)=>{r(s,lS(a,l,c,h)).then(m=>{if(!m.ok)throw m;if(l!=null&&l.noResolveJson)return m;if(d==="vectors"){const p=m.headers.get("content-type");if(m.headers.get("content-length")==="0"||m.status===204)return{};if(!p||!p.includes("application/json"))return{}}return m.json()}).then(m=>g(m)).catch(m=>sS(m,v,l,d))})}function xy(r="storage"){return{get:async(a,s,l,c)=>ns(a,"GET",s,l,c,void 0,r),post:async(a,s,l,c,h)=>ns(a,"POST",s,c,h,l,r),put:async(a,s,l,c,h)=>ns(a,"PUT",s,c,h,l,r),head:async(a,s,l,c)=>ns(a,"HEAD",s,W(W({},l),{},{noResolveJson:!0}),c,void 0,r),remove:async(a,s,l,c,h)=>ns(a,"DELETE",s,c,h,l,r)}}const oS=xy("storage"),{get:tr,post:nn,put:ho,remove:nr}=oS,Bt=xy("vectors");var rr=class{constructor(r,a={},s,l="storage"){this.shouldThrowOnError=!1,this.url=r,this.headers=nS(a),this.fetch=aS(s),this.namespace=l}throwOnError(){return this.shouldThrowOnError=!0,this}setHeader(r,a){return this.headers=uo(this.headers,r,a),this}async handleOperation(r){var a=this;try{return{data:await r(),error:null}}catch(s){if(a.shouldThrowOnError)throw s;if(Nh(s))return{data:null,error:s};throw s}}};let ky;ky=Symbol.toStringTag;var uS=class{constructor(r,a){this.downloadFn=r,this.shouldThrowOnError=a,this[ky]="StreamDownloadBuilder",this.promise=null}then(r,a){return this.getPromise().then(r,a)}catch(r){return this.getPromise().catch(r)}finally(r){return this.getPromise().finally(r)}getPromise(){return this.promise||(this.promise=this.execute()),this.promise}async execute(){var r=this;try{return{data:(await r.downloadFn()).body,error:null}}catch(a){if(r.shouldThrowOnError)throw a;if(Nh(a))return{data:null,error:a};throw a}}};let Ny;Ny=Symbol.toStringTag;var cS=class{constructor(r,a){this.downloadFn=r,this.shouldThrowOnError=a,this[Ny]="BlobDownloadBuilder",this.promise=null}asStream(){return new uS(this.downloadFn,this.shouldThrowOnError)}then(r,a){return this.getPromise().then(r,a)}catch(r){return this.getPromise().catch(r)}finally(r){return this.getPromise().finally(r)}getPromise(){return this.promise||(this.promise=this.execute()),this.promise}async execute(){var r=this;try{return{data:await(await r.downloadFn()).blob(),error:null}}catch(a){if(r.shouldThrowOnError)throw a;if(Nh(a))return{data:null,error:a};throw a}}};function Mm(r,a){const s=new URL(r),l=a.pathname.endsWith("/")?a.pathname:`${a.pathname}/`;if(s.origin!==a.origin||!s.pathname.startsWith(l))throw new ps("Object path escapes the intended bucket endpoint");return s.href}const oh={limit:100,offset:0,sortBy:{column:"name",order:"asc"}},hS={cacheControl:"3600",contentType:"text/plain;charset=UTF-8",upsert:!1};function zm(r){const a=Object.fromEntries(Object.entries(r??{}).filter(([,s])=>s!==void 0));return W(W({},hS),a)}var dS=class extends rr{constructor(r,a={},s,l){super(r,a,l,"storage"),this.bucketId=s}async uploadOrUpdate(r,a,s,l){var c=this;return c.handleOperation(async()=>{let h;const d=zm(l);let g=W(W({},c.headers),r==="POST"&&{"x-upsert":String(d.upsert)});const v=d.metadata;if(typeof Blob<"u"&&s instanceof Blob||typeof FormData<"u"&&s instanceof FormData?h=c.prepareUploadFormData(s,d):(h=s,g["cache-control"]=`max-age=${d.cacheControl}`,g["content-type"]=d.contentType,d.contentEncoding&&(g["content-encoding"]=d.contentEncoding),v&&(g["x-metadata"]=c.toBase64(c.encodeMetadata(v))),(typeof ReadableStream<"u"&&h instanceof ReadableStream||h&&typeof h=="object"&&"pipe"in h&&typeof h.pipe=="function")&&!d.duplex&&(d.duplex="half")),l!=null&&l.headers)for(const[b,w]of Object.entries(l.headers))g=uo(g,b,w);const m=c._removeEmptyFolders(a),p=await(r=="PUT"?ho:nn)(c.fetch,c._getRequestUrl("object",m),h,W({headers:g},d!=null&&d.duplex?{duplex:d.duplex}:{}));return{path:m,id:p.Id,fullPath:p.Key}})}async upload(r,a,s){return this.uploadOrUpdate("POST",r,a,s)}async uploadToSignedUrl(r,a,s,l){var c=this;const h=c._removeEmptyFolders(r);return c.handleOperation(async()=>{const d=new URL(c._getRequestUrl("object/upload/sign",h));d.searchParams.set("token",a);let g;const v=zm(l);let m=W(W({},c.headers),{"x-upsert":String(v.upsert)});const p=v.metadata;if(typeof Blob<"u"&&s instanceof Blob||typeof FormData<"u"&&s instanceof FormData?g=c.prepareUploadFormData(s,v):(g=s,m["cache-control"]=`max-age=${v.cacheControl}`,m["content-type"]=v.contentType,v.contentEncoding&&(m["content-encoding"]=v.contentEncoding),p&&(m["x-metadata"]=c.toBase64(c.encodeMetadata(p))),(typeof ReadableStream<"u"&&g instanceof ReadableStream||g&&typeof g=="object"&&"pipe"in g&&typeof g.pipe=="function")&&!v.duplex&&(v.duplex="half")),l!=null&&l.headers)for(const[b,w]of Object.entries(l.headers))m=uo(m,b,w);return{path:h,fullPath:(await ho(c.fetch,d.toString(),g,W({headers:m},v!=null&&v.duplex?{duplex:v.duplex}:{}))).Key}})}async createSignedUploadUrl(r,a){var s=this;return s.handleOperation(async()=>{const l=W({},s.headers);a!=null&&a.upsert&&(l["x-upsert"]="true");const c=await nn(s.fetch,s._getRequestUrl("object/upload/sign",r),{},{headers:l}),h=new URL(s.url+c.url),d=h.searchParams.get("token");if(!d)throw new ps("No token returned by API");return{signedUrl:h.toString(),path:r,token:d}})}async update(r,a,s){return this.uploadOrUpdate("PUT",r,a,s)}async move(r,a,s){var l=this;return l.handleOperation(async()=>await nn(l.fetch,`${l.url}/object/move`,{bucketId:l.bucketId,sourceKey:r,destinationKey:a,destinationBucket:s==null?void 0:s.destinationBucket,sourceVersionId:s==null?void 0:s.sourceVersionId},{headers:l.headers}))}async copy(r,a,s){var l=this;return l.handleOperation(async()=>{const c=s;return{path:(await nn(l.fetch,`${l.url}/object/copy`,{bucketId:l.bucketId,sourceKey:r,destinationKey:a,destinationBucket:s==null?void 0:s.destinationBucket,sourceVersionId:s==null?void 0:s.sourceVersionId,copyMetadata:typeof(c==null?void 0:c.copyMetadata)=="boolean"?c.copyMetadata:void 0,metadata:(c==null?void 0:c.copyMetadata)===!1?c.metadata:void 0},{headers:l.headers})).Key}})}async createSignedUrl(r,a,s){var l=this;return l.handleOperation(async()=>{const c=typeof(s==null?void 0:s.transform)=="object"&&s.transform!==null&&Object.keys(s.transform).length>0;let h=await nn(l.fetch,l._getRequestUrl("object/sign",r),W(W({expiresIn:a},c?{transform:s.transform}:{}),(s==null?void 0:s.versionId)!=null?{versionId:s.versionId}:{}),{headers:l.headers});const d=new URLSearchParams;s!=null&&s.download&&d.set("download",s.download===!0?"":s.download),(s==null?void 0:s.cacheNonce)!=null&&d.set("cacheNonce",String(s.cacheNonce));const g=d.toString();return{signedUrl:encodeURI(`${l.url}${h.signedURL}${g?`&${g}`:""}`)}})}async createSignedUrls(r,a,s){var l=this;return l.handleOperation(async()=>{const c=await nn(l.fetch,`${l.url}/object/sign/${l.bucketId}`,{expiresIn:a,paths:r},{headers:l.headers}),h=new URLSearchParams;s!=null&&s.download&&h.set("download",s.download===!0?"":s.download),(s==null?void 0:s.cacheNonce)!=null&&h.set("cacheNonce",String(s.cacheNonce));const d=h.toString();return c.map(g=>W(W({},g),{},{signedUrl:g.signedURL?encodeURI(`${l.url}${g.signedURL}${d?`&${d}`:""}`):null}))})}download(r,a,s){const l=typeof(a==null?void 0:a.transform)=="object"&&a.transform!==null&&Object.keys(a.transform).length>0?"render/image/authenticated":"object",c=new URLSearchParams;a!=null&&a.transform&&this.applyTransformOptsToQuery(c,a.transform),(a==null?void 0:a.cacheNonce)!=null&&c.set("cacheNonce",String(a.cacheNonce)),(a==null?void 0:a.versionId)!=null&&c.set("versionId",String(a.versionId));const h=c.toString(),d=()=>tr(this.fetch,this._getRequestUrl(l,r,{queryString:h}),{headers:this.headers,noResolveJson:!0},s);return new cS(d,this.shouldThrowOnError)}async info(r,a){var s=this;const l=new URLSearchParams;(a==null?void 0:a.versionId)!=null&&l.set("versionId",String(a.versionId));const c=l.toString();return s.handleOperation(async()=>wh(await tr(s.fetch,s._getRequestUrl("object/info",r,{queryString:c}),{headers:s.headers})))}async exists(r){const{error:a}=await this.info(r);if(!a)return{data:!0,error:null};if(a instanceof _h&&(a.code==="NoSuchKey"||a.status===404&&a.code===void 0))return{data:!1,error:a};throw a}getPublicUrl(r,a){const s=this._getFinalPath(r),l=new URLSearchParams;a!=null&&a.download&&l.set("download",a.download===!0?"":a.download),a!=null&&a.transform&&this.applyTransformOptsToQuery(l,a.transform),(a==null?void 0:a.cacheNonce)!=null&&l.set("cacheNonce",String(a.cacheNonce)),(a==null?void 0:a.versionId)!=null&&l.set("versionId",String(a.versionId));const c=l.toString(),h=typeof(a==null?void 0:a.transform)=="object"&&a.transform!==null&&Object.keys(a.transform).length>0?"render/image":"object";return{data:{publicUrl:encodeURI(`${this.url}/${h}/public/${s}`)+(c?`?${c}`:"")}}}async remove(r){var a=this;return a.handleOperation(async()=>await nr(a.fetch,`${a.url}/object/${a.bucketId}`,{prefixes:r},{headers:a.headers}))}async purgeCache(r,a,s){var l=this;return l.handleOperation(async()=>{const c=new URLSearchParams;a!=null&&a.transformations&&c.set("transformations","true");const h=c.toString();return await nr(l.fetch,l._getRequestUrl("cdn",r,{encodePath:!0,queryString:h}),{},{headers:l.headers},s)})}async list(r,a,s){var l=this;return l.handleOperation(async()=>{const c=a!=null&&a.sortBy?W(W({},oh.sortBy),a.sortBy):oh.sortBy,h=W(W(W({},oh),a),{},{sortBy:c,prefix:r||""});return await nn(l.fetch,`${l.url}/object/list/${l.bucketId}`,h,{headers:l.headers},s)})}async listV2(r,a){var s=this;return s.handleOperation(async()=>{const l=W({},r);return await nn(s.fetch,`${s.url}/object/list-v2/${s.bucketId}`,l,{headers:s.headers},a)})}prepareUploadFormData(r,a){const s=new FormData,l=[];r instanceof FormData?r.forEach((c,h)=>{typeof c=="string"?s.append(h,c):l.push([h,c])}):l.push(["",r]),s.has("cacheControl")||s.append("cacheControl",a.cacheControl),a.metadata&&!s.has("metadata")&&s.append("metadata",this.encodeMetadata(a.metadata)),a.contentEncoding&&!s.has("contentEncoding")&&s.append("contentEncoding",a.contentEncoding);for(const[c,h]of l)s.append(c,h);return s}encodeMetadata(r){return JSON.stringify(r)}toBase64(r){return typeof Buffer<"u"?Buffer.from(r).toString("base64"):btoa(r)}_getRequestUrl(r,a,{encodePath:s=!1,queryString:l=""}={}){const c=this._getFinalPath(a),h=s?co(String(this.bucketId)):this.bucketId,d=`${this.url}/${r}/${s?co(c):c}${l?`?${l}`:""}`,g=new URL(`${this.url}/${r}/`),v=Mm(d,g),m=new URL(`${this.url}/${r}/${h}/`);if(m.pathname.startsWith(g.pathname)){const p=m.pathname.slice(g.pathname.length).split("/")[0];p&&(m.pathname=`${g.pathname}${p}/`)}return Mm(v,m)}_getFinalPath(r){return`${this.bucketId}/${r.replace(/^\/+/,"")}`}_removeEmptyFolders(r){return r.replace(/^\/|\/$/g,"").replace(/\/+/g,"/")}applyTransformOptsToQuery(r,a){return a.width&&r.set("width",a.width.toString()),a.height&&r.set("height",a.height.toString()),a.resize&&r.set("resize",a.resize),a.format&&r.set("format",a.format),a.quality&&r.set("quality",a.quality.toString()),r}};const fS="2.120.0",bs={"X-Client-Info":`storage-js/${fS}`};var gS=class extends rr{constructor(r,a={},s,l){const c=new URL(r);l!=null&&l.useNewHostname&&/supabase\.(co|in|red)$/.test(c.hostname)&&!c.hostname.includes("storage.supabase.")&&(c.hostname=c.hostname.replace("supabase.","storage.supabase."));const h=c.href.replace(/\/$/,""),d=W(W({},bs),a);super(h,d,s,"storage")}async listBuckets(r){var a=this;return a.handleOperation(async()=>{const s=a.listBucketOptionsToQueryString(r);return await tr(a.fetch,`${a.url}/bucket${s}`,{headers:a.headers})})}async getBucket(r){var a=this;return a.handleOperation(async()=>await tr(a.fetch,`${a.url}/bucket/${r}`,{headers:a.headers}))}async createBucket(r,a={public:!1}){var s=this;return s.handleOperation(async()=>await nn(s.fetch,`${s.url}/bucket`,{id:r,name:r,type:a.type,public:a.public,file_size_limit:a.fileSizeLimit,allowed_mime_types:a.allowedMimeTypes,versioning_status:a.versioningStatus},{headers:s.headers}))}async updateBucket(r,a){var s=this;return s.handleOperation(async()=>await ho(s.fetch,`${s.url}/bucket/${r}`,{id:r,name:r,public:a.public,file_size_limit:a.fileSizeLimit,allowed_mime_types:a.allowedMimeTypes,versioning_status:a.versioningStatus},{headers:s.headers}))}async emptyBucket(r){var a=this;return a.handleOperation(async()=>await nn(a.fetch,`${a.url}/bucket/${r}/empty`,{},{headers:a.headers}))}async deleteBucket(r){var a=this;return a.handleOperation(async()=>await nr(a.fetch,`${a.url}/bucket/${r}`,{},{headers:a.headers}))}async getBucketLifecycle(r){var a=this;return a.handleOperation(async()=>await tr(a.fetch,a.bucketLifecycleUrl(r),{headers:a.headers}))}async updateBucketLifecycle(r,a){var s=this;return s.handleOperation(async()=>await ho(s.fetch,s.bucketLifecycleUrl(r),a,{headers:s.headers}))}async deleteBucketLifecycle(r){var a=this;return a.handleOperation(async()=>await nr(a.fetch,a.bucketLifecycleUrl(r),{},{headers:a.headers}))}async purgeBucketCache(r,a,s){var l=this;return l.handleOperation(async()=>{const c=new URLSearchParams;a!=null&&a.transformations&&c.set("transformations","true");const h=c.toString();return await nr(l.fetch,`${l.url}/cdn/${co(r)}${h?`?${h}`:""}`,{},{headers:l.headers},s)})}bucketLifecycleUrl(r){return`${this.url}/bucket/${co(r)}/lifecycle`}listBucketOptionsToQueryString(r){const a={};return r&&("limit"in r&&(a.limit=String(r.limit)),"offset"in r&&(a.offset=String(r.offset)),r.search&&(a.search=r.search),r.sortColumn&&(a.sortColumn=r.sortColumn),r.sortOrder&&(a.sortOrder=r.sortOrder)),Object.keys(a).length>0?"?"+new URLSearchParams(a).toString():""}},vS=class extends rr{constructor(r,a={},s){const l=r.replace(/\/$/,""),c=W(W({},bs),a);super(l,c,s,"storage")}async createBucket(r){var a=this;return a.handleOperation(async()=>await nn(a.fetch,`${a.url}/bucket`,{name:r},{headers:a.headers}))}async listBuckets(r){var a=this;return a.handleOperation(async()=>{const s=new URLSearchParams;(r==null?void 0:r.limit)!==void 0&&s.set("limit",r.limit.toString()),(r==null?void 0:r.offset)!==void 0&&s.set("offset",r.offset.toString()),r!=null&&r.sortColumn&&s.set("sortColumn",r.sortColumn),r!=null&&r.sortOrder&&s.set("sortOrder",r.sortOrder),r!=null&&r.search&&s.set("search",r.search);const l=s.toString(),c=l?`${a.url}/bucket?${l}`:`${a.url}/bucket`;return await tr(a.fetch,c,{headers:a.headers})})}async deleteBucket(r){var a=this;return a.handleOperation(async()=>await nr(a.fetch,`${a.url}/bucket/${r}`,{},{headers:a.headers}))}from(r){var a=this;if(!rS(r))throw new ps("Invalid bucket name: File, folder, and bucket names must follow AWS object key naming guidelines and should avoid the use of any other characters.");const s=new Zw({baseUrl:this.url,catalogName:r,auth:{type:"custom",getHeaders:async()=>a.headers},fetch:this.fetch}),l=this.shouldThrowOnError;return new Proxy(s,{get(c,h){const d=c[h];return typeof d!="function"?d:async(...g)=>{try{return{data:await d.apply(c,g),error:null}}catch(v){if(l)throw v;return{data:null,error:v}}}}})}},mS=class extends rr{constructor(r,a={},s){const l=r.replace(/\/$/,""),c=W(W({},bs),{},{"Content-Type":"application/json"},a);super(l,c,s,"vectors")}async createIndex(r){var a=this;return a.handleOperation(async()=>await Bt.post(a.fetch,`${a.url}/CreateIndex`,r,{headers:a.headers})||{})}async getIndex(r,a){var s=this;return s.handleOperation(async()=>await Bt.post(s.fetch,`${s.url}/GetIndex`,{vectorBucketName:r,indexName:a},{headers:s.headers}))}async listIndexes(r){var a=this;return a.handleOperation(async()=>await Bt.post(a.fetch,`${a.url}/ListIndexes`,r,{headers:a.headers}))}async deleteIndex(r,a){var s=this;return s.handleOperation(async()=>await Bt.post(s.fetch,`${s.url}/DeleteIndex`,{vectorBucketName:r,indexName:a},{headers:s.headers})||{})}},yS=class extends rr{constructor(r,a={},s){const l=r.replace(/\/$/,""),c=W(W({},bs),{},{"Content-Type":"application/json"},a);super(l,c,s,"vectors")}async putVectors(r){var a=this;if(r.vectors.length<1||r.vectors.length>500)throw new Error("Vector batch size must be between 1 and 500 items");return a.handleOperation(async()=>await Bt.post(a.fetch,`${a.url}/PutVectors`,r,{headers:a.headers})||{})}async getVectors(r){var a=this;return a.handleOperation(async()=>await Bt.post(a.fetch,`${a.url}/GetVectors`,r,{headers:a.headers}))}async listVectors(r){var a=this;if(r.segmentCount!==void 0){if(r.segmentCount<1||r.segmentCount>16)throw new Error("segmentCount must be between 1 and 16");if(r.segmentIndex!==void 0&&(r.segmentIndex<0||r.segmentIndex>=r.segmentCount))throw new Error(`segmentIndex must be between 0 and ${r.segmentCount-1}`)}return a.handleOperation(async()=>await Bt.post(a.fetch,`${a.url}/ListVectors`,r,{headers:a.headers}))}async queryVectors(r){var a=this;return a.handleOperation(async()=>await Bt.post(a.fetch,`${a.url}/QueryVectors`,r,{headers:a.headers}))}async deleteVectors(r){var a=this;if(r.keys.length<1||r.keys.length>500)throw new Error("Keys batch size must be between 1 and 500 items");return a.handleOperation(async()=>await Bt.post(a.fetch,`${a.url}/DeleteVectors`,r,{headers:a.headers})||{})}},pS=class extends rr{constructor(r,a={},s){const l=r.replace(/\/$/,""),c=W(W({},bs),{},{"Content-Type":"application/json"},a);super(l,c,s,"vectors")}async createBucket(r){var a=this;return a.handleOperation(async()=>await Bt.post(a.fetch,`${a.url}/CreateVectorBucket`,{vectorBucketName:r},{headers:a.headers})||{})}async getBucket(r){var a=this;return a.handleOperation(async()=>await Bt.post(a.fetch,`${a.url}/GetVectorBucket`,{vectorBucketName:r},{headers:a.headers}))}async listBuckets(r={}){var a=this;return a.handleOperation(async()=>await Bt.post(a.fetch,`${a.url}/ListVectorBuckets`,r,{headers:a.headers}))}async deleteBucket(r){var a=this;return a.handleOperation(async()=>await Bt.post(a.fetch,`${a.url}/DeleteVectorBucket`,{vectorBucketName:r},{headers:a.headers})||{})}},bS=class extends pS{constructor(r,a={}){super(r,a.headers||{},a.fetch)}from(r){return new _S(this.url,this.headers,r,this.fetch)}async createBucket(r){var a=()=>super.createBucket,s=this;return a().call(s,r)}async getBucket(r){var a=()=>super.getBucket,s=this;return a().call(s,r)}async listBuckets(r={}){var a=()=>super.listBuckets,s=this;return a().call(s,r)}async deleteBucket(r){var a=()=>super.deleteBucket,s=this;return a().call(s,r)}},_S=class extends mS{constructor(r,a,s,l){super(r,a,l),this.vectorBucketName=s}async createIndex(r){var a=()=>super.createIndex,s=this;return a().call(s,W(W({},r),{},{vectorBucketName:s.vectorBucketName}))}async listIndexes(r={}){var a=()=>super.listIndexes,s=this;return a().call(s,W(W({},r),{},{vectorBucketName:s.vectorBucketName}))}async getIndex(r){var a=()=>super.getIndex,s=this;return a().call(s,s.vectorBucketName,r)}async deleteIndex(r){var a=()=>super.deleteIndex,s=this;return a().call(s,s.vectorBucketName,r)}index(r){return new wS(this.url,this.headers,this.vectorBucketName,r,this.fetch)}},wS=class extends yS{constructor(r,a,s,l,c){super(r,a,c),this.vectorBucketName=s,this.indexName=l}async putVectors(r){var a=()=>super.putVectors,s=this;return a().call(s,W(W({},r),{},{vectorBucketName:s.vectorBucketName,indexName:s.indexName}))}async getVectors(r){var a=()=>super.getVectors,s=this;return a().call(s,W(W({},r),{},{vectorBucketName:s.vectorBucketName,indexName:s.indexName}))}async listVectors(r={}){var a=()=>super.listVectors,s=this;return a().call(s,W(W({},r),{},{vectorBucketName:s.vectorBucketName,indexName:s.indexName}))}async queryVectors(r){var a=()=>super.queryVectors,s=this;return a().call(s,W(W({},r),{},{vectorBucketName:s.vectorBucketName,indexName:s.indexName}))}async deleteVectors(r){var a=()=>super.deleteVectors,s=this;return a().call(s,W(W({},r),{},{vectorBucketName:s.vectorBucketName,indexName:s.indexName}))}},SS=class extends gS{constructor(r,a={},s,l){super(r,a,s,l)}from(r){return new dS(this.url,this.headers,r,this.fetch)}get vectors(){return new bS(this.url+"/vector",{headers:this.headers,fetch:this.fetch})}get analytics(){return new vS(this.url+"/iceberg",this.headers,this.fetch)}};const jy="2.120.0",Gn=30*1e3,ss=3,uh=ss*Gn,TS=2*Gn,ES="http://localhost:9999",AS="supabase.auth.token",OS={"X-Client-Info":`gotrue-js/${jy}`},Sh="X-Supabase-Api-Version",Dy={"2024-01-01":{timestamp:Date.parse("2024-01-01T00:00:00.0Z"),name:"2024-01-01"}},RS=/^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}$|[a-z0-9_-]{2}$)$/i,Qa="sb_flow_id",CS=5,xS=600*1e3;class gs extends Error{constructor(a,s,l){super(a),this.__isAuthError=!0,this.name="AuthError",this.status=s,this.code=l}toJSON(){return{name:this.name,message:this.message,status:this.status,code:this.code}}}function q(r){return typeof r=="object"&&r!==null&&"__isAuthError"in r}class kS extends gs{constructor(a,s,l){super(a,s,l),this.name="AuthApiError",this.status=s,this.code=l}}function Bm(r){return q(r)&&r.name==="AuthApiError"}class an extends gs{constructor(a,s){super(a),this.name="AuthUnknownError",this.originalError=s}}class _n extends gs{constructor(a,s,l,c){super(a,l,c),this.name=s,this.status=l}}class Fe extends _n{constructor(){super("Auth session missing!","AuthSessionMissingError",400,void 0)}}function eo(r){return q(r)&&r.name==="AuthSessionMissingError"}class Yi extends _n{constructor(){super("Auth session or user missing","AuthInvalidTokenResponseError",500,void 0)}}class to extends _n{constructor(a){super(a,"AuthInvalidCredentialsError",400,void 0)}}class no extends _n{constructor(a,s=null){super(a,"AuthImplicitGrantRedirectError",500,void 0),this.details=null,this.details=s}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{details:this.details})}}function NS(r){return q(r)&&r.name==="AuthImplicitGrantRedirectError"}class Lm extends _n{constructor(a,s=null){super(a,"AuthPKCEGrantCodeExchangeError",500,void 0),this.details=null,this.details=s}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{details:this.details})}}class jS extends _n{constructor(){super("PKCE code verifier not found in storage. This can happen if the auth flow was initiated in a different browser or device, or if the storage was cleared. For SSR frameworks (Next.js, SvelteKit, etc.), use @supabase/ssr on both the server and client to store the code verifier in cookies.","AuthPKCECodeVerifierMissingError",400,"pkce_code_verifier_not_found")}}class so extends _n{constructor(a,s){super(a,"AuthRetryableFetchError",s,void 0)}}function as(r){return q(r)&&r.name==="AuthRetryableFetchError"}class Hm extends _n{constructor(a="Refresh result discarded: session state changed mid-flight (e.g., concurrent signOut)"){super(a,"AuthRefreshDiscardedError",409,void 0)}}function qm(r){return q(r)&&r.name==="AuthRefreshDiscardedError"}class Im extends _n{constructor(a,s,l){super(a,"AuthWeakPasswordError",s,"weak_password"),this.reasons=l}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{reasons:this.reasons})}}class fo extends _n{constructor(a){super(a,"AuthInvalidJwtError",400,"invalid_jwt")}}const go="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_".split(""),Gm=` 	
\r=`.split(""),DS=(()=>{const r=new Array(128);for(let a=0;a<r.length;a+=1)r[a]=-1;for(let a=0;a<Gm.length;a+=1)r[Gm[a].charCodeAt(0)]=-2;for(let a=0;a<go.length;a+=1)r[go[a].charCodeAt(0)]=a;return r})();function Pm(r,a,s){if(r!==null)for(a.queue=a.queue<<8|r,a.queuedBits+=8;a.queuedBits>=6;){const l=a.queue>>a.queuedBits-6&63;s(go[l]),a.queuedBits-=6}else if(a.queuedBits>0)for(a.queue=a.queue<<6-a.queuedBits,a.queuedBits=6;a.queuedBits>=6;){const l=a.queue>>a.queuedBits-6&63;s(go[l]),a.queuedBits-=6}}function Uy(r,a,s){const l=DS[r];if(l>-1)for(a.queue=a.queue<<6|l,a.queuedBits+=6;a.queuedBits>=8;)s(a.queue>>a.queuedBits-8&255),a.queuedBits-=8;else{if(l===-2)return;throw new Error(`Invalid Base64-URL character "${String.fromCharCode(r)}"`)}}function Vm(r){const a=[],s=d=>{a.push(String.fromCodePoint(d))},l={utf8seq:0,codepoint:0},c={queue:0,queuedBits:0},h=d=>{zS(d,l,s)};for(let d=0;d<r.length;d+=1)Uy(r.charCodeAt(d),c,h);return a.join("")}function US(r,a){if(r<=127){a(r);return}else if(r<=2047){a(192|r>>6),a(128|r&63);return}else if(r<=65535){a(224|r>>12),a(128|r>>6&63),a(128|r&63);return}else if(r<=1114111){a(240|r>>18),a(128|r>>12&63),a(128|r>>6&63),a(128|r&63);return}throw new Error(`Unrecognized Unicode codepoint: ${r.toString(16)}`)}function MS(r,a){for(let s=0;s<r.length;s+=1){let l=r.charCodeAt(s);if(l>55295&&l<=56319){const c=(l-55296)*1024&65535;l=(r.charCodeAt(s+1)-56320&65535|c)+65536,s+=1}US(l,a)}}function zS(r,a,s){if(a.utf8seq===0){if(r<=127){s(r);return}for(let l=1;l<6;l+=1)if((r>>7-l&1)===0){a.utf8seq=l;break}if(a.utf8seq===2)a.codepoint=r&31;else if(a.utf8seq===3)a.codepoint=r&15;else if(a.utf8seq===4)a.codepoint=r&7;else throw new Error("Invalid UTF-8 sequence");a.utf8seq-=1}else if(a.utf8seq>0){if(r<=127)throw new Error("Invalid UTF-8 sequence");a.codepoint=a.codepoint<<6|r&63,a.utf8seq-=1,a.utf8seq===0&&s(a.codepoint)}}function ar(r){const a=[],s={queue:0,queuedBits:0},l=c=>{a.push(c)};for(let c=0;c<r.length;c+=1)Uy(r.charCodeAt(c),s,l);return new Uint8Array(a)}function BS(r){const a=[];return MS(r,s=>a.push(s)),new Uint8Array(a)}function Za(r){const a=[],s={queue:0,queuedBits:0},l=c=>{a.push(c)};return r.forEach(c=>Pm(c,s,l)),Pm(null,s,l),a.join("")}function My(r){return Math.round(Date.now()/1e3)+r}function LS(){return Symbol("auth-callback")}const lt=()=>typeof window<"u"&&typeof document<"u",Ka={tested:!1,writable:!1},zy=()=>{if(!lt())return!1;try{if(typeof globalThis.localStorage!="object")return!1}catch{return!1}if(Ka.tested)return Ka.writable;const r=`lswt-${Math.random()}${Math.random()}`;try{globalThis.localStorage.setItem(r,r),globalThis.localStorage.removeItem(r),Ka.tested=!0,Ka.writable=!0}catch{Ka.tested=!0,Ka.writable=!1}return Ka.writable};function $m(r){const a={},s=new URL(r);if(s.hash&&s.hash[0]==="#")try{new URLSearchParams(s.hash.substring(1)).forEach((c,h)=>{a[h]=c})}catch{}return s.searchParams.forEach((l,c)=>{a[c]=l}),a}const By=r=>r?(...a)=>r(...a):(...a)=>fetch(...a),HS=r=>typeof r=="object"&&r!==null&&"status"in r&&"ok"in r&&"json"in r&&typeof r.json=="function",Pn=async(r,a,s)=>{await r.setItem(a,JSON.stringify(s))},ct=async(r,a)=>{const s=await r.getItem(a);if(!s)return null;try{return JSON.parse(s)}catch{return null}},Tt=async(r,a)=>{await r.removeItem(a)};class _o{constructor(){this.promise=new _o.promiseConstructor((a,s)=>{this.resolve=a,this.reject=s})}}_o.promiseConstructor=Promise;function ao(r){const a=r.split(".");if(a.length!==3)throw new fo("Invalid JWT structure");for(let l=0;l<a.length;l++)if(!RS.test(a[l]))throw new fo("JWT not in base64url format");return{header:JSON.parse(Vm(a[0])),payload:JSON.parse(Vm(a[1])),signature:ar(a[2]),raw:{header:a[0],payload:a[1]}}}async function qS(r){return await new Promise(a=>{setTimeout(()=>a(null),r)})}function IS(r,a){return new Promise((l,c)=>{(async()=>{for(let h=0;h<1/0;h++)try{const d=await r(h);if(!a(h,null,d)){l(d);return}}catch(d){if(!a(h,d)){c(d);return}}})()})}function Ly(r){return("0"+r.toString(16)).substr(-2)}function GS(){const a=new Uint32Array(56);if(typeof crypto>"u"){const s="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~",l=s.length;let c="";for(let h=0;h<56;h++)c+=s.charAt(Math.floor(Math.random()*l));return c}return crypto.getRandomValues(a),Array.from(a,Ly).join("")}async function PS(r){const s=new TextEncoder().encode(r),l=await crypto.subtle.digest("SHA-256",s),c=new Uint8Array(l);return Array.from(c).map(h=>String.fromCharCode(h)).join("")}async function VS(r){if(!(typeof crypto<"u"&&typeof crypto.subtle<"u"&&typeof TextEncoder<"u"))return console.warn("WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256."),r;const s=await PS(r);return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}const $S=/^[a-zA-Z0-9_-]{8,64}$/;function lo(r){return typeof r=="string"&&$S.test(r)?r:null}function KS(){if(typeof crypto<"u"&&typeof crypto.getRandomValues=="function"){const a=new Uint8Array(16);return crypto.getRandomValues(a),Array.from(a,Ly).join("")}let r="";for(let a=0;a<32;a++)r+=Math.floor(Math.random()*16).toString(16);return r}const ir=(r,a)=>`${r}-flow-${a}-code-verifier`,vs=r=>`${r}-flows-code-verifier`;async function jh(r,a){const s=await ct(r,vs(a));return Array.isArray(s)?s.filter(l=>lo(l)!==null):[]}async function YS(r,a,s,l,c){await Pn(r,ir(a,s),l);const h=(await jh(r,a)).filter(d=>d!==s);for(h.push(s);h.length>CS;){const d=h.shift();await Tt(r,ir(a,d)),c==null||c(d)}await Pn(r,vs(a),h),await Pn(r,`${a}-code-verifier`,l)}async function XS(r,a,s){if(s){const c=await ct(r,ir(a,s));return{verifier:typeof c=="string"?c:null,flowId:s}}const l=await ct(r,`${a}-code-verifier`);return{verifier:typeof l=="string"?l:null,flowId:null}}async function tn(r,a,s){const l=`${a}-code-verifier`;if(!s){await Tt(r,l);return}const c=ir(a,s),h=await ct(r,c);await Tt(r,c);const d=await jh(r,a),g=d.filter(v=>v!==s);g.length!==d.length&&(g.length>0?await Pn(r,vs(a),g):await Tt(r,vs(a))),h!=null&&h===await ct(r,l)&&await Tt(r,l)}async function JS(r,a){const s=await jh(r,a);for(const l of s)await Tt(r,ir(a,l));await Tt(r,vs(a)),await Tt(r,`${a}-code-verifier`)}function QS(r,a){const s=r.indexOf("#");let l=s===-1?r:r.slice(0,s);const c=s===-1?"":r.slice(s),h=l.indexOf("?");if(h!==-1){const g=l.slice(0,h),v=l.slice(h+1).split("&").filter(m=>m!==""&&m!==Qa&&!m.startsWith(`${Qa}=`));l=v.length>0?`${g}?${v.join("&")}`:g}const d=l.includes("?")?"&":"?";return`${l}${d}${Qa}=${encodeURIComponent(a)}${c}`}async function ZS(r,a,s=!1,l){const c=GS();let h=c;s&&(h+="/recovery");const d=KS();await YS(r,a,d,h,l);const g=await VS(c);return[g,c===g?"plain":"s256",d]}const FS=/^2[0-9]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;function WS(r){const a=r.headers.get(Sh);if(!a||!a.match(FS))return null;try{return new Date(`${a}T00:00:00.0Z`)}catch{return null}}function eT(r){if(!r)throw new Error("Missing exp claim");const a=Math.floor(Date.now()/1e3);if(r<=a)throw new Error("JWT has expired")}function tT(r){switch(r){case"RS256":return{name:"RSASSA-PKCS1-v1_5",hash:{name:"SHA-256"}};case"ES256":return{name:"ECDSA",namedCurve:"P-256",hash:{name:"SHA-256"}};default:throw new Error("Invalid alg claim")}}const nT=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;function Ln(r){if(!nT.test(r))throw new Error("@supabase/auth-js: Expected parameter to be UUID but is not")}function is(r){if(!r.recoveryCodes)throw new Error("@supabase/auth-js: the MFA recovery codes API is experimental and disabled by default. Enable it by passing `auth: { experimental: { recoveryCodes: true } }` to createClient (or to the GoTrueClient constructor).")}function ch(){const r={};return new Proxy(r,{get:(a,s)=>{if(s==="__isUserNotAvailableProxy")return!0;if(typeof s=="symbol"){const l=s.toString();if(l==="Symbol(Symbol.toPrimitive)"||l==="Symbol(Symbol.toStringTag)"||l==="Symbol(util.inspect.custom)")return}throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Accessing the "${s}" property of the session object is not supported. Please use getUser() instead.`)},set:(a,s)=>{throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Setting the "${s}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`)},deleteProperty:(a,s)=>{throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Deleting the "${s}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`)}})}function aT(r,a){return new Proxy(r,{get:(s,l,c)=>{if(l==="__isInsecureUserWarningProxy")return!0;if(typeof l=="symbol"){const h=l.toString();if(h==="Symbol(Symbol.toPrimitive)"||h==="Symbol(Symbol.toStringTag)"||h==="Symbol(util.inspect.custom)"||h==="Symbol(nodejs.util.inspect.custom)")return Reflect.get(s,l,c)}return!a.value&&typeof l=="string"&&(console.warn("Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and may not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server."),a.value=!0),Reflect.get(s,l,c)}})}function Km(r){return JSON.parse(JSON.stringify(r))}const Ya=r=>{if(typeof r=="object"&&r!==null){const a=r;if(typeof a.msg=="string")return a.msg;if(typeof a.message=="string")return a.message;if(typeof a.error_description=="string")return a.error_description;if(typeof a.error=="string")return a.error}return JSON.stringify(r)},Ym=[500,501,502,503,504,520,521,522,523,524,525,526,527,528,529,530];async function Xm(r){var a;if(!HS(r))throw new so(Ya(r),0);let s;try{s=await r.json()}catch(h){throw Ym.includes(r.status)?new so(r.statusText||`HTTP ${r.status}`,r.status):new an(Ya(h),h)}if(Ym.includes(r.status))throw new so(Ya(s),r.status);let l;const c=WS(r);if(c&&c.getTime()>=Dy["2024-01-01"].timestamp&&typeof s=="object"&&s&&typeof s.code=="string"?l=s.code:typeof s=="object"&&s&&typeof s.error_code=="string"&&(l=s.error_code),l){if(l==="weak_password")throw new Im(Ya(s),r.status,((a=s.weak_password)===null||a===void 0?void 0:a.reasons)||[]);if(l==="session_not_found")throw new Fe}else if(typeof s=="object"&&s&&typeof s.weak_password=="object"&&s.weak_password&&Array.isArray(s.weak_password.reasons)&&s.weak_password.reasons.length&&s.weak_password.reasons.reduce((h,d)=>h&&typeof d=="string",!0))throw new Im(Ya(s),r.status,s.weak_password.reasons);throw new kS(Ya(s),r.status||500,l)}const iT=(r,a,s,l)=>{const c={method:r,headers:(a==null?void 0:a.headers)||{}};return r==="GET"?c:(c.headers=Object.assign({"Content-Type":"application/json;charset=UTF-8"},a==null?void 0:a.headers),c.body=JSON.stringify(l),Object.assign(Object.assign({},c),s))};async function V(r,a,s,l){var c;const h=Object.assign({},l==null?void 0:l.headers);h[Sh]||(h[Sh]=Dy["2024-01-01"].name),l!=null&&l.jwt&&(h.Authorization=`Bearer ${l.jwt}`);const d=(c=l==null?void 0:l.query)!==null&&c!==void 0?c:{};l!=null&&l.redirectTo&&(d.redirect_to=l.redirectTo);const g=Object.keys(d).length?"?"+new URLSearchParams(d).toString():"",v=await rT(r,a,s+g,{headers:h,noResolveJson:l==null?void 0:l.noResolveJson},{},l==null?void 0:l.body);return l!=null&&l.xform?l==null?void 0:l.xform(v):{data:Object.assign({},v),error:null}}async function rT(r,a,s,l,c,h){const d=iT(a,l,c,h);let g;try{g=await r(s,Object.assign({},d))}catch(v){throw new so(Ya(v),0)}if(g.ok||await Xm(g),l!=null&&l.noResolveJson)return g;try{return await g.json()}catch(v){await Xm(v)}}function Yt(r){var a;let s=null;oT(r)&&(s=Object.assign({},r),r.expires_at||(s.expires_at=My(r.expires_in)));const l=(a=r.user)!==null&&a!==void 0?a:typeof(r==null?void 0:r.id)=="string"?r:null;return{data:{session:s,user:l},error:null}}function Jm(r){const a=Yt(r);return!a.error&&r.weak_password&&typeof r.weak_password=="object"&&Array.isArray(r.weak_password.reasons)&&r.weak_password.reasons.length&&r.weak_password.message&&typeof r.weak_password.message=="string"&&r.weak_password.reasons.reduce((s,l)=>s&&typeof l=="string",!0)&&(a.data.weak_password=r.weak_password),a}function Fa(r){var a;return{data:{user:(a=r.user)!==null&&a!==void 0?a:r},error:null}}function sT(r){return{data:r,error:null}}function lT(r){const{action_link:a,email_otp:s,hashed_token:l,redirect_to:c,verification_type:h}=r,d=bo(r,["action_link","email_otp","hashed_token","redirect_to","verification_type"]),g={action_link:a,email_otp:s,hashed_token:l,redirect_to:c,verification_type:h},v=Object.assign({},d);return{data:{properties:g,user:v},error:null}}function Qm(r){return r}function oT(r){return!!r.access_token&&!!r.refresh_token&&!!r.expires_in}const hh=["global","local","others"];class uT{constructor({url:a="",headers:s={},fetch:l,experimental:c}){this.url=a,this.headers=s,this.fetch=By(l),this.experimental=c??{},this.mfa={listFactors:this._listFactors.bind(this),deleteFactor:this._deleteFactor.bind(this)},this.oauth={listClients:this._listOAuthClients.bind(this),createClient:this._createOAuthClient.bind(this),getClient:this._getOAuthClient.bind(this),updateClient:this._updateOAuthClient.bind(this),deleteClient:this._deleteOAuthClient.bind(this),regenerateClientSecret:this._regenerateOAuthClientSecret.bind(this)},this.customProviders={listProviders:this._listCustomProviders.bind(this),createProvider:this._createCustomProvider.bind(this),getProvider:this._getCustomProvider.bind(this),updateProvider:this._updateCustomProvider.bind(this),deleteProvider:this._deleteCustomProvider.bind(this)},this.passkey={listPasskeys:this._adminListPasskeys.bind(this),deletePasskey:this._adminDeletePasskey.bind(this)}}async signOut(a,s=hh[0]){if(hh.indexOf(s)<0)throw new Error(`@supabase/auth-js: Parameter scope must be one of ${hh.join(", ")}`);try{return await V(this.fetch,"POST",`${this.url}/logout?scope=${s}`,{headers:this.headers,jwt:a,noResolveJson:!0}),{data:null,error:null}}catch(l){if(q(l))return{data:null,error:l};throw l}}async inviteUserByEmail(a,s={}){try{return await V(this.fetch,"POST",`${this.url}/invite`,{body:{email:a,data:s.data},headers:this.headers,redirectTo:s.redirectTo,xform:Fa})}catch(l){if(q(l))return{data:{user:null},error:l};throw l}}async generateLink(a){try{const{options:s}=a,l=bo(a,["options"]),c=Object.assign(Object.assign({},l),s);return"newEmail"in l&&(c.new_email=l==null?void 0:l.newEmail,delete c.newEmail),await V(this.fetch,"POST",`${this.url}/admin/generate_link`,{body:c,headers:this.headers,xform:lT,redirectTo:s==null?void 0:s.redirectTo})}catch(s){if(q(s))return{data:{properties:null,user:null},error:s};throw s}}async createUser(a){try{return await V(this.fetch,"POST",`${this.url}/admin/users`,{body:a,headers:this.headers,xform:Fa})}catch(s){if(q(s))return{data:{user:null},error:s};throw s}}async listUsers(a){var s,l,c,h,d,g,v;try{const m={nextPage:null,lastPage:0,total:0},p=await V(this.fetch,"GET",`${this.url}/admin/users`,{headers:this.headers,noResolveJson:!0,query:{page:(l=(s=a==null?void 0:a.page)===null||s===void 0?void 0:s.toString())!==null&&l!==void 0?l:"",per_page:(h=(c=a==null?void 0:a.perPage)===null||c===void 0?void 0:c.toString())!==null&&h!==void 0?h:""},xform:Qm});if(p.error)throw p.error;const b=await p.json(),w=(d=p.headers.get("x-total-count"))!==null&&d!==void 0?d:0,T=(v=(g=p.headers.get("link"))===null||g===void 0?void 0:g.split(","))!==null&&v!==void 0?v:[];return T.length>0&&(T.forEach(j=>{const U=parseInt(j.split(";")[0].split("=")[1].substring(0,1)),D=JSON.parse(j.split(";")[1].split("=")[1]);m[`${D}Page`]=U}),m.total=parseInt(w)),{data:Object.assign(Object.assign({},b),m),error:null}}catch(m){if(q(m))return{data:{users:[]},error:m};throw m}}async getUserById(a){Ln(a);try{return await V(this.fetch,"GET",`${this.url}/admin/users/${a}`,{headers:this.headers,xform:Fa})}catch(s){if(q(s))return{data:{user:null},error:s};throw s}}async updateUserById(a,s){Ln(a);try{return await V(this.fetch,"PUT",`${this.url}/admin/users/${a}`,{body:s,headers:this.headers,xform:Fa})}catch(l){if(q(l))return{data:{user:null},error:l};throw l}}async deleteUser(a,s=!1){Ln(a);try{const{data:l,error:c}=await this.getUserById(a);return c?{data:{user:null},error:c}:(await V(this.fetch,"DELETE",`${this.url}/admin/users/${a}`,{headers:this.headers,body:{should_soft_delete:s},noResolveJson:!0}),{data:l,error:null})}catch(l){if(q(l))return{data:{user:null},error:l};throw l}}async _listFactors(a){Ln(a.userId);try{const{data:s,error:l}=await V(this.fetch,"GET",`${this.url}/admin/users/${a.userId}/factors`,{headers:this.headers,xform:c=>({data:{factors:c},error:null})});return{data:s,error:l}}catch(s){if(q(s))return{data:null,error:s};throw s}}async _deleteFactor(a){Ln(a.userId),Ln(a.id);try{return{data:await V(this.fetch,"DELETE",`${this.url}/admin/users/${a.userId}/factors/${a.id}`,{headers:this.headers}),error:null}}catch(s){if(q(s))return{data:null,error:s};throw s}}async _listOAuthClients(a){var s,l,c,h,d,g,v;try{const m={nextPage:null,lastPage:0,total:0},p=await V(this.fetch,"GET",`${this.url}/admin/oauth/clients`,{headers:this.headers,noResolveJson:!0,query:{page:(l=(s=a==null?void 0:a.page)===null||s===void 0?void 0:s.toString())!==null&&l!==void 0?l:"",per_page:(h=(c=a==null?void 0:a.perPage)===null||c===void 0?void 0:c.toString())!==null&&h!==void 0?h:""},xform:Qm});if(p.error)throw p.error;const b=await p.json(),w=(d=p.headers.get("x-total-count"))!==null&&d!==void 0?d:0,T=(v=(g=p.headers.get("link"))===null||g===void 0?void 0:g.split(","))!==null&&v!==void 0?v:[];return T.length>0&&(T.forEach(j=>{const U=parseInt(j.split(";")[0].split("=")[1].substring(0,1)),D=JSON.parse(j.split(";")[1].split("=")[1]);m[`${D}Page`]=U}),m.total=parseInt(w)),{data:Object.assign(Object.assign({},b),m),error:null}}catch(m){if(q(m))return{data:{clients:[]},error:m};throw m}}async _createOAuthClient(a){try{return await V(this.fetch,"POST",`${this.url}/admin/oauth/clients`,{body:a,headers:this.headers,xform:s=>({data:s,error:null})})}catch(s){if(q(s))return{data:null,error:s};throw s}}async _getOAuthClient(a){try{return await V(this.fetch,"GET",`${this.url}/admin/oauth/clients/${a}`,{headers:this.headers,xform:s=>({data:s,error:null})})}catch(s){if(q(s))return{data:null,error:s};throw s}}async _updateOAuthClient(a,s){try{return await V(this.fetch,"PUT",`${this.url}/admin/oauth/clients/${a}`,{body:s,headers:this.headers,xform:l=>({data:l,error:null})})}catch(l){if(q(l))return{data:null,error:l};throw l}}async _deleteOAuthClient(a){try{return await V(this.fetch,"DELETE",`${this.url}/admin/oauth/clients/${a}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(s){if(q(s))return{data:null,error:s};throw s}}async _regenerateOAuthClientSecret(a){try{return await V(this.fetch,"POST",`${this.url}/admin/oauth/clients/${a}/regenerate_secret`,{headers:this.headers,xform:s=>({data:s,error:null})})}catch(s){if(q(s))return{data:null,error:s};throw s}}async _listCustomProviders(a){try{const s={};return a!=null&&a.type&&(s.type=a.type),await V(this.fetch,"GET",`${this.url}/admin/custom-providers`,{headers:this.headers,query:s,xform:l=>{var c;return{data:{providers:(c=l==null?void 0:l.providers)!==null&&c!==void 0?c:[]},error:null}}})}catch(s){if(q(s))return{data:{providers:[]},error:s};throw s}}async _createCustomProvider(a){try{return await V(this.fetch,"POST",`${this.url}/admin/custom-providers`,{body:a,headers:this.headers,xform:s=>({data:s,error:null})})}catch(s){if(q(s))return{data:null,error:s};throw s}}async _getCustomProvider(a){try{return await V(this.fetch,"GET",`${this.url}/admin/custom-providers/${a}`,{headers:this.headers,xform:s=>({data:s,error:null})})}catch(s){if(q(s))return{data:null,error:s};throw s}}async _updateCustomProvider(a,s){try{return await V(this.fetch,"PUT",`${this.url}/admin/custom-providers/${a}`,{body:s,headers:this.headers,xform:l=>({data:l,error:null})})}catch(l){if(q(l))return{data:null,error:l};throw l}}async _deleteCustomProvider(a){try{return await V(this.fetch,"DELETE",`${this.url}/admin/custom-providers/${a}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(s){if(q(s))return{data:null,error:s};throw s}}async _adminListPasskeys(a){Ln(a.userId);try{return await V(this.fetch,"GET",`${this.url}/admin/users/${a.userId}/passkeys`,{headers:this.headers,xform:s=>({data:s,error:null})})}catch(s){if(q(s))return{data:null,error:s};throw s}}async _adminDeletePasskey(a){Ln(a.userId),Ln(a.passkeyId);try{return await V(this.fetch,"DELETE",`${this.url}/admin/users/${a.userId}/passkeys/${a.passkeyId}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(s){if(q(s))return{data:null,error:s};throw s}}}function Zm(r={}){return{getItem:a=>r[a]||null,setItem:(a,s)=>{r[a]=s},removeItem:a=>{delete r[a]}}}globalThis&&zy()&&globalThis.localStorage&&globalThis.localStorage.getItem("supabase.gotrue-js.locks.debug");class cT extends Error{constructor(a){super(a),this.isAcquireTimeout=!0}}function hT(){if(typeof globalThis!="object")try{Object.defineProperty(Object.prototype,"__magic__",{get:function(){return this},configurable:!0}),__magic__.globalThis=__magic__,delete Object.prototype.__magic__}catch{typeof self<"u"&&(self.globalThis=self)}}function Hy(r){if(!/^0x[a-fA-F0-9]{40}$/.test(r))throw new Error(`@supabase/auth-js: Address "${r}" is invalid.`);return r.toLowerCase()}function dT(r){return parseInt(r,16)}function fT(r){const a=new TextEncoder().encode(r);return"0x"+Array.from(a,l=>l.toString(16).padStart(2,"0")).join("")}function gT(r){var a;const{chainId:s,domain:l,expirationTime:c,issuedAt:h=new Date,nonce:d,notBefore:g,requestId:v,resources:m,scheme:p,uri:b,version:w}=r;{if(!Number.isInteger(s))throw new Error(`@supabase/auth-js: Invalid SIWE message field "chainId". Chain ID must be a EIP-155 chain ID. Provided value: ${s}`);if(!l)throw new Error('@supabase/auth-js: Invalid SIWE message field "domain". Domain must be provided.');if(d&&d.length<8)throw new Error(`@supabase/auth-js: Invalid SIWE message field "nonce". Nonce must be at least 8 characters. Provided value: ${d}`);if(!b)throw new Error('@supabase/auth-js: Invalid SIWE message field "uri". URI must be provided.');if(w!=="1")throw new Error(`@supabase/auth-js: Invalid SIWE message field "version". Version must be '1'. Provided value: ${w}`);if(!((a=r.statement)===null||a===void 0)&&a.includes(`
`))throw new Error(`@supabase/auth-js: Invalid SIWE message field "statement". Statement must not include '\\n'. Provided value: ${r.statement}`)}const T=Hy(r.address),j=p?`${p}://${l}`:l,U=r.statement?`${r.statement}
`:"",D=`${j} wants you to sign in with your Ethereum account:
${T}

${U}`;let L=`URI: ${b}
Version: ${w}
Chain ID: ${s}${d?`
Nonce: ${d}`:""}
Issued At: ${h.toISOString()}`;if(c&&(L+=`
Expiration Time: ${c.toISOString()}`),g&&(L+=`
Not Before: ${g.toISOString()}`),v&&(L+=`
Request ID: ${v}`),m){let I=`
Resources:`;for(const H of m){if(!H||typeof H!="string")throw new Error(`@supabase/auth-js: Invalid SIWE message field "resources". Every resource must be a valid string. Provided value: ${H}`);I+=`
- ${H}`}L+=I}return`${D}
${L}`}class $e extends Error{constructor({message:a,code:s,cause:l,name:c}){var h;super(a,{cause:l}),this.__isWebAuthnError=!0,this.name=(h=c??(l instanceof Error?l.name:void 0))!==null&&h!==void 0?h:"Unknown Error",this.code=s}toJSON(){return{name:this.name,message:this.message,code:this.code}}}class vo extends $e{constructor(a,s){super({code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:s,message:a}),this.name="WebAuthnUnknownError",this.originalError=s}}function vT({error:r,options:a}){var s,l,c;const{publicKey:h}=a;if(!h)throw Error("options was missing required publicKey property");if(r.name==="AbortError"){if(a.signal instanceof AbortSignal)return new $e({message:"Registration ceremony was sent an abort signal",code:"ERROR_CEREMONY_ABORTED",cause:r})}else if(r.name==="ConstraintError"){if(((s=h.authenticatorSelection)===null||s===void 0?void 0:s.requireResidentKey)===!0)return new $e({message:"Discoverable credentials were required but no available authenticator supported it",code:"ERROR_AUTHENTICATOR_MISSING_DISCOVERABLE_CREDENTIAL_SUPPORT",cause:r});if(a.mediation==="conditional"&&((l=h.authenticatorSelection)===null||l===void 0?void 0:l.userVerification)==="required")return new $e({message:"User verification was required during automatic registration but it could not be performed",code:"ERROR_AUTO_REGISTER_USER_VERIFICATION_FAILURE",cause:r});if(((c=h.authenticatorSelection)===null||c===void 0?void 0:c.userVerification)==="required")return new $e({message:"User verification was required but no available authenticator supported it",code:"ERROR_AUTHENTICATOR_MISSING_USER_VERIFICATION_SUPPORT",cause:r})}else{if(r.name==="InvalidStateError")return new $e({message:"The authenticator was previously registered",code:"ERROR_AUTHENTICATOR_PREVIOUSLY_REGISTERED",cause:r});if(r.name==="NotAllowedError")return new $e({message:r.message,code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:r});if(r.name==="NotSupportedError")return h.pubKeyCredParams.filter(g=>g.type==="public-key").length===0?new $e({message:'No entry in pubKeyCredParams was of type "public-key"',code:"ERROR_MALFORMED_PUBKEYCREDPARAMS",cause:r}):new $e({message:"No available authenticator supported any of the specified pubKeyCredParams algorithms",code:"ERROR_AUTHENTICATOR_NO_SUPPORTED_PUBKEYCREDPARAMS_ALG",cause:r});if(r.name==="SecurityError"){const d=window.location.hostname;if(qy(d)){if(h.rp.id!==d)return new $e({message:`The RP ID "${h.rp.id}" is invalid for this domain`,code:"ERROR_INVALID_RP_ID",cause:r})}else return new $e({message:`${window.location.hostname} is an invalid domain`,code:"ERROR_INVALID_DOMAIN",cause:r})}else if(r.name==="TypeError"){if(h.user.id.byteLength<1||h.user.id.byteLength>64)return new $e({message:"User ID was not between 1 and 64 characters",code:"ERROR_INVALID_USER_ID_LENGTH",cause:r})}else if(r.name==="UnknownError")return new $e({message:"The authenticator was unable to process the specified options, or could not create a new credential",code:"ERROR_AUTHENTICATOR_GENERAL_ERROR",cause:r})}return new $e({message:"a Non-Webauthn related error has occurred",code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:r})}function mT({error:r,options:a}){const{publicKey:s}=a;if(!s)throw Error("options was missing required publicKey property");if(r.name==="AbortError"){if(a.signal instanceof AbortSignal)return new $e({message:"Authentication ceremony was sent an abort signal",code:"ERROR_CEREMONY_ABORTED",cause:r})}else{if(r.name==="NotAllowedError")return new $e({message:r.message,code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:r});if(r.name==="SecurityError"){const l=window.location.hostname;if(qy(l)){if(s.rpId!==l)return new $e({message:`The RP ID "${s.rpId}" is invalid for this domain`,code:"ERROR_INVALID_RP_ID",cause:r})}else return new $e({message:`${window.location.hostname} is an invalid domain`,code:"ERROR_INVALID_DOMAIN",cause:r})}else if(r.name==="UnknownError")return new $e({message:"The authenticator was unable to process the specified options, or could not create a new assertion signature",code:"ERROR_AUTHENTICATOR_GENERAL_ERROR",cause:r})}return new $e({message:"a Non-Webauthn related error has occurred",code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:r})}class yT{createNewAbortSignal(){if(this.controller){const s=new Error("Cancelling existing WebAuthn API call for new one");s.name="AbortError",this.controller.abort(s)}const a=new AbortController;return this.controller=a,a.signal}cancelCeremony(){if(this.controller){const a=new Error("Manually cancelling existing WebAuthn API call");a.name="AbortError",this.controller.abort(a),this.controller=void 0}}}const Th=new yT;function Fm(r){if(!r)throw new Error("Credential creation options are required");if(typeof PublicKeyCredential<"u"&&"parseCreationOptionsFromJSON"in PublicKeyCredential&&typeof PublicKeyCredential.parseCreationOptionsFromJSON=="function")return PublicKeyCredential.parseCreationOptionsFromJSON(r);const{challenge:a,user:s,excludeCredentials:l}=r,c=bo(r,["challenge","user","excludeCredentials"]),h=ar(a).buffer,d=Object.assign(Object.assign({},s),{id:ar(s.id).buffer}),g=Object.assign(Object.assign({},c),{challenge:h,user:d});if(l&&l.length>0){g.excludeCredentials=new Array(l.length);for(let v=0;v<l.length;v++){const m=l[v];g.excludeCredentials[v]=Object.assign(Object.assign({},m),{id:ar(m.id).buffer,type:m.type||"public-key",transports:m.transports})}}return g}function Wm(r){if(!r)throw new Error("Credential request options are required");if(typeof PublicKeyCredential<"u"&&"parseRequestOptionsFromJSON"in PublicKeyCredential&&typeof PublicKeyCredential.parseRequestOptionsFromJSON=="function")return PublicKeyCredential.parseRequestOptionsFromJSON(r);const{challenge:a,allowCredentials:s}=r,l=bo(r,["challenge","allowCredentials"]),c=ar(a).buffer,h=Object.assign(Object.assign({},l),{challenge:c});if(s&&s.length>0){h.allowCredentials=new Array(s.length);for(let d=0;d<s.length;d++){const g=s[d];h.allowCredentials[d]=Object.assign(Object.assign({},g),{id:ar(g.id).buffer,type:g.type||"public-key",transports:g.transports})}}return h}function ey(r){var a;if("toJSON"in r&&typeof r.toJSON=="function")return r.toJSON();const s=r;return{id:r.id,rawId:r.id,response:{attestationObject:Za(new Uint8Array(r.response.attestationObject)),clientDataJSON:Za(new Uint8Array(r.response.clientDataJSON))},type:"public-key",clientExtensionResults:r.getClientExtensionResults(),authenticatorAttachment:(a=s.authenticatorAttachment)!==null&&a!==void 0?a:void 0}}function ty(r){var a;if("toJSON"in r&&typeof r.toJSON=="function")return r.toJSON();const s=r,l=r.getClientExtensionResults(),c=r.response;return{id:r.id,rawId:r.id,response:{authenticatorData:Za(new Uint8Array(c.authenticatorData)),clientDataJSON:Za(new Uint8Array(c.clientDataJSON)),signature:Za(new Uint8Array(c.signature)),userHandle:c.userHandle?Za(new Uint8Array(c.userHandle)):void 0},type:"public-key",clientExtensionResults:l,authenticatorAttachment:(a=s.authenticatorAttachment)!==null&&a!==void 0?a:void 0}}function qy(r){return r==="localhost"||/^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/i.test(r)}function mo(){var r,a;return!!(lt()&&"PublicKeyCredential"in window&&window.PublicKeyCredential&&"credentials"in navigator&&typeof((r=navigator==null?void 0:navigator.credentials)===null||r===void 0?void 0:r.create)=="function"&&typeof((a=navigator==null?void 0:navigator.credentials)===null||a===void 0?void 0:a.get)=="function")}async function Iy(r){try{const a=await navigator.credentials.create(r);return a?a instanceof PublicKeyCredential?{data:a,error:null}:{data:null,error:new vo("Browser returned unexpected credential type",a)}:{data:null,error:new vo("Empty credential response",a)}}catch(a){return{data:null,error:vT({error:a,options:r})}}}async function Gy(r){try{const a=await navigator.credentials.get(r);return a?a instanceof PublicKeyCredential?{data:a,error:null}:{data:null,error:new vo("Browser returned unexpected credential type",a)}:{data:null,error:new vo("Empty credential response",a)}}catch(a){return{data:null,error:mT({error:a,options:r})}}}const pT={hints:["security-key"],authenticatorSelection:{authenticatorAttachment:"cross-platform",requireResidentKey:!1,userVerification:"preferred",residentKey:"discouraged"},attestation:"direct"},bT={userVerification:"preferred",hints:["security-key"],attestation:"direct"};function yo(...r){const a=c=>c!==null&&typeof c=="object"&&!Array.isArray(c),s=c=>c instanceof ArrayBuffer||ArrayBuffer.isView(c),l={};for(const c of r)if(c)for(const h in c){const d=c[h];if(d!==void 0)if(Array.isArray(d))l[h]=d;else if(s(d))l[h]=d;else if(a(d)){const g=l[h];a(g)?l[h]=yo(g,d):l[h]=yo(d)}else l[h]=d}return l}function _T(r,a){return yo(pT,r,a||{})}function wT(r,a){return yo(bT,r,a||{})}class ST{constructor(a){this.client=a,this.enroll=this._enroll.bind(this),this.challenge=this._challenge.bind(this),this.verify=this._verify.bind(this),this.authenticate=this._authenticate.bind(this),this.register=this._register.bind(this)}async _enroll(a){return this.client.mfa.enroll(Object.assign(Object.assign({},a),{factorType:"webauthn"}))}async _challenge({factorId:a,webauthn:s,friendlyName:l,signal:c},h){var d;try{const{data:g,error:v}=await this.client.mfa.challenge({factorId:a,webauthn:s});if(!g)return{data:null,error:v};const m=c??Th.createNewAbortSignal();if(g.webauthn.type==="create"){const{user:p}=g.webauthn.credential_options.publicKey;if(!p.name){const b=l;if(b)p.name=`${p.id}:${b}`;else{const T=(await this.client.getUser()).data.user,j=((d=T==null?void 0:T.user_metadata)===null||d===void 0?void 0:d.name)||(T==null?void 0:T.email)||(T==null?void 0:T.id)||"User";p.name=`${p.id}:${j}`}}p.displayName||(p.displayName=p.name)}switch(g.webauthn.type){case"create":{const p=_T(g.webauthn.credential_options.publicKey,h==null?void 0:h.create),{data:b,error:w}=await Iy({publicKey:p,signal:m});return b?{data:{factorId:a,challengeId:g.id,webauthn:{type:g.webauthn.type,credential_response:b}},error:null}:{data:null,error:w}}case"request":{const p=wT(g.webauthn.credential_options.publicKey,h==null?void 0:h.request),{data:b,error:w}=await Gy(Object.assign(Object.assign({},g.webauthn.credential_options),{publicKey:p,signal:m}));return b?{data:{factorId:a,challengeId:g.id,webauthn:{type:g.webauthn.type,credential_response:b}},error:null}:{data:null,error:w}}}}catch(g){return q(g)?{data:null,error:g}:{data:null,error:new an("Unexpected error in challenge",g)}}}async _verify({challengeId:a,factorId:s,webauthn:l}){return this.client.mfa.verify({factorId:s,challengeId:a,webauthn:l})}async _authenticate({factorId:a,webauthn:{rpId:s=typeof window<"u"?window.location.hostname:void 0,rpOrigins:l=typeof window<"u"?[window.location.origin]:void 0,signal:c}={}},h){if(!s)return{data:null,error:new gs("rpId is required for WebAuthn authentication")};try{if(!mo())return{data:null,error:new an("Browser does not support WebAuthn",null)};const{data:d,error:g}=await this.challenge({factorId:a,webauthn:{rpId:s,rpOrigins:l},signal:c},{request:h});if(!d)return{data:null,error:g};const{webauthn:v}=d;return this._verify({factorId:a,challengeId:d.challengeId,webauthn:{type:v.type,rpId:s,rpOrigins:l,credential_response:v.credential_response}})}catch(d){return q(d)?{data:null,error:d}:{data:null,error:new an("Unexpected error in authenticate",d)}}}async _register({friendlyName:a,webauthn:{rpId:s=typeof window<"u"?window.location.hostname:void 0,rpOrigins:l=typeof window<"u"?[window.location.origin]:void 0,signal:c}={}},h){if(!s)return{data:null,error:new gs("rpId is required for WebAuthn registration")};try{if(!mo())return{data:null,error:new an("Browser does not support WebAuthn",null)};const{data:d,error:g}=await this._enroll({friendlyName:a});if(!d)return await this.client.mfa.listFactors().then(p=>{var b;return(b=p.data)===null||b===void 0?void 0:b.all.find(w=>w.factor_type==="webauthn"&&w.friendly_name===a&&w.status==="unverified")}).then(p=>p?this.client.mfa.unenroll({factorId:p==null?void 0:p.id}):void 0),{data:null,error:g};const{data:v,error:m}=await this._challenge({factorId:d.id,friendlyName:d.friendly_name,webauthn:{rpId:s,rpOrigins:l},signal:c},{create:h});return v?this._verify({factorId:d.id,challengeId:v.challengeId,webauthn:{rpId:s,rpOrigins:l,type:v.webauthn.type,credential_response:v.webauthn.credential_response}}):{data:null,error:m}}catch(d){return q(d)?{data:null,error:d}:{data:null,error:new an("Unexpected error in register",d)}}}}hT();const TT={url:ES,storageKey:AS,autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,headers:OS,flowType:"implicit",debug:!1,hasCustomAuthorizationHeader:!1,throwOnError:!1,lockAcquireTimeout:5e3,skipAutoInitialize:!1,experimental:{}},Xi={};let ny=!1;class ms{get jwks(){var a,s;return(s=(a=Xi[this.storageKey])===null||a===void 0?void 0:a.jwks)!==null&&s!==void 0?s:{keys:[]}}set jwks(a){Xi[this.storageKey]=Object.assign(Object.assign({},Xi[this.storageKey]),{jwks:a})}get jwks_cached_at(){var a,s;return(s=(a=Xi[this.storageKey])===null||a===void 0?void 0:a.cachedAt)!==null&&s!==void 0?s:Number.MIN_SAFE_INTEGER}set jwks_cached_at(a){Xi[this.storageKey]=Object.assign(Object.assign({},Xi[this.storageKey]),{cachedAt:a})}constructor(a){var s,l,c;this.userStorage=null,this.memoryStorage=null,this.stateChangeEmitters=new Map,this.autoRefreshTicker=null,this.autoRefreshTickTimeout=null,this.visibilityChangedCallback=null,this.refreshingDeferred=null,this.lastRefreshFailure=null,this._sessionRemovalEpoch=0,this.initializePromise=null,this._pendingInitNotifications=null,this.detectSessionInUrl=!0,this.hasCustomAuthorizationHeader=!1,this.suppressGetSessionWarning=!1,this.lock=null,this.lockAcquired=!1,this.pendingInLock=[],this.broadcastChannel=null,this.logger=console.log;const h=Object.assign(Object.assign({},TT),a);if(this.storageKey=h.storageKey,this.instanceID=(s=ms.nextInstanceID[this.storageKey])!==null&&s!==void 0?s:0,ms.nextInstanceID[this.storageKey]=this.instanceID+1,this.logDebugMessages=!!h.debug,typeof h.debug=="function"&&(this.logger=h.debug),this.instanceID>0&&lt()){const d=`${this._logPrefix()} Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.`;console.warn(d),this.logDebugMessages&&console.trace(d)}if(this.persistSession=h.persistSession,this.autoRefreshToken=h.autoRefreshToken,this.experimental=(l=h.experimental)!==null&&l!==void 0?l:{},this.admin=new uT({url:h.url,headers:h.headers,fetch:h.fetch,experimental:this.experimental}),this.url=h.url,this.headers=h.headers,this.fetch=By(h.fetch),this.detectSessionInUrl=h.detectSessionInUrl,this.flowType=h.flowType,this.hasCustomAuthorizationHeader=h.hasCustomAuthorizationHeader,this.throwOnError=h.throwOnError,this.lockAcquireTimeout=h.lockAcquireTimeout,h.lock!=null&&(this.lock=h.lock,ny||(ny=!0,console.warn(`${this._logPrefix()} The "lock" option is deprecated and will be removed in v3. The client now coordinates session refreshes without a lock, so most apps can drop the option. See https://github.com/supabase/supabase-js/blob/master/packages/core/auth-js/migrations/lockless-coordination.md`))),this.jwks||(this.jwks={keys:[]},this.jwks_cached_at=Number.MIN_SAFE_INTEGER),this.mfa={verify:this._verify.bind(this),enroll:this._enroll.bind(this),unenroll:this._unenroll.bind(this),challenge:this._challenge.bind(this),listFactors:this._listFactors.bind(this),challengeAndVerify:this._challengeAndVerify.bind(this),getAuthenticatorAssuranceLevel:this._getAuthenticatorAssuranceLevel.bind(this),webauthn:new ST(this),recoveryCodes:{getStatus:this._getRecoveryCodesStatus.bind(this),generate:this._generateRecoveryCodes.bind(this),verify:this._verifyRecoveryCode.bind(this),regenerate:this._regenerateRecoveryCodes.bind(this),unenroll:this._unenrollRecoveryCodes.bind(this)}},this.oauth={getAuthorizationDetails:this._getAuthorizationDetails.bind(this),approveAuthorization:this._approveAuthorization.bind(this),denyAuthorization:this._denyAuthorization.bind(this),listGrants:this._listOAuthGrants.bind(this),revokeGrant:this._revokeOAuthGrant.bind(this)},this.passkey={startRegistration:this._startPasskeyRegistration.bind(this),verifyRegistration:this._verifyPasskeyRegistration.bind(this),startAuthentication:this._startPasskeyAuthentication.bind(this),verifyAuthentication:this._verifyPasskeyAuthentication.bind(this),list:this._listPasskeys.bind(this),update:this._updatePasskey.bind(this),delete:this._deletePasskey.bind(this)},this.persistSession?(h.storage?this.storage=h.storage:zy()?this.storage=globalThis.localStorage:(this.memoryStorage={},this.storage=Zm(this.memoryStorage)),h.userStorage&&(this.userStorage=h.userStorage)):(this.memoryStorage={},this.storage=Zm(this.memoryStorage)),lt()&&globalThis.BroadcastChannel&&this.persistSession&&this.storageKey){try{this.broadcastChannel=new globalThis.BroadcastChannel(this.storageKey)}catch(d){console.error("Failed to create a new BroadcastChannel, multi-tab state changes will not be available",d)}(c=this.broadcastChannel)===null||c===void 0||c.addEventListener("message",async d=>{this._debug("received broadcast notification from other tab or client",d),(d.data.event==="TOKEN_REFRESHED"||d.data.event==="SIGNED_IN")&&(this.lastRefreshFailure=null);try{await this._notifyAllSubscribers(d.data.event,d.data.session,!1)}catch(g){this._debug("#broadcastChannel","error",g)}})}h.skipAutoInitialize||this.initialize().catch(d=>{this._debug("#initialize()","error",d)})}isThrowOnErrorEnabled(){return this.throwOnError}_returnResult(a){if(this.throwOnError&&a&&a.error)throw a.error;return a}_logPrefix(){return`GoTrueClient@${this.storageKey}:${this.instanceID} (${jy}) ${new Date().toISOString()}`}_debug(...a){return this.logDebugMessages&&this.logger(this._logPrefix(),...a),this}async initialize(){var a;if(this.initializePromise)return await this.initializePromise;this._pendingInitNotifications=[],this.initializePromise=(async()=>this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._initialize()):await this._initialize())();const s=await this.initializePromise,l=(a=this._pendingInitNotifications)!==null&&a!==void 0?a:[];this._pendingInitNotifications=null;for(const c of l)await this._notifyAllSubscribers(c.event,c.session,c.broadcast);return s}async _initialize(){var a;try{let s={},l="none";if(lt()&&(s=$m(window.location.href),this._isImplicitGrantCallback(s)?l="implicit":await this._isPKCECallback(s)&&(l="pkce")),lt()&&this.detectSessionInUrl&&l!=="none"){const{data:c,error:h}=await this._getSessionFromURL(s,l);if(h){if(this._debug("#_initialize()","error detecting session from URL",h),NS(h)){const v=(a=h.details)===null||a===void 0?void 0:a.code;if(v==="identity_already_exists"||v==="identity_not_found"||v==="single_identity_not_deletable")return{error:h}}return{error:h}}const{session:d,redirectType:g}=c;return this._debug("#_initialize()","detected session in URL",d,"redirect type",g),await this._saveSession(d),setTimeout(async()=>{g==="recovery"?await this._notifyAllSubscribers("PASSWORD_RECOVERY",d):await this._notifyAllSubscribers("SIGNED_IN",d)},0),{error:null}}return await this._recoverAndRefresh(),{error:null}}catch(s){return q(s)?this._returnResult({error:s}):this._returnResult({error:new an("Unexpected error during initialization",s)})}finally{await this._handleVisibilityChange(),this._debug("#_initialize()","end")}}async signInAnonymously(a){var s,l,c;try{const h=await V(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{data:(l=(s=a==null?void 0:a.options)===null||s===void 0?void 0:s.data)!==null&&l!==void 0?l:{},gotrue_meta_security:{captcha_token:(c=a==null?void 0:a.options)===null||c===void 0?void 0:c.captchaToken}},xform:Yt}),{data:d,error:g}=h;if(g||!d)return this._returnResult({data:{user:null,session:null},error:g});const v=d.session,m=d.user;return d.session&&(await this._saveSession(d.session),await this._notifyAllSubscribers("SIGNED_IN",v)),this._returnResult({data:{user:m,session:v},error:null})}catch(h){if(q(h))return this._returnResult({data:{user:null,session:null},error:h});throw h}}async signUp(a){var s,l,c;let h=null;try{let d;if("email"in a){const{email:b,password:w,options:T}=a;let j=null,U=null;this.flowType==="pkce"&&([j,U,h]=await this._getCodeChallengeAndMethod()),d=await V(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(T==null?void 0:T.emailRedirectTo,h),body:{email:b,password:w,data:(s=T==null?void 0:T.data)!==null&&s!==void 0?s:{},gotrue_meta_security:{captcha_token:T==null?void 0:T.captchaToken},code_challenge:j,code_challenge_method:U},xform:Yt})}else if("phone"in a){const{phone:b,password:w,options:T}=a;d=await V(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{phone:b,password:w,data:(l=T==null?void 0:T.data)!==null&&l!==void 0?l:{},channel:(c=T==null?void 0:T.channel)!==null&&c!==void 0?c:"sms",gotrue_meta_security:{captcha_token:T==null?void 0:T.captchaToken}},xform:Yt})}else throw new to("You must provide either an email or phone number and a password");const{data:g,error:v}=d;if(v||!g)return await tn(this.storage,this.storageKey,h),this._returnResult({data:{user:null,session:null},error:v});const m=g.session,p=g.user;return g.session&&(await this._saveSession(g.session),await this._notifyAllSubscribers("SIGNED_IN",m)),this._returnResult({data:{user:p,session:m},error:null})}catch(d){if(await tn(this.storage,this.storageKey,h),q(d))return this._returnResult({data:{user:null,session:null},error:d});throw d}}async signInWithPassword(a){try{let s;if("email"in a){const{email:h,password:d,options:g}=a;s=await V(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{email:h,password:d,gotrue_meta_security:{captcha_token:g==null?void 0:g.captchaToken}},xform:Jm})}else if("phone"in a){const{phone:h,password:d,options:g}=a;s=await V(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{phone:h,password:d,gotrue_meta_security:{captcha_token:g==null?void 0:g.captchaToken}},xform:Jm})}else throw new to("You must provide either an email or phone number and a password");const{data:l,error:c}=s;if(c)return this._returnResult({data:{user:null,session:null},error:c});if(!l||!l.session||!l.user){const h=new Yi;return this._returnResult({data:{user:null,session:null},error:h})}return l.session&&(await this._saveSession(l.session),await this._notifyAllSubscribers("SIGNED_IN",l.session)),this._returnResult({data:Object.assign({user:l.user,session:l.session},l.weak_password?{weakPassword:l.weak_password}:null),error:c})}catch(s){if(q(s))return this._returnResult({data:{user:null,session:null},error:s});throw s}}async signInWithOAuth(a){var s,l,c,h;return await this._handleProviderSignIn(a.provider,{redirectTo:(s=a.options)===null||s===void 0?void 0:s.redirectTo,scopes:(l=a.options)===null||l===void 0?void 0:l.scopes,queryParams:(c=a.options)===null||c===void 0?void 0:c.queryParams,skipBrowserRedirect:(h=a.options)===null||h===void 0?void 0:h.skipBrowserRedirect})}async exchangeCodeForSession(a,s){return await this.initializePromise,this.lock!=null?this._acquireLock(this.lockAcquireTimeout,async()=>this._exchangeCodeForSession(a,s)):this._exchangeCodeForSession(a,s)}async signInWithWeb3(a){const{chain:s}=a;switch(s){case"ethereum":return await this.signInWithEthereum(a);case"solana":return await this.signInWithSolana(a);default:throw new Error(`@supabase/auth-js: Unsupported chain "${s}"`)}}async signInWithEthereum(a){var s,l,c,h,d,g,v,m,p,b,w;let T,j;if("message"in a)T=a.message,j=a.signature;else{const{chain:U,wallet:D,statement:L,options:I}=a;let H;if(lt())if(typeof D=="object")H=D;else{const Me=window;if("ethereum"in Me&&typeof Me.ethereum=="object"&&"request"in Me.ethereum&&typeof Me.ethereum.request=="function")H=Me.ethereum;else throw new Error("@supabase/auth-js: No compatible Ethereum wallet interface on the window object (window.ethereum) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'ethereum', wallet: resolvedUserWallet }) instead.")}else{if(typeof D!="object"||!(I!=null&&I.url))throw new Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");H=D}const ne=new URL((s=I==null?void 0:I.url)!==null&&s!==void 0?s:window.location.href),Te=await H.request({method:"eth_requestAccounts"}).then(Me=>Me).catch(()=>{throw new Error("@supabase/auth-js: Wallet method eth_requestAccounts is missing or invalid")});if(!Te||Te.length===0)throw new Error("@supabase/auth-js: No accounts available. Please ensure the wallet is connected.");const F=Hy(Te[0]);let $=(l=I==null?void 0:I.signInWithEthereum)===null||l===void 0?void 0:l.chainId;if(!$){const Me=await H.request({method:"eth_chainId"});$=dT(Me)}const se={domain:ne.host,address:F,statement:L,uri:ne.href,version:"1",chainId:$,nonce:(c=I==null?void 0:I.signInWithEthereum)===null||c===void 0?void 0:c.nonce,issuedAt:(d=(h=I==null?void 0:I.signInWithEthereum)===null||h===void 0?void 0:h.issuedAt)!==null&&d!==void 0?d:new Date,expirationTime:(g=I==null?void 0:I.signInWithEthereum)===null||g===void 0?void 0:g.expirationTime,notBefore:(v=I==null?void 0:I.signInWithEthereum)===null||v===void 0?void 0:v.notBefore,requestId:(m=I==null?void 0:I.signInWithEthereum)===null||m===void 0?void 0:m.requestId,resources:(p=I==null?void 0:I.signInWithEthereum)===null||p===void 0?void 0:p.resources};T=gT(se),j=await H.request({method:"personal_sign",params:[fT(T),F]})}try{const{data:U,error:D}=await V(this.fetch,"POST",`${this.url}/token?grant_type=web3`,{headers:this.headers,body:Object.assign({chain:"ethereum",message:T,signature:j},!((b=a.options)===null||b===void 0)&&b.captchaToken?{gotrue_meta_security:{captcha_token:(w=a.options)===null||w===void 0?void 0:w.captchaToken}}:null),xform:Yt});if(D)throw D;if(!U||!U.session||!U.user){const L=new Yi;return this._returnResult({data:{user:null,session:null},error:L})}return U.session&&(await this._saveSession(U.session),await this._notifyAllSubscribers("SIGNED_IN",U.session)),this._returnResult({data:Object.assign({},U),error:D})}catch(U){if(q(U))return this._returnResult({data:{user:null,session:null},error:U});throw U}}async signInWithSolana(a){var s,l,c,h,d,g,v,m,p,b,w,T;let j,U;if("message"in a)j=a.message,U=a.signature;else{const{chain:D,wallet:L,statement:I,options:H}=a;let ne;if(lt())if(typeof L=="object")ne=L;else{const F=window;if("solana"in F&&typeof F.solana=="object"&&("signIn"in F.solana&&typeof F.solana.signIn=="function"||"signMessage"in F.solana&&typeof F.solana.signMessage=="function"))ne=F.solana;else throw new Error("@supabase/auth-js: No compatible Solana wallet interface on the window object (window.solana) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'solana', wallet: resolvedUserWallet }) instead.")}else{if(typeof L!="object"||!(H!=null&&H.url))throw new Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");ne=L}const Te=new URL((s=H==null?void 0:H.url)!==null&&s!==void 0?s:window.location.href);if("signIn"in ne&&ne.signIn){const F=await ne.signIn(Object.assign(Object.assign(Object.assign({issuedAt:new Date().toISOString()},H==null?void 0:H.signInWithSolana),{version:"1",domain:Te.host,uri:Te.href}),I?{statement:I}:null));let $;if(Array.isArray(F)&&F[0]&&typeof F[0]=="object")$=F[0];else if(F&&typeof F=="object"&&"signedMessage"in F&&"signature"in F)$=F;else throw new Error("@supabase/auth-js: Wallet method signIn() returned unrecognized value");if("signedMessage"in $&&"signature"in $&&(typeof $.signedMessage=="string"||$.signedMessage instanceof Uint8Array)&&$.signature instanceof Uint8Array)j=typeof $.signedMessage=="string"?$.signedMessage:new TextDecoder().decode($.signedMessage),U=$.signature;else throw new Error("@supabase/auth-js: Wallet method signIn() API returned object without signedMessage and signature fields")}else{if(!("signMessage"in ne)||typeof ne.signMessage!="function"||!("publicKey"in ne)||typeof ne!="object"||!ne.publicKey||!("toBase58"in ne.publicKey)||typeof ne.publicKey.toBase58!="function")throw new Error("@supabase/auth-js: Wallet does not have a compatible signMessage() and publicKey.toBase58() API");j=[`${Te.host} wants you to sign in with your Solana account:`,ne.publicKey.toBase58(),...I?["",I,""]:[""],"Version: 1",`URI: ${Te.href}`,`Issued At: ${(c=(l=H==null?void 0:H.signInWithSolana)===null||l===void 0?void 0:l.issuedAt)!==null&&c!==void 0?c:new Date().toISOString()}`,...!((h=H==null?void 0:H.signInWithSolana)===null||h===void 0)&&h.notBefore?[`Not Before: ${H.signInWithSolana.notBefore}`]:[],...!((d=H==null?void 0:H.signInWithSolana)===null||d===void 0)&&d.expirationTime?[`Expiration Time: ${H.signInWithSolana.expirationTime}`]:[],...!((g=H==null?void 0:H.signInWithSolana)===null||g===void 0)&&g.chainId?[`Chain ID: ${H.signInWithSolana.chainId}`]:[],...!((v=H==null?void 0:H.signInWithSolana)===null||v===void 0)&&v.nonce?[`Nonce: ${H.signInWithSolana.nonce}`]:[],...!((m=H==null?void 0:H.signInWithSolana)===null||m===void 0)&&m.requestId?[`Request ID: ${H.signInWithSolana.requestId}`]:[],...!((b=(p=H==null?void 0:H.signInWithSolana)===null||p===void 0?void 0:p.resources)===null||b===void 0)&&b.length?["Resources:",...H.signInWithSolana.resources.map($=>`- ${$}`)]:[]].join(`
`);const F=await ne.signMessage(new TextEncoder().encode(j),"utf8");if(!F||!(F instanceof Uint8Array))throw new Error("@supabase/auth-js: Wallet signMessage() API returned an recognized value");U=F}}try{const{data:D,error:L}=await V(this.fetch,"POST",`${this.url}/token?grant_type=web3`,{headers:this.headers,body:Object.assign({chain:"solana",message:j,signature:Za(U)},!((w=a.options)===null||w===void 0)&&w.captchaToken?{gotrue_meta_security:{captcha_token:(T=a.options)===null||T===void 0?void 0:T.captchaToken}}:null),xform:Yt});if(L)throw L;if(!D||!D.session||!D.user){const I=new Yi;return this._returnResult({data:{user:null,session:null},error:I})}return D.session&&(await this._saveSession(D.session),await this._notifyAllSubscribers("SIGNED_IN",D.session)),this._returnResult({data:Object.assign({},D),error:L})}catch(D){if(q(D))return this._returnResult({data:{user:null,session:null},error:D});throw D}}async _exchangeCodeForSession(a,s){const l=(s==null?void 0:s.flowId)!=null,c=l?lo(s==null?void 0:s.flowId):lt()?lo($m(window.location.href)[Qa]):null;l&&!c&&this._debug("#_exchangeCodeForSession()","provided flowId is not a valid flow id",s==null?void 0:s.flowId);const{verifier:h,flowId:d}=l&&!c?{verifier:null,flowId:null}:await XS(this.storage,this.storageKey,c),[g,v]=(h??"").split("/");try{if(!g&&this.flowType==="pkce")throw new jS;const{data:m,error:p}=await V(this.fetch,"POST",`${this.url}/token?grant_type=pkce`,{headers:this.headers,body:{auth_code:a,code_verifier:g},xform:Yt});if(await tn(this.storage,this.storageKey,d),p)throw p;if(!m||!m.session||!m.user){const b=new Yi;return this._returnResult({data:{user:null,session:null,redirectType:null},error:b})}return m.session&&(await this._saveSession(m.session),await this._notifyAllSubscribers(v==="recovery"?"PASSWORD_RECOVERY":"SIGNED_IN",m.session)),this._returnResult({data:Object.assign(Object.assign({},m),{redirectType:v??null}),error:p})}catch(m){if(await tn(this.storage,this.storageKey,d),q(m))return this._returnResult({data:{user:null,session:null,redirectType:null},error:m});throw m}}async signInWithIdToken(a){try{const{options:s,provider:l,token:c,access_token:h,nonce:d}=a,g=await V(this.fetch,"POST",`${this.url}/token?grant_type=id_token`,{headers:this.headers,body:{provider:l,id_token:c,access_token:h,nonce:d,gotrue_meta_security:{captcha_token:s==null?void 0:s.captchaToken}},xform:Yt}),{data:v,error:m}=g;if(m)return this._returnResult({data:{user:null,session:null},error:m});if(!v||!v.session||!v.user){const p=new Yi;return this._returnResult({data:{user:null,session:null},error:p})}return v.session&&(await this._saveSession(v.session),await this._notifyAllSubscribers("SIGNED_IN",v.session)),this._returnResult({data:v,error:m})}catch(s){if(q(s))return this._returnResult({data:{user:null,session:null},error:s});throw s}}async signInWithOtp(a){var s,l,c,h,d;let g=null;try{if("email"in a){const{email:v,options:m}=a;let p=null,b=null;this.flowType==="pkce"&&([p,b,g]=await this._getCodeChallengeAndMethod());const{error:w}=await V(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{email:v,data:(s=m==null?void 0:m.data)!==null&&s!==void 0?s:{},create_user:(l=m==null?void 0:m.shouldCreateUser)!==null&&l!==void 0?l:!0,gotrue_meta_security:{captcha_token:m==null?void 0:m.captchaToken},code_challenge:p,code_challenge_method:b},redirectTo:this._maybeAppendFlowIdToRedirect(m==null?void 0:m.emailRedirectTo,g)});return this._returnResult({data:{user:null,session:null},error:w})}if("phone"in a){const{phone:v,options:m}=a,{data:p,error:b}=await V(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{phone:v,data:(c=m==null?void 0:m.data)!==null&&c!==void 0?c:{},create_user:(h=m==null?void 0:m.shouldCreateUser)!==null&&h!==void 0?h:!0,gotrue_meta_security:{captcha_token:m==null?void 0:m.captchaToken},channel:(d=m==null?void 0:m.channel)!==null&&d!==void 0?d:"sms"}});return this._returnResult({data:{user:null,session:null,messageId:p==null?void 0:p.message_id},error:b})}throw new to("You must provide either an email or phone number.")}catch(v){if(await tn(this.storage,this.storageKey,g),q(v))return this._returnResult({data:{user:null,session:null},error:v});throw v}}async verifyOtp(a){var s,l;try{let c,h;"options"in a&&(c=(s=a.options)===null||s===void 0?void 0:s.redirectTo,h=(l=a.options)===null||l===void 0?void 0:l.captchaToken);const{data:d,error:g}=await V(this.fetch,"POST",`${this.url}/verify`,{headers:this.headers,body:Object.assign(Object.assign({},a),{gotrue_meta_security:{captcha_token:h}}),redirectTo:c,xform:Yt});if(g)throw g;if(!d)throw new Error("An error occurred on token verification.");const v=d.session,m=d.user;return v!=null&&v.access_token&&(await this._saveSession(v),await this._notifyAllSubscribers(a.type=="recovery"?"PASSWORD_RECOVERY":"SIGNED_IN",v)),this._returnResult({data:{user:m,session:v},error:null})}catch(c){if(q(c))return this._returnResult({data:{user:null,session:null},error:c});throw c}}async signInWithSSO(a){var s,l,c,h;let d=null;try{let g=null,v=null;this.flowType==="pkce"&&([g,v,d]=await this._getCodeChallengeAndMethod());const m=await V(this.fetch,"POST",`${this.url}/sso`,{body:Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({},"providerId"in a?{provider_id:a.providerId}:null),"domain"in a?{domain:a.domain}:null),{redirect_to:this._maybeAppendFlowIdToRedirect((s=a.options)===null||s===void 0?void 0:s.redirectTo,d)}),!((l=a==null?void 0:a.options)===null||l===void 0)&&l.captchaToken?{gotrue_meta_security:{captcha_token:a.options.captchaToken}}:null),{skip_http_redirect:!0,code_challenge:g,code_challenge_method:v}),headers:this.headers,xform:sT});return!((c=m.data)===null||c===void 0)&&c.url&&lt()&&!(!((h=a.options)===null||h===void 0)&&h.skipBrowserRedirect)&&window.location.assign(m.data.url),this._returnResult(m)}catch(g){if(await tn(this.storage,this.storageKey,d),q(g))return this._returnResult({data:null,error:g});throw g}}async reauthenticate(){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._reauthenticate()):await this._reauthenticate()}async _reauthenticate(){try{return await this._useSession(async a=>{const{data:{session:s},error:l}=a;if(l)throw l;if(!s)throw new Fe;const{error:c}=await V(this.fetch,"GET",`${this.url}/reauthenticate`,{headers:this.headers,jwt:s.access_token});return this._returnResult({data:{user:null,session:null},error:c})})}catch(a){if(q(a))return this._returnResult({data:{user:null,session:null},error:a});throw a}}async resend(a){let s=null;try{const l=`${this.url}/resend`;if("email"in a){const{email:c,type:h,options:d}=a;let g=null,v=null;this.flowType==="pkce"&&([g,v,s]=await this._getCodeChallengeAndMethod());const{error:m}=await V(this.fetch,"POST",l,{headers:this.headers,body:{email:c,type:h,gotrue_meta_security:{captcha_token:d==null?void 0:d.captchaToken},code_challenge:g,code_challenge_method:v},redirectTo:this._maybeAppendFlowIdToRedirect(d==null?void 0:d.emailRedirectTo,s)});return m&&await tn(this.storage,this.storageKey,s),this._returnResult({data:{user:null,session:null},error:m})}else if("phone"in a){const{phone:c,type:h,options:d}=a,{data:g,error:v}=await V(this.fetch,"POST",l,{headers:this.headers,body:{phone:c,type:h,gotrue_meta_security:{captcha_token:d==null?void 0:d.captchaToken}}});return this._returnResult({data:{user:null,session:null,messageId:g==null?void 0:g.message_id},error:v})}throw new to("You must provide either an email or phone number and a type")}catch(l){if(await tn(this.storage,this.storageKey,s),q(l))return this._returnResult({data:{user:null,session:null},error:l});throw l}}async getSession(){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>this._useSession(async a=>a)):await this._useSession(async a=>a)}async _acquireLock(a,s){this._debug("#_acquireLock","begin",a);try{if(this.lockAcquired){const l=this.pendingInLock.length?this.pendingInLock[this.pendingInLock.length-1]:Promise.resolve(),c=(async()=>(await l,await s()))();return this.pendingInLock.push((async()=>{try{await c}catch{}})()),c}return await this.lock(`lock:${this.storageKey}`,a,async()=>{this._debug("#_acquireLock","lock acquired for storage key",this.storageKey);try{this.lockAcquired=!0;const l=s();for(this.pendingInLock.push((async()=>{try{await l}catch{}})()),await l;this.pendingInLock.length;){const c=[...this.pendingInLock];await Promise.all(c),this.pendingInLock.splice(0,c.length)}return await l}finally{this._debug("#_acquireLock","lock released for storage key",this.storageKey),this.lockAcquired=!1}})}finally{this._debug("#_acquireLock","end")}}async _useSession(a){this._debug("#_useSession","begin");try{const s=await this.__loadSession();return await a(s)}finally{this._debug("#_useSession","end")}}async __loadSession(){this._debug("#__loadSession()","begin"),this.lock!=null&&!this.lockAcquired&&this._debug("#__loadSession()","used outside of an acquired lock!",new Error().stack);try{let a=null;const s=await ct(this.storage,this.storageKey);if(this._debug("#getSession()","session from storage",s),s!==null&&(this._isValidSession(s)?a=s:(this._debug("#getSession()","session from storage is not valid"),await this._removeSession())),!a)return{data:{session:null},error:null};const l=a.expires_at?a.expires_at*1e3-Date.now()<uh:!1;if(this._debug("#__loadSession()",`session has${l?"":" not"} expired`,"expires_at",a.expires_at),!l)return{data:{session:await this._hydrateSessionUser(a)},error:null};const{data:c,error:h}=await this._callRefreshToken(a.refresh_token);if(h){const d=await ct(this.storage,this.storageKey);return d&&this._isValidSession(d)&&d.expires_at&&d.expires_at*1e3>Date.now()?this._returnResult({data:{session:await this._hydrateSessionUser(d)},error:null}):this._returnResult({data:{session:null},error:h})}return this._returnResult({data:{session:c},error:null})}finally{this._debug("#__loadSession()","end")}}async _hydrateSessionUser(a){if(this.userStorage){const s=await ct(this.userStorage,this.storageKey+"-user");a.user=s!=null&&s.user?s.user:ch()}if(this.storage.isServer&&a.user&&!a.user.__isUserNotAvailableProxy){const s={value:this.suppressGetSessionWarning};a.user=aT(a.user,s),s.value&&(this.suppressGetSessionWarning=!0)}return a}async getUser(a){if(a)return await this._getUser(a);await this.initializePromise;let s;return this.lock!=null?s=await this._acquireLock(this.lockAcquireTimeout,async()=>await this._getUser()):s=await this._getUser(),s.data.user&&(this.suppressGetSessionWarning=!0),s}async _getUser(a){try{return a?await V(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:a,xform:Fa}):await this._useSession(async s=>{var l,c,h;const{data:d,error:g}=s;if(g)throw g;return!(!((l=d.session)===null||l===void 0)&&l.access_token)&&!this.hasCustomAuthorizationHeader?{data:{user:null},error:new Fe}:await V(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:(h=(c=d.session)===null||c===void 0?void 0:c.access_token)!==null&&h!==void 0?h:void 0,xform:Fa})})}catch(s){if(q(s))return eo(s)&&await this._removeSession(),this._returnResult({data:{user:null},error:s});throw s}}async updateUser(a,s={}){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._updateUser(a,s)):await this._updateUser(a,s)}async _updateUser(a,s={}){let l=null;try{return await this._useSession(async c=>{const{data:h,error:d}=c;if(d)throw d;if(!h.session)throw new Fe;const g=h.session;let v=null,m=null;this.flowType==="pkce"&&a.email!=null&&([v,m,l]=await this._getCodeChallengeAndMethod());const{data:p,error:b}=await V(this.fetch,"PUT",`${this.url}/user`,{headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(s==null?void 0:s.emailRedirectTo,l),body:Object.assign(Object.assign({},a),{code_challenge:v,code_challenge_method:m}),jwt:g.access_token,xform:Fa});if(b)throw b;return g.user=p.user,await this._saveSession(g),await this._notifyAllSubscribers("USER_UPDATED",g),this._returnResult({data:{user:g.user},error:null})})}catch(c){if(await tn(this.storage,this.storageKey,l),q(c))return this._returnResult({data:{user:null},error:c});throw c}}async setSession(a){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._setSession(a)):await this._setSession(a)}async _setSession(a){try{if(!a.access_token||!a.refresh_token)throw new Fe;const s=Date.now()/1e3;let l=s,c=!0,h=null;const{payload:d}=ao(a.access_token);if(d.exp&&(l=d.exp,c=l<=s),c){const{data:g,error:v}=await this._callRefreshToken(a.refresh_token);if(v)return this._returnResult({data:{user:null,session:null},error:v});if(!g)return{data:{user:null,session:null},error:null};h=g}else{const{data:g,error:v}=await this._getUser(a.access_token);if(v)return this._returnResult({data:{user:null,session:null},error:v});h={access_token:a.access_token,refresh_token:a.refresh_token,user:g.user,token_type:"bearer",expires_in:l-s,expires_at:l},await this._saveSession(h),await this._notifyAllSubscribers("SIGNED_IN",h)}return this._returnResult({data:{user:h.user,session:h},error:null})}catch(s){if(q(s))return this._returnResult({data:{session:null,user:null},error:s});throw s}}async refreshSession(a){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._refreshSession(a)):await this._refreshSession(a)}async _refreshSession(a){try{return await this._useSession(async s=>{var l;if(!a){const{data:d,error:g}=s;if(g)throw g;a=(l=d.session)!==null&&l!==void 0?l:void 0}if(!(a!=null&&a.refresh_token))throw new Fe;const{data:c,error:h}=await this._callRefreshToken(a.refresh_token);return h?this._returnResult({data:{user:null,session:null},error:h}):c?this._returnResult({data:{user:c.user,session:c},error:null}):this._returnResult({data:{user:null,session:null},error:null})})}catch(s){if(q(s))return this._returnResult({data:{user:null,session:null},error:s});throw s}}async _getSessionFromURL(a,s){var l;try{if(!lt())throw new no("No browser detected.");if(a.error||a.error_description||a.error_code)throw new no(a.error_description||"Error in URL with unspecified error_description",{error:a.error||"unspecified_error",code:a.error_code||"unspecified_code"});switch(s){case"implicit":if(this.flowType==="pkce")throw new Lm("Not a valid PKCE flow url.");break;case"pkce":if(this.flowType==="implicit")throw new no("Not a valid implicit grant flow url.");break;default:}if(s==="pkce"){if(this._debug("#_initialize()","begin","is PKCE flow",!0),!a.code)throw new Lm("No code detected.");const{data:H,error:ne}=await this._exchangeCodeForSession(a.code,{flowId:a[Qa]});if(ne)throw ne;const Te=new URL(window.location.href);return Te.searchParams.delete("code"),Te.searchParams.delete(Qa),window.history.replaceState(window.history.state,"",Te.toString()),{data:{session:H.session,redirectType:(l=H.redirectType)!==null&&l!==void 0?l:null},error:null}}const{provider_token:c,provider_refresh_token:h,access_token:d,refresh_token:g,expires_in:v,expires_at:m,token_type:p}=a;if(!d||!v||!g||!p)throw new no("No session defined in URL");const b=Math.round(Date.now()/1e3),w=parseInt(v);let T=b+w;m&&(T=parseInt(m));const j=T-b;j*1e3<=Gn&&console.warn(`@supabase/gotrue-js: Session as retrieved from URL expires in ${j}s, should have been closer to ${w}s`);const U=T-w;b-U>=120?console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale",U,T,b):b-U<0&&console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew",U,T,b);const{data:D,error:L}=await this._getUser(d);if(L)throw L;const I={provider_token:c,provider_refresh_token:h,access_token:d,expires_in:w,expires_at:T,refresh_token:g,token_type:p,user:D.user};return window.location.hash="",this._debug("#_getSessionFromURL()","clearing window.location.hash"),this._returnResult({data:{session:I,redirectType:a.type},error:null})}catch(c){if(q(c))return this._returnResult({data:{session:null,redirectType:null},error:c});throw c}}_isImplicitGrantCallback(a){return typeof this.detectSessionInUrl=="function"?this.detectSessionInUrl(new URL(window.location.href),a):!!(a.access_token||a.error||a.error_description||a.error_code)}async _isPKCECallback(a){if(!a.code)return!1;const s=lo(a[Qa]);return s&&await ct(this.storage,ir(this.storageKey,s))?!0:!!await ct(this.storage,`${this.storageKey}-code-verifier`)}async signOut(a={scope:"global"}){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._signOut(a)):await this._signOut(a)}async _signOut({scope:a="global"}={}){return await this._useSession(async s=>{var l;const c=async()=>{await this._removeSession()},{data:h,error:d}=s;if(d&&!eo(d))return a==="local"&&as(d)&&await c(),this._returnResult({error:d});const g=(l=h.session)===null||l===void 0?void 0:l.access_token;let v=null;const m=p=>{if(v)throw v.thrown;return p};if(a==="local")try{await c()}catch(p){v={thrown:p}}if(g){const{error:p}=await this.admin.signOut(g,a);if(p&&!(Bm(p)&&(p.status===404||p.status===401||p.status===403)||eo(p)))return m(this._returnResult({error:p}))}return a==="global"&&await c(),m(this._returnResult({error:null}))})}onAuthStateChange(a){const s=LS(),l={id:s,callback:a,unsubscribe:()=>{this._debug("#unsubscribe()","state change callback with id removed",s),this.stateChangeEmitters.delete(s)}};return this._debug("#onAuthStateChange()","registered callback with id",s),this.stateChangeEmitters.set(s,l),(async()=>(await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>{this._emitInitialSession(s)}):await this._emitInitialSession(s)))(),{data:{subscription:l}}}async _emitInitialSession(a){return await this._useSession(async s=>{var l,c;try{const{data:{session:h},error:d}=s;if(d)throw d;await((l=this.stateChangeEmitters.get(a))===null||l===void 0?void 0:l.callback("INITIAL_SESSION",h)),this._debug("INITIAL_SESSION","callback id",a,"session",h)}catch(h){if(await((c=this.stateChangeEmitters.get(a))===null||c===void 0?void 0:c.callback("INITIAL_SESSION",null)),this._debug("INITIAL_SESSION","callback id",a,"error",h),qm(h))return;eo(h)||as(h)||Bm(h)&&(h.code==="refresh_token_not_found"||h.code==="refresh_token_already_used"||h.code==="session_expired")?console.warn(h):console.error(h)}})}async resetPasswordForEmail(a,s={}){let l=null,c=null,h=null;this.flowType==="pkce"&&([l,c,h]=await this._getCodeChallengeAndMethod(!0));try{return await V(this.fetch,"POST",`${this.url}/recover`,{body:{email:a,code_challenge:l,code_challenge_method:c,gotrue_meta_security:{captcha_token:s.captchaToken}},headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(s.redirectTo,h)})}catch(d){if(await tn(this.storage,this.storageKey,h),q(d))return this._returnResult({data:null,error:d});throw d}}async getUserIdentities(){var a;try{const{data:s,error:l}=await this.getUser();if(l)throw l;return this._returnResult({data:{identities:(a=s.user.identities)!==null&&a!==void 0?a:[]},error:null})}catch(s){if(q(s))return this._returnResult({data:null,error:s});throw s}}async linkIdentity(a){return"token"in a?this.linkIdentityIdToken(a):this.linkIdentityOAuth(a)}async linkIdentityOAuth(a){var s;let l=null;try{const{data:c,error:h}=await this._useSession(async d=>{var g,v,m,p,b;const{data:w,error:T}=d;if(T)throw T;const{url:j,flowId:U}=await this._getUrlForProvider(`${this.url}/user/identities/authorize`,a.provider,{redirectTo:(g=a.options)===null||g===void 0?void 0:g.redirectTo,scopes:(v=a.options)===null||v===void 0?void 0:v.scopes,queryParams:(m=a.options)===null||m===void 0?void 0:m.queryParams,skipBrowserRedirect:!0});return l=U,await V(this.fetch,"GET",j,{headers:this.headers,jwt:(b=(p=w.session)===null||p===void 0?void 0:p.access_token)!==null&&b!==void 0?b:void 0})});if(h)throw h;return lt()&&!(!((s=a.options)===null||s===void 0)&&s.skipBrowserRedirect)&&window.location.assign(c==null?void 0:c.url),this._returnResult({data:{provider:a.provider,url:c==null?void 0:c.url,flowId:l},error:null})}catch(c){if(q(c))return this._returnResult({data:{provider:a.provider,url:null,flowId:l},error:c});throw c}}async linkIdentityIdToken(a){return await this._useSession(async s=>{var l;try{const{error:c,data:{session:h}}=s;if(c)throw c;const{options:d,provider:g,token:v,access_token:m,nonce:p}=a,b=await V(this.fetch,"POST",`${this.url}/token?grant_type=id_token`,{headers:this.headers,jwt:(l=h==null?void 0:h.access_token)!==null&&l!==void 0?l:void 0,body:{provider:g,id_token:v,access_token:m,nonce:p,link_identity:!0,gotrue_meta_security:{captcha_token:d==null?void 0:d.captchaToken}},xform:Yt}),{data:w,error:T}=b;return T?this._returnResult({data:{user:null,session:null},error:T}):!w||!w.session||!w.user?this._returnResult({data:{user:null,session:null},error:new Yi}):(w.session&&(await this._saveSession(w.session),await this._notifyAllSubscribers("USER_UPDATED",w.session)),this._returnResult({data:w,error:T}))}catch(c){if(await tn(this.storage,this.storageKey,null),q(c))return this._returnResult({data:{user:null,session:null},error:c});throw c}})}async unlinkIdentity(a){try{return await this._useSession(async s=>{var l,c;const{data:h,error:d}=s;if(d)throw d;return await V(this.fetch,"DELETE",`${this.url}/user/identities/${a.identity_id}`,{headers:this.headers,jwt:(c=(l=h.session)===null||l===void 0?void 0:l.access_token)!==null&&c!==void 0?c:void 0})})}catch(s){if(q(s))return this._returnResult({data:null,error:s});throw s}}async _refreshAccessToken(a){const s="#_refreshAccessToken()";this._debug(s,"begin");try{const l=Date.now();return await IS(async c=>(c>0&&await qS(200*Math.pow(2,c-1)),this._debug(s,"refreshing attempt",c),await V(this.fetch,"POST",`${this.url}/token?grant_type=refresh_token`,{body:{refresh_token:a},headers:this.headers,xform:Yt})),(c,h)=>{const d=200*Math.pow(2,c);return h&&as(h)&&Date.now()+d-l<Gn})}catch(l){if(this._debug(s,"error",l),q(l))return this._returnResult({data:{session:null,user:null},error:l});throw l}finally{this._debug(s,"end")}}_isValidSession(a){return typeof a=="object"&&a!==null&&"access_token"in a&&"refresh_token"in a&&"expires_at"in a}async _handleProviderSignIn(a,s){const{url:l,flowId:c}=await this._getUrlForProvider(`${this.url}/authorize`,a,{redirectTo:s.redirectTo,scopes:s.scopes,queryParams:s.queryParams});return this._debug("#_handleProviderSignIn()","provider",a,"options",s,"url",l),lt()&&!s.skipBrowserRedirect&&window.location.assign(l),{data:{provider:a,url:l,flowId:c},error:null}}async _recoverAndRefresh(){var a,s;const l="#_recoverAndRefresh()";this._debug(l,"begin");try{const c=await ct(this.storage,this.storageKey);if(c&&this.userStorage){let d=await ct(this.userStorage,this.storageKey+"-user");!this.storage.isServer&&Object.is(this.storage,this.userStorage)&&!d&&(d={user:c.user},await Pn(this.userStorage,this.storageKey+"-user",d)),c.user=(a=d==null?void 0:d.user)!==null&&a!==void 0?a:ch()}else if(c&&!c.user&&!c.user){const d=await ct(this.storage,this.storageKey+"-user");d&&(d!=null&&d.user)?(c.user=d.user,await Tt(this.storage,this.storageKey+"-user"),await Pn(this.storage,this.storageKey,c)):c.user=ch()}if(this._debug(l,"session from storage",c),!this._isValidSession(c)){this._debug(l,"session is not valid"),c!==null&&await this._removeSession();return}const h=((s=c.expires_at)!==null&&s!==void 0?s:1/0)*1e3-Date.now()<uh;if(this._debug(l,`session has${h?"":" not"} expired with margin of ${uh}s`),h){if(this.autoRefreshToken&&c.refresh_token){const{error:d}=await this._callRefreshToken(c.refresh_token);d&&(qm(d)?this._debug(l,"refresh discarded by commit guard",d):this._debug(l,"refresh failed",d))}}else if(c.user&&c.user.__isUserNotAvailableProxy===!0)try{const{data:d,error:g}=await this._getUser(c.access_token);!g&&(d!=null&&d.user)?(c.user=d.user,await this._saveSession(c),await this._notifyAllSubscribers("SIGNED_IN",c)):this._debug(l,"could not get user data, skipping SIGNED_IN notification")}catch(d){console.error("Error getting user data:",d),this._debug(l,"error getting user data, skipping SIGNED_IN notification",d)}else await this._notifyAllSubscribers("SIGNED_IN",c)}catch(c){this._debug(l,"error",c),as(c)?console.warn(c):console.error(c);return}finally{this._debug(l,"end")}}async _callRefreshToken(a){var s,l;if(!a)throw new Fe;if(this.refreshingDeferred)return this.refreshingDeferred.promise;if(this.lastRefreshFailure&&this.lastRefreshFailure.refreshToken===a&&Date.now()<this.lastRefreshFailure.expiresAt)return this._debug("#_callRefreshToken()","returning cached failure (cooldown active)"),this.lastRefreshFailure.result;const c="#_callRefreshToken()";this._debug(c,"begin");try{this.refreshingDeferred=new _o,this.refreshingDeferred.promise.then(void 0,()=>{});const h=await ct(this.storage,this.storageKey),{data:d,error:g}=await this._refreshAccessToken(a);if(g)throw g;if(!d.session)throw new Fe;const v=await ct(this.storage,this.storageKey);if(h!==null&&(v===null||v.refresh_token!==h.refresh_token)){this._debug(c,"commit guard: storage changed since refresh started, discarding rotated tokens",{startedWith:"present",nowHolds:v?"replaced":"cleared"});const w={data:null,error:new Hm};return this.refreshingDeferred.resolve(w),w}const p=this._sessionRemovalEpoch;if(await this._saveSession(d.session),this._sessionRemovalEpoch!==p){this._debug(c,"commit guard (post-save): _removeSession ran during _saveSession, undoing write"),await Tt(this.storage,this.storageKey),this.userStorage&&await Tt(this.userStorage,this.storageKey+"-user");const w={data:null,error:new Hm};return this.refreshingDeferred.resolve(w),w}await this._notifyAllSubscribers("TOKEN_REFRESHED",d.session);const b={data:d.session,error:null};return this.lastRefreshFailure=null,this.refreshingDeferred.resolve(b),b}catch(h){if(this._debug(c,"error",h),q(h)){const d={data:null,error:h};if(!as(h)){const g=await ct(this.storage,this.storageKey);!!(g!=null&&g.expires_at&&g.expires_at*1e3>Date.now())?this._debug(c,"proactive refresh failed, access token still valid — preserving session"):await this._removeSession()}return this.lastRefreshFailure={refreshToken:a,result:d,expiresAt:Date.now()+TS},(s=this.refreshingDeferred)===null||s===void 0||s.resolve(d),d}throw(l=this.refreshingDeferred)===null||l===void 0||l.reject(h),h}finally{this.refreshingDeferred=null,this._debug(c,"end")}}async _notifyAllSubscribers(a,s,l=!0){if(this._pendingInitNotifications!==null&&l){this._pendingInitNotifications.push({event:a,session:s,broadcast:l});return}const c=`#_notifyAllSubscribers(${a})`;this._debug(c,"begin",s,`broadcast = ${l}`);try{this.broadcastChannel&&l&&this.broadcastChannel.postMessage({event:a,session:s});const h=[],d=Array.from(this.stateChangeEmitters.values()).map(async g=>{try{await g.callback(a,s)}catch(v){h.push(v)}});if(await Promise.all(d),h.length>0){for(let g=0;g<h.length;g+=1)console.error(h[g]);throw h[0]}}finally{this._debug(c,"end")}}async _saveSession(a){this._debug("#_saveSession()",a),this.suppressGetSessionWarning=!0;const s=Object.assign({},a),l=s.user&&s.user.__isUserNotAvailableProxy===!0;if(this.userStorage){!l&&s.user&&await Pn(this.userStorage,this.storageKey+"-user",{user:s.user});const c=Object.assign({},s);delete c.user;const h=Km(c);await Pn(this.storage,this.storageKey,h)}else{const c=Km(s);await Pn(this.storage,this.storageKey,c)}}async _removeSession(){this._sessionRemovalEpoch+=1,this._debug("#_removeSession()"),this.lastRefreshFailure=null,this.suppressGetSessionWarning=!1,await Tt(this.storage,this.storageKey),await JS(this.storage,this.storageKey),await Tt(this.storage,this.storageKey+"-user"),this.userStorage&&await Tt(this.userStorage,this.storageKey+"-user"),await this._notifyAllSubscribers("SIGNED_OUT",null)}_removeVisibilityChangedCallback(){this._debug("#_removeVisibilityChangedCallback()");const a=this.visibilityChangedCallback;this.visibilityChangedCallback=null;try{a&&lt()&&(window!=null&&window.removeEventListener)&&window.removeEventListener("visibilitychange",a)}catch(s){console.error("removing visibilitychange callback failed",s)}}async _startAutoRefresh(){await this._stopAutoRefresh(),this._debug("#_startAutoRefresh()");const a=setInterval(()=>this._autoRefreshTokenTick(),Gn);this.autoRefreshTicker=a,a&&typeof a=="object"&&typeof a.unref=="function"?a.unref():typeof Deno<"u"&&typeof Deno.unrefTimer=="function"&&Deno.unrefTimer(a);const s=setTimeout(async()=>{await this.initializePromise,await this._autoRefreshTokenTick()},0);this.autoRefreshTickTimeout=s,s&&typeof s=="object"&&typeof s.unref=="function"?s.unref():typeof Deno<"u"&&typeof Deno.unrefTimer=="function"&&Deno.unrefTimer(s)}async _stopAutoRefresh(){this._debug("#_stopAutoRefresh()");const a=this.autoRefreshTicker;this.autoRefreshTicker=null,a&&clearInterval(a);const s=this.autoRefreshTickTimeout;this.autoRefreshTickTimeout=null,s&&clearTimeout(s)}async startAutoRefresh(){this._removeVisibilityChangedCallback(),await this._startAutoRefresh()}async stopAutoRefresh(){this._removeVisibilityChangedCallback(),await this._stopAutoRefresh()}async dispose(){var a;this._removeVisibilityChangedCallback(),await this._stopAutoRefresh(),(a=this.broadcastChannel)===null||a===void 0||a.close(),this.broadcastChannel=null,this.stateChangeEmitters.clear()}async _autoRefreshTokenTick(){if(this._debug("#_autoRefreshTokenTick()","begin"),this.lock!=null){try{await this._acquireLock(0,async()=>{try{const a=Date.now();try{return await this._useSession(async s=>{const{data:{session:l}}=s;if(!l||!l.refresh_token||!l.expires_at){this._debug("#_autoRefreshTokenTick()","no session");return}const c=Math.floor((l.expires_at*1e3-a)/Gn);this._debug("#_autoRefreshTokenTick()",`access token expires in ${c} ticks, a tick lasts ${Gn}ms, refresh threshold is ${ss} ticks`),c<=ss&&await this._callRefreshToken(l.refresh_token)})}catch(s){console.error("Auto refresh tick failed with error. This is likely a transient error.",s)}}finally{this._debug("#_autoRefreshTokenTick()","end")}})}catch(a){if(a instanceof cT)this._debug("auto refresh token tick lock not available");else throw a}return}if(this.refreshingDeferred!==null){this._debug("#_autoRefreshTokenTick()","refresh already in flight, skipping");return}try{const a=Date.now();try{await this._useSession(async s=>{const{data:{session:l}}=s;if(!l||!l.refresh_token||!l.expires_at){this._debug("#_autoRefreshTokenTick()","no session");return}const c=Math.floor((l.expires_at*1e3-a)/Gn);this._debug("#_autoRefreshTokenTick()",`access token expires in ${c} ticks, a tick lasts ${Gn}ms, refresh threshold is ${ss} ticks`),c<=ss&&await this._callRefreshToken(l.refresh_token)})}catch(s){console.error("Auto refresh tick failed with error. This is likely a transient error.",s)}}finally{this._debug("#_autoRefreshTokenTick()","end")}}async _handleVisibilityChange(){if(this._debug("#_handleVisibilityChange()"),!lt()||!(window!=null&&window.addEventListener))return this.autoRefreshToken&&this.startAutoRefresh(),!1;try{this.visibilityChangedCallback=async()=>{try{await this._onVisibilityChanged(!1)}catch(a){this._debug("#visibilityChangedCallback","error",a)}},window==null||window.addEventListener("visibilitychange",this.visibilityChangedCallback),await this._onVisibilityChanged(!0)}catch(a){console.error("_handleVisibilityChange",a)}}async _onVisibilityChanged(a){const s=`#_onVisibilityChanged(${a})`;if(this._debug(s,"visibilityState",document.visibilityState),document.visibilityState==="visible"){if(this.autoRefreshToken&&this._startAutoRefresh(),!a)if(await this.initializePromise,this.lock!=null)await this._acquireLock(this.lockAcquireTimeout,async()=>{if(document.visibilityState!=="visible"){this._debug(s,"acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting");return}await this._recoverAndRefresh()});else{if(document.visibilityState!=="visible"){this._debug(s,"visibilityState is no longer visible, skipping recovery");return}await this._recoverAndRefresh()}}else document.visibilityState==="hidden"&&this.autoRefreshToken&&this._stopAutoRefresh()}async _getUrlForProvider(a,s,l){let c=l==null?void 0:l.redirectTo,h=null,d=null,g=null;this.flowType==="pkce"&&([h,d,g]=await this._getCodeChallengeAndMethod(),c=this._maybeAppendFlowIdToRedirect(c,g));const v=[`provider=${encodeURIComponent(s)}`];if(c&&v.push(`redirect_to=${encodeURIComponent(c)}`),l!=null&&l.scopes&&v.push(`scopes=${encodeURIComponent(l.scopes)}`),h!=null&&d!=null){const m=new URLSearchParams({code_challenge:`${encodeURIComponent(h)}`,code_challenge_method:`${encodeURIComponent(d)}`});v.push(m.toString())}if(l!=null&&l.queryParams){const m=new URLSearchParams(l.queryParams);v.push(m.toString())}return l!=null&&l.skipBrowserRedirect&&v.push(`skip_http_redirect=${l.skipBrowserRedirect}`),{url:`${a}?${v.join("&")}`,flowId:g}}_maybeAppendFlowIdToRedirect(a,s){return!a||!s||!this.experimental.appendPkceFlowIdToRedirects?a??void 0:QS(a,s)}async _getCodeChallengeAndMethod(a=!1){return ZS(this.storage,this.storageKey,a,s=>this._debug("#_getCodeChallengeAndMethod()","evicted oldest pending PKCE verifier slot",s))}async _unenroll(a){try{return await this._useSession(async s=>{var l;const{data:c,error:h}=s;return h?this._returnResult({data:null,error:h}):await V(this.fetch,"DELETE",`${this.url}/factors/${a.factorId}`,{headers:this.headers,jwt:(l=c==null?void 0:c.session)===null||l===void 0?void 0:l.access_token})})}catch(s){if(q(s))return this._returnResult({data:null,error:s});throw s}}async _enroll(a){try{return await this._useSession(async s=>{var l,c;const{data:h,error:d}=s;if(d)return this._returnResult({data:null,error:d});const g=Object.assign({friendly_name:a.friendlyName,factor_type:a.factorType},a.factorType==="phone"?{phone:a.phone}:a.factorType==="totp"?{issuer:a.issuer}:{}),{data:v,error:m}=await V(this.fetch,"POST",`${this.url}/factors`,{body:g,headers:this.headers,jwt:(l=h==null?void 0:h.session)===null||l===void 0?void 0:l.access_token});return m?this._returnResult({data:null,error:m}):(a.factorType==="totp"&&v.type==="totp"&&(!((c=v==null?void 0:v.totp)===null||c===void 0)&&c.qr_code)&&(v.totp.qr_code=`data:image/svg+xml;utf-8,${v.totp.qr_code}`),this._returnResult({data:v,error:null}))})}catch(s){if(q(s))return this._returnResult({data:null,error:s});throw s}}async _verify(a){const s=async()=>{try{return await this._useSession(async l=>{var c;const{data:h,error:d}=l;if(d)return this._returnResult({data:null,error:d});const g=Object.assign({challenge_id:a.challengeId},"webauthn"in a?{webauthn:Object.assign(Object.assign({},a.webauthn),{credential_response:a.webauthn.type==="create"?ey(a.webauthn.credential_response):ty(a.webauthn.credential_response)})}:{code:a.code}),{data:v,error:m}=await V(this.fetch,"POST",`${this.url}/factors/${a.factorId}/verify`,{body:g,headers:this.headers,jwt:(c=h==null?void 0:h.session)===null||c===void 0?void 0:c.access_token});return m?this._returnResult({data:null,error:m}):(await this._saveSession(Object.assign({expires_at:Math.round(Date.now()/1e3)+v.expires_in},v)),await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED",v),this._returnResult({data:v,error:m}))})}catch(l){if(q(l))return this._returnResult({data:null,error:l});throw l}};return this.lock!=null?this._acquireLock(this.lockAcquireTimeout,s):s()}async _challenge(a){const s=async()=>{try{return await this._useSession(async l=>{var c;const{data:h,error:d}=l;if(d)return this._returnResult({data:null,error:d});const g=await V(this.fetch,"POST",`${this.url}/factors/${a.factorId}/challenge`,{body:a,headers:this.headers,jwt:(c=h==null?void 0:h.session)===null||c===void 0?void 0:c.access_token});if(g.error)return g;const{data:v}=g;if(v.type!=="webauthn")return{data:v,error:null};switch(v.webauthn.type){case"create":return{data:Object.assign(Object.assign({},v),{webauthn:Object.assign(Object.assign({},v.webauthn),{credential_options:Object.assign(Object.assign({},v.webauthn.credential_options),{publicKey:Fm(v.webauthn.credential_options.publicKey)})})}),error:null};case"request":return{data:Object.assign(Object.assign({},v),{webauthn:Object.assign(Object.assign({},v.webauthn),{credential_options:Object.assign(Object.assign({},v.webauthn.credential_options),{publicKey:Wm(v.webauthn.credential_options.publicKey)})})}),error:null}}})}catch(l){if(q(l))return this._returnResult({data:null,error:l});throw l}};return this.lock!=null?this._acquireLock(this.lockAcquireTimeout,s):s()}async _challengeAndVerify(a){const{data:s,error:l}=await this._challenge({factorId:a.factorId});return l?this._returnResult({data:null,error:l}):await this._verify({factorId:a.factorId,challengeId:s.id,code:a.code})}async _listFactors(){var a;const{data:{user:s},error:l}=await this.getUser();if(l)return{data:null,error:l};const c={all:[],phone:[],totp:[],webauthn:[],recovery_code:[]};for(const h of(a=s==null?void 0:s.factors)!==null&&a!==void 0?a:[])c.all.push(h),h.status==="verified"&&h.factor_type in c&&Array.isArray(c[h.factor_type])&&c[h.factor_type].push(h);return{data:c,error:null}}async _getAuthenticatorAssuranceLevel(a){var s,l,c,h;if(a)try{const{payload:T}=ao(a);let j=null;T.aal&&(j=T.aal);let U=j;const{data:{user:D},error:L}=await this.getUser(a);if(L)return this._returnResult({data:null,error:L});((l=(s=D==null?void 0:D.factors)===null||s===void 0?void 0:s.filter(ne=>ne.status==="verified"))!==null&&l!==void 0?l:[]).length>0&&(U="aal2");const H=T.amr||[];return{data:{currentLevel:j,nextLevel:U,currentAuthenticationMethods:H},error:null}}catch(T){if(q(T))return this._returnResult({data:null,error:T});throw T}const{data:{session:d},error:g}=await this.getSession();if(g)return this._returnResult({data:null,error:g});if(!d)return{data:{currentLevel:null,nextLevel:null,currentAuthenticationMethods:[]},error:null};const{payload:v}=ao(d.access_token);let m=null;v.aal&&(m=v.aal);let p=m;((h=(c=d.user.factors)===null||c===void 0?void 0:c.filter(T=>T.status==="verified"))!==null&&h!==void 0?h:[]).length>0&&(p="aal2");const w=v.amr||[];return{data:{currentLevel:m,nextLevel:p,currentAuthenticationMethods:w},error:null}}async _getRecoveryCodesStatus(){is(this.experimental);try{return await this._useSession(async a=>{var s;const{data:l,error:c}=a;if(c)return this._returnResult({data:null,error:c});const{data:h,error:d}=await V(this.fetch,"GET",`${this.url}/factors/recovery-codes`,{headers:this.headers,jwt:(s=l==null?void 0:l.session)===null||s===void 0?void 0:s.access_token});return d?this._returnResult({data:null,error:d}):this._returnResult({data:h,error:null})})}catch(a){if(q(a))return this._returnResult({data:null,error:a});throw a}}async _generateRecoveryCodes(a){is(this.experimental);try{return await this._useSession(async s=>{var l;const{data:c,error:h}=s;if(h)return this._returnResult({data:null,error:h});const{data:d,error:g}=await V(this.fetch,"POST",`${this.url}/factors/recovery-codes`,{body:a!=null&&a.friendlyName?{friendly_name:a.friendlyName}:void 0,headers:this.headers,jwt:(l=c==null?void 0:c.session)===null||l===void 0?void 0:l.access_token});return g?this._returnResult({data:null,error:g}):this._returnResult({data:d,error:null})})}catch(s){if(q(s))return this._returnResult({data:null,error:s});throw s}}async _verifyRecoveryCode(a){is(this.experimental);const s=async()=>{try{return await this._useSession(async l=>{var c;const{data:h,error:d}=l;if(d)return this._returnResult({data:null,error:d});const{data:g,error:v}=await V(this.fetch,"POST",`${this.url}/factors/recovery-codes/verify`,{body:{code:a.code},headers:this.headers,jwt:(c=h==null?void 0:h.session)===null||c===void 0?void 0:c.access_token});if(v)return this._returnResult({data:null,error:v});const m=Object.assign({expires_at:My(g.expires_in)},g);return await this._saveSession(m),await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED",m),this._returnResult({data:g,error:null})})}catch(l){if(q(l))return this._returnResult({data:null,error:l});throw l}};return this.lock!=null?this._acquireLock(this.lockAcquireTimeout,s):s()}async _regenerateRecoveryCodes(){is(this.experimental);try{return await this._useSession(async a=>{var s;const{data:l,error:c}=a;if(c)return this._returnResult({data:null,error:c});const{data:h,error:d}=await V(this.fetch,"POST",`${this.url}/factors/recovery-codes/regenerate`,{headers:this.headers,jwt:(s=l==null?void 0:l.session)===null||s===void 0?void 0:s.access_token});return d?this._returnResult({data:null,error:d}):this._returnResult({data:h,error:null})})}catch(a){if(q(a))return this._returnResult({data:null,error:a});throw a}}async _unenrollRecoveryCodes(){is(this.experimental);try{return await this._useSession(async a=>{var s;const{data:l,error:c}=a;if(c)return this._returnResult({data:null,error:c});const{data:h,error:d}=await V(this.fetch,"DELETE",`${this.url}/factors/recovery-codes`,{headers:this.headers,jwt:(s=l==null?void 0:l.session)===null||s===void 0?void 0:s.access_token});return d?this._returnResult({data:null,error:d}):this._returnResult({data:h,error:null})})}catch(a){if(q(a))return this._returnResult({data:null,error:a});throw a}}async _getAuthorizationDetails(a){try{return await this._useSession(async s=>{const{data:{session:l},error:c}=s;return c?this._returnResult({data:null,error:c}):l?await V(this.fetch,"GET",`${this.url}/oauth/authorizations/${a}`,{headers:this.headers,jwt:l.access_token,xform:h=>({data:h,error:null})}):this._returnResult({data:null,error:new Fe})})}catch(s){if(q(s))return this._returnResult({data:null,error:s});throw s}}async _approveAuthorization(a,s){try{return await this._useSession(async l=>{const{data:{session:c},error:h}=l;if(h)return this._returnResult({data:null,error:h});if(!c)return this._returnResult({data:null,error:new Fe});const d=await V(this.fetch,"POST",`${this.url}/oauth/authorizations/${a}/consent`,{headers:this.headers,jwt:c.access_token,body:{action:"approve"},xform:g=>({data:g,error:null})});return d.data&&d.data.redirect_url&&lt()&&!(s!=null&&s.skipBrowserRedirect)&&window.location.assign(d.data.redirect_url),d})}catch(l){if(q(l))return this._returnResult({data:null,error:l});throw l}}async _denyAuthorization(a,s){try{return await this._useSession(async l=>{const{data:{session:c},error:h}=l;if(h)return this._returnResult({data:null,error:h});if(!c)return this._returnResult({data:null,error:new Fe});const d=await V(this.fetch,"POST",`${this.url}/oauth/authorizations/${a}/consent`,{headers:this.headers,jwt:c.access_token,body:{action:"deny"},xform:g=>({data:g,error:null})});return d.data&&d.data.redirect_url&&lt()&&!(s!=null&&s.skipBrowserRedirect)&&window.location.assign(d.data.redirect_url),d})}catch(l){if(q(l))return this._returnResult({data:null,error:l});throw l}}async _listOAuthGrants(){try{return await this._useSession(async a=>{const{data:{session:s},error:l}=a;return l?this._returnResult({data:null,error:l}):s?await V(this.fetch,"GET",`${this.url}/user/oauth/grants`,{headers:this.headers,jwt:s.access_token,xform:c=>({data:c,error:null})}):this._returnResult({data:null,error:new Fe})})}catch(a){if(q(a))return this._returnResult({data:null,error:a});throw a}}async _revokeOAuthGrant(a){try{return await this._useSession(async s=>{const{data:{session:l},error:c}=s;return c?this._returnResult({data:null,error:c}):l?(await V(this.fetch,"DELETE",`${this.url}/user/oauth/grants`,{headers:this.headers,jwt:l.access_token,query:{client_id:a.clientId},noResolveJson:!0}),{data:{},error:null}):this._returnResult({data:null,error:new Fe})})}catch(s){if(q(s))return this._returnResult({data:null,error:s});throw s}}async fetchJwk(a,s={keys:[]}){let l=s.keys.find(g=>g.kid===a);if(l)return l;const c=Date.now();if(l=this.jwks.keys.find(g=>g.kid===a),l&&this.jwks_cached_at+xS>c)return l;const{data:h,error:d}=await V(this.fetch,"GET",`${this.url}/.well-known/jwks.json`,{headers:this.headers});if(d)throw d;return!h.keys||h.keys.length===0||(this.jwks=h,this.jwks_cached_at=c,l=h.keys.find(g=>g.kid===a),!l)?null:l}async getClaims(a,s={}){try{let l=a;if(!l){const{data:T,error:j}=await this.getSession();if(j||!T.session)return this._returnResult({data:null,error:j});l=T.session.access_token}const{header:c,payload:h,signature:d,raw:{header:g,payload:v}}=ao(l);if(!(s!=null&&s.allowExpired))try{eT(h.exp)}catch(T){throw new fo(T instanceof Error?T.message:"JWT validation failed")}const m=!c.alg||c.alg.startsWith("HS")||!c.kid||!("crypto"in globalThis&&"subtle"in globalThis.crypto)?null:await this.fetchJwk(c.kid,s!=null&&s.keys?{keys:s.keys}:s==null?void 0:s.jwks);if(!m){const{error:T}=await this.getUser(l);if(T)throw T;return{data:{claims:h,header:c,signature:d},error:null}}const p=tT(c.alg),b=await crypto.subtle.importKey("jwk",m,p,!0,["verify"]);if(!await crypto.subtle.verify(p,b,d,BS(`${g}.${v}`)))throw new fo("Invalid JWT signature");return{data:{claims:h,header:c,signature:d},error:null}}catch(l){if(q(l))return this._returnResult({data:null,error:l});throw l}}async signInWithPasskey(a){var s,l,c,h;try{if(!mo())return this._returnResult({data:null,error:new an("Browser does not support WebAuthn",null)});const{data:d,error:g}=await this._startPasskeyAuthentication({options:{captchaToken:(s=a==null?void 0:a.options)===null||s===void 0?void 0:s.captchaToken}});if(g||!d)return this._returnResult({data:null,error:g});const v=Wm(d.options),m=(c=(l=a==null?void 0:a.options)===null||l===void 0?void 0:l.signal)!==null&&c!==void 0?c:Th.createNewAbortSignal(),{data:p,error:b}=await Gy({publicKey:v,signal:m,mediation:(h=a==null?void 0:a.options)===null||h===void 0?void 0:h.mediation});if(b||!p)return this._returnResult({data:null,error:b??new an("WebAuthn ceremony failed",null)});const w=ty(p);return this._verifyPasskeyAuthentication({challengeId:d.challenge_id,credential:w})}catch(d){if(q(d))return this._returnResult({data:null,error:d});throw d}}async registerPasskey(a){var s,l;try{if(!mo())return this._returnResult({data:null,error:new an("Browser does not support WebAuthn",null)});const{data:c,error:h}=await this._startPasskeyRegistration();if(h||!c)return this._returnResult({data:null,error:h});const d=Fm(c.options),g=(l=(s=a==null?void 0:a.options)===null||s===void 0?void 0:s.signal)!==null&&l!==void 0?l:Th.createNewAbortSignal(),{data:v,error:m}=await Iy({publicKey:d,signal:g});if(m||!v)return this._returnResult({data:null,error:m??new an("WebAuthn ceremony failed",null)});const p=ey(v);return this._verifyPasskeyRegistration({challengeId:c.challenge_id,credential:p})}catch(c){if(q(c))return this._returnResult({data:null,error:c});throw c}}async _startPasskeyRegistration(){try{return await this._useSession(async a=>{const{data:{session:s},error:l}=a;if(l)return this._returnResult({data:null,error:l});if(!s)return this._returnResult({data:null,error:new Fe});const{data:c,error:h}=await V(this.fetch,"POST",`${this.url}/passkeys/registration/options`,{headers:this.headers,jwt:s.access_token,body:{}});return h?this._returnResult({data:null,error:h}):this._returnResult({data:c,error:null})})}catch(a){if(q(a))return this._returnResult({data:null,error:a});throw a}}async _verifyPasskeyRegistration(a){try{return await this._useSession(async s=>{const{data:{session:l},error:c}=s;if(c)return this._returnResult({data:null,error:c});if(!l)return this._returnResult({data:null,error:new Fe});const{data:h,error:d}=await V(this.fetch,"POST",`${this.url}/passkeys/registration/verify`,{headers:this.headers,jwt:l.access_token,body:{challenge_id:a.challengeId,credential:a.credential}});return d?this._returnResult({data:null,error:d}):this._returnResult({data:h,error:null})})}catch(s){if(q(s))return this._returnResult({data:null,error:s});throw s}}async _startPasskeyAuthentication(a){var s;try{const{data:l,error:c}=await V(this.fetch,"POST",`${this.url}/passkeys/authentication/options`,{headers:this.headers,body:{gotrue_meta_security:{captcha_token:(s=a==null?void 0:a.options)===null||s===void 0?void 0:s.captchaToken}}});return c?this._returnResult({data:null,error:c}):this._returnResult({data:l,error:null})}catch(l){if(q(l))return this._returnResult({data:null,error:l});throw l}}async _verifyPasskeyAuthentication(a){try{const{data:s,error:l}=await V(this.fetch,"POST",`${this.url}/passkeys/authentication/verify`,{headers:this.headers,body:{challenge_id:a.challengeId,credential:a.credential},xform:Yt});return l?this._returnResult({data:null,error:l}):(s.session&&(await this._saveSession(s.session),await this._notifyAllSubscribers("SIGNED_IN",s.session)),this._returnResult({data:s,error:null}))}catch(s){if(q(s))return this._returnResult({data:null,error:s});throw s}}async _listPasskeys(){try{return await this._useSession(async a=>{const{data:{session:s},error:l}=a;if(l)return this._returnResult({data:null,error:l});if(!s)return this._returnResult({data:null,error:new Fe});const{data:c,error:h}=await V(this.fetch,"GET",`${this.url}/passkeys`,{headers:this.headers,jwt:s.access_token,xform:d=>({data:d,error:null})});return h?this._returnResult({data:null,error:h}):this._returnResult({data:c,error:null})})}catch(a){if(q(a))return this._returnResult({data:null,error:a});throw a}}async _updatePasskey(a){try{return await this._useSession(async s=>{const{data:{session:l},error:c}=s;if(c)return this._returnResult({data:null,error:c});if(!l)return this._returnResult({data:null,error:new Fe});const{data:h,error:d}=await V(this.fetch,"PATCH",`${this.url}/passkeys/${a.passkeyId}`,{headers:this.headers,jwt:l.access_token,body:{friendly_name:a.friendlyName}});return d?this._returnResult({data:null,error:d}):this._returnResult({data:h,error:null})})}catch(s){if(q(s))return this._returnResult({data:null,error:s});throw s}}async _deletePasskey(a){try{return await this._useSession(async s=>{const{data:{session:l},error:c}=s;if(c)return this._returnResult({data:null,error:c});if(!l)return this._returnResult({data:null,error:new Fe});const{error:h}=await V(this.fetch,"DELETE",`${this.url}/passkeys/${a.passkeyId}`,{headers:this.headers,jwt:l.access_token,noResolveJson:!0});return h?this._returnResult({data:null,error:h}):this._returnResult({data:null,error:null})})}catch(s){if(q(s))return this._returnResult({data:null,error:s});throw s}}}ms.nextInstanceID={};const ET=ms,AT="2.120.0";function ys(r){"@babel/helpers - typeof";return ys=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(a){return typeof a}:function(a){return a&&typeof Symbol=="function"&&a.constructor===Symbol&&a!==Symbol.prototype?"symbol":typeof a},ys(r)}function OT(r,a){if(ys(r)!="object"||!r)return r;var s=r[Symbol.toPrimitive];if(s!==void 0){var l=s.call(r,a);if(ys(l)!="object")return l;throw new TypeError("@@toPrimitive must return a primitive value.")}return(a==="string"?String:Number)(r)}function RT(r){var a=OT(r,"string");return ys(a)=="symbol"?a:a+""}function CT(r,a,s){return(a=RT(a))in r?Object.defineProperty(r,a,{value:s,enumerable:!0,configurable:!0,writable:!0}):r[a]=s,r}function ay(r,a){var s=Object.keys(r);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(r);a&&(l=l.filter(function(c){return Object.getOwnPropertyDescriptor(r,c).enumerable})),s.push.apply(s,l)}return s}function Ue(r){for(var a=1;a<arguments.length;a++){var s=arguments[a]!=null?arguments[a]:{};a%2?ay(Object(s),!0).forEach(function(l){CT(r,l,s[l])}):Object.getOwnPropertyDescriptors?Object.defineProperties(r,Object.getOwnPropertyDescriptors(s)):ay(Object(s)).forEach(function(l){Object.defineProperty(r,l,Object.getOwnPropertyDescriptor(s,l))})}return r}function Zi(r){return typeof r=="string"&&r.length>0?r:void 0}function xT(r){return typeof r.EdgeRuntime=="object"&&r.EdgeRuntime!==null?{platform:"edge-runtime",platformVersion:Zi(r.SUPABASE_VERSION)}:typeof r.Netlify<"u"?{platform:"netlify-edge"}:{}}function kT(r){var a;const s=r==null||(a=r.match(/\bElectron\/([\w.-]+)/))===null||a===void 0?void 0:a[1];return s?{framework:"electron",frameworkVersion:s}:{}}function NT(r=globalThis){var a,s,l,c,h;const d=Zi((a=r.navigator)===null||a===void 0?void 0:a.userAgent);if(d==="Cloudflare-Workers")return{platform:"cloudflare-workers"};if(typeof r.Deno<"u"){var g;return Ue(Ue({},xT(r)),{},{runtime:"deno",runtimeVersion:Zi((g=r.Deno.version)===null||g===void 0?void 0:g.deno)})}if(typeof r.Bun<"u")return{runtime:"bun",runtimeVersion:Zi(r.Bun.version)};if(typeof r.EdgeRuntime=="string")return{platform:"vercel-edge-runtime"};if(((s=r.navigator)===null||s===void 0?void 0:s.product)==="ReactNative")return{framework:"react-native"};if(typeof r.document<"u"||typeof r.WorkerGlobalScope<"u")return Ue({platform:"browser"},kT(d));const v=(l=r.process)===null||l===void 0?void 0:l.versions,m=Zi(v==null?void 0:v.electron);return Ue({runtime:"node",runtimeVersion:(c=Zi((h=r.process)===null||h===void 0?void 0:h.version))===null||c===void 0?void 0:c.replace(/^v/,"")},m?{framework:"electron",frameworkVersion:m}:{})}function jT(r){return[["platform",r.platform],["platform-version",r.platformVersion],["runtime",r.runtime],["runtime-version",r.runtimeVersion],["framework",r.framework],["framework-version",r.frameworkVersion]].filter(([,a])=>a).map(([a,s])=>`${a}=${s}`)}const Dh="X-Client-Info",DT={[Dh]:[`supabase-js/${AT}`,...jT(NT())].join("; ")},UT={headers:DT},MT={schema:"public"},zT={autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,flowType:"implicit"},BT={},LT={enabled:!1,respectSamplingDecision:!0};function HT(r){if(!r||typeof r!="string")return null;const a=r.split("-");if(a.length!==4)return null;const[s,l,c,h]=a;if(s.length!==2||l.length!==32||c.length!==16||h.length!==2)return null;const d=/^[0-9a-f]+$/i;return!d.test(s)||!d.test(l)||!d.test(c)||!d.test(h)||l==="00000000000000000000000000000000"||c==="0000000000000000"?null:{version:s,traceId:l,parentId:c,traceFlags:h,isSampled:(parseInt(h,16)&1)===1}}function qT(r,a){if(!r||!a||a.length===0)return!1;let s;if(r instanceof URL)s=r;else try{s=new URL(r)}catch{return!1}for(const l of a)try{if(typeof l=="string"){if(IT(s.hostname,l))return!0}else if(l instanceof RegExp){if(l.test(s.hostname))return!0}else if(typeof l=="function"&&l(s))return!0}catch{continue}return!1}function IT(r,a){if(a===r)return!0;if(a.startsWith("*.")){const s=a.slice(2);if(r.endsWith(s)&&(r===s||r.endsWith("."+s)))return!0}return!1}function GT(r){const a=[];try{const s=new URL(r);a.push(s.hostname)}catch{}return a.push("*.supabase.co","*.supabase.in"),a.push("localhost","127.0.0.1","[::1]"),a}const Py=r=>r?(...a)=>r(...a):(...a)=>fetch(...a),PT=()=>Headers,Vy=r=>r.startsWith("sb_publishable_")||r.startsWith("sb_secret_"),VT="sb_temp_",iy=new Set,$T=r=>{var a,s;if(!r.startsWith("sb_")||Vy(r)||r.startsWith(VT))return;const l=(a=(s=r.match(/^sb_[a-zA-Z0-9]+_/))===null||s===void 0?void 0:s[0])!==null&&a!==void 0?a:"unknown";iy.has(l)||(iy.add(l),console.warn("@supabase/supabase-js: Unrecognized Supabase API key format. The client will proceed and send this key as-is; if you see authentication errors you may need to upgrade @supabase/supabase-js to a version that recognizes this key type."))},dh=(r,a,s,l,c,h)=>{const d=Py(l),g=PT(),v=(c==null?void 0:c.enabled)===!0,m=(c==null?void 0:c.respectSamplingDecision)!==!1,p=v?GT(a):null,b=!(h!=null&&h.omitApiKeyAsBearer&&Vy(r));return async(w,T)=>{const j=await s();let U=new g(T==null?void 0:T.headers);if(U.has("apikey")||U.set("apikey",r),!U.has("Authorization")){const D=j??(b?r:null);D&&U.set("Authorization",`Bearer ${D}`)}if(p){const D=KT(w,p,m);D&&(D.traceparent&&!U.has("traceparent")&&U.set("traceparent",D.traceparent),D.tracestate&&!U.has("tracestate")&&U.set("tracestate",D.tracestate),D.baggage&&!U.has("baggage")&&U.set("baggage",D.baggage))}return d(w,Ue(Ue({},T),{},{headers:U}))}};let ry=!1,sy=!1;function KT(r,a,s){const l=I_();if(!l)return ry||(ry=!0,console.warn("@supabase/supabase-js: tracePropagation is enabled but the tracing runtime is not loaded, so trace headers will not be attached. Add `import '@supabase/supabase-js/tracing'` at your application entry point (requires the OpenTelemetry API package to be installed). The CDN/UMD build does not support trace propagation.")),null;if(!qT(typeof r=="string"||r instanceof URL?r:r.url,a))return null;const c=l();if(!c||!c.traceparent){var h;if(!(c==null||(h=c.carrierKeys)===null||h===void 0)&&h.length&&!sy){sy=!0;const d=c.carrierKeys.includes("sentry-trace")?" Sentry detected: set `propagateTraceparent: true` in Sentry.init() to emit it.":" Configure your tracing SDK to emit W3C trace context on outgoing requests.";console.warn(`@supabase/supabase-js: tracePropagation is enabled and a tracing SDK is active, but its propagator wrote [${c.carrierKeys.join(", ")}] and no W3C traceparent header, so trace headers will not be attached.`+d)}return null}if(s){const d=HT(c.traceparent);if(d&&!d.isSampled)return{traceparent:c.traceparent}}return c}function ly(r){return typeof r=="boolean"?{enabled:r}:r}function YT(r){return r.endsWith("/")?r:r+"/"}let oy=!1;function XT(r){oy||typeof r!="object"||r===null||!("schema"in r)||r.schema===void 0||(oy=!0,console.warn(`@supabase/supabase-js: The "schema" option must be nested under "db", e.g. createClient(url, key, { db: { schema: 'myschema' } }). A top-level "schema" is ignored and queries go to the default schema.`))}const fh=r=>r.toLowerCase()===Dh.toLowerCase(),JT=new Set(["platform","platform-version","platform-architecture","runtime","runtime-version","framework","framework-version","features"]);function QT(r){return r.replace(/[^\x20-\x7e]|[;%]/gu,a=>Array.from(new TextEncoder().encode(a),s=>"%"+s.toString(16).toUpperCase().padStart(2,"0")).join(""))}function ZT(r){const a=new Set;for(const s of r.split(";").slice(1)){const l=s.split("=")[0].trim().toLowerCase();l&&a.add(l)}return a}function FT(r,a,s){var l,c;const h=Object.entries(s);if(h.length===0)return r;const d=Object.keys(a??{}).reverse().find(fh),g=Object.keys(r).reverse().find(fh);let v=String((l=(c=d!==void 0?a==null?void 0:a[d]:void 0)!==null&&c!==void 0?c:g!==void 0?r[g]:void 0)!==null&&l!==void 0?l:"");const m=ZT(v);for(const[b,w]of h){if(!/^[A-Za-z0-9_-]+$/.test(b))throw new Error(`Invalid global.clientInfo key "${b}": expected only letters, numbers, underscores or hyphens.`);if(JT.has(b.toLowerCase()))throw new Error(`Invalid global.clientInfo key "${b}": this parameter is reserved by the SDK.`);if(m.has(b.toLowerCase()))throw new Error(`Invalid global.clientInfo key "${b}": the X-Client-Info header already has this parameter.`);if(typeof w!="string"||w.trim()==="")throw new Error(`Invalid global.clientInfo value for "${b}": must be a non-empty string.`);m.add(b.toLowerCase()),v+=`; ${b}=${QT(w.trim())}`}const p={};for(const[b,w]of Object.entries(r))fh(b)||(p[b]=w);return p[Dh]=v,p}function WT(r,a){var s,l,c,h,d,g,v;const{db:m,auth:p,realtime:b,global:w}=r,{db:T,auth:j,realtime:U,global:D}=a,L=ly(r.tracePropagation),I=ly(a.tracePropagation),H={db:Ue(Ue({},T),m),auth:Ue(Ue({},j),p),realtime:Ue(Ue({},U),b),storage:{},global:Ue(Ue(Ue({},D),w),{},{headers:FT(Ue(Ue({},(s=D==null?void 0:D.headers)!==null&&s!==void 0?s:{}),(l=w==null?void 0:w.headers)!==null&&l!==void 0?l:{}),w==null?void 0:w.headers,(c=w==null?void 0:w.clientInfo)!==null&&c!==void 0?c:{})}),tracePropagation:{enabled:(h=(d=L==null?void 0:L.enabled)!==null&&d!==void 0?d:I==null?void 0:I.enabled)!==null&&h!==void 0?h:!1,respectSamplingDecision:(g=(v=L==null?void 0:L.respectSamplingDecision)!==null&&v!==void 0?v:I==null?void 0:I.respectSamplingDecision)!==null&&g!==void 0?g:!0},accessToken:async()=>""};return r.accessToken?H.accessToken=r.accessToken:delete H.accessToken,H}function e1(r){const a=r==null?void 0:r.trim();if(!a)throw new Error("supabaseUrl is required.");if(!a.match(/^https?:\/\//i))throw new Error("Invalid supabaseUrl: Must be a valid HTTP or HTTPS URL.");try{return new URL(YT(a))}catch{throw Error("Invalid supabaseUrl: Provided URL is malformed.")}}var t1=class extends ET{constructor(r){super(r)}},n1=class{constructor(r,a,s){var l,c;this.supabaseUrl=r,this.supabaseKey=a;const h=e1(r);if(!a)throw new Error("supabaseKey is required.");$T(a),XT(s),this.realtimeUrl=new URL("realtime/v1",h),this.realtimeUrl.protocol=this.realtimeUrl.protocol.replace("http","ws"),this.authUrl=new URL("auth/v1",h),this.storageUrl=new URL("storage/v1",h),this.functionsUrl=new URL("functions/v1",h);const d=`sb-${h.hostname.split(".")[0]}-auth-token`,g={db:MT,realtime:BT,auth:Ue(Ue({},zT),{},{storageKey:d}),global:UT,tracePropagation:LT},v=WT(s??{},g);if(this.settings=v,this.storageKey=(l=v.auth.storageKey)!==null&&l!==void 0?l:"",this.headers=(c=v.global.headers)!==null&&c!==void 0?c:{},v.accessToken)this.accessToken=v.accessToken,this.auth=new Proxy({},{get:(p,b)=>{throw new Error(`@supabase/supabase-js: Supabase Client is configured with the accessToken option, accessing supabase.auth.${String(b)} is not possible`)}});else{var m;this.auth=this._initSupabaseAuthClient((m=v.auth)!==null&&m!==void 0?m:{},this.headers,v.global.fetch)}this.fetch=dh(a,r,this._getSessionToken.bind(this),v.global.fetch,v.tracePropagation),this.functionsFetch=dh(a,r,this._getSessionToken.bind(this),v.global.fetch,v.tracePropagation,{omitApiKeyAsBearer:!0}),this.realtime=this._initRealtimeClient(Ue({headers:this.headers,accessToken:this._getAccessToken.bind(this),fetch:this.fetch},v.realtime)),this.accessToken&&Promise.resolve(this.accessToken()).then(p=>this.realtime.setAuth(p)).catch(p=>console.warn("Failed to set initial Realtime auth token:",p)),this.rest=new nw(new URL("rest/v1",h).href,{headers:this.headers,schema:v.db.schema,fetch:Py(v.global.fetch),wrapFetch:p=>dh(a,r,this._getSessionToken.bind(this),p,v.tracePropagation),timeout:v.db.timeout,urlLengthLimit:v.db.urlLengthLimit,retry:v.db.retry}),this.storage=new SS(this.storageUrl.href,this.headers,this.fetch,s==null?void 0:s.storage),v.accessToken||this._listenForAuthEvents()}get functions(){return new $_(this.functionsUrl.href,{headers:this.headers,customFetch:this.functionsFetch})}from(r,a){return this.rest.from(r,a)}schema(r){return this.rest.schema(r)}getOpenApiSpec(){return this.rest.getOpenApiSpec()}rpc(r,a={},s={head:!1,get:!1,count:void 0}){return this.rest.rpc(r,a,s)}channel(r,a={config:{}}){return this.realtime.channel(r,a)}getChannels(){return this.realtime.getChannels()}removeChannel(r){return this.realtime.removeChannel(r)}removeAllChannels(){return this.realtime.removeAllChannels()}async _getSessionToken(){var r=this,a,s;if(r.accessToken)return await r.accessToken();const{data:l}=await r.auth.getSession();return(a=(s=l.session)===null||s===void 0?void 0:s.access_token)!==null&&a!==void 0?a:null}async _getAccessToken(){var r=this,a;return(a=await r._getSessionToken())!==null&&a!==void 0?a:r.supabaseKey}_initSupabaseAuthClient({autoRefreshToken:r,persistSession:a,detectSessionInUrl:s,storage:l,userStorage:c,storageKey:h,flowType:d,lock:g,debug:v,throwOnError:m,experimental:p,lockAcquireTimeout:b,skipAutoInitialize:w},T,j){const U={Authorization:`Bearer ${this.supabaseKey}`,apikey:`${this.supabaseKey}`};return new t1({url:this.authUrl.href,headers:Ue(Ue({},U),T),storageKey:h,autoRefreshToken:r,persistSession:a,detectSessionInUrl:s,storage:l,userStorage:c,flowType:d,lock:g,debug:v,throwOnError:m,experimental:p,fetch:j,lockAcquireTimeout:b,skipAutoInitialize:w,hasCustomAuthorizationHeader:Object.keys(this.headers).some(D=>D.toLowerCase()==="authorization")})}_initRealtimeClient(r){return new $w(this.realtimeUrl.href,Ue(Ue({},r),{},{params:Ue(Ue({},{apikey:this.supabaseKey}),r==null?void 0:r.params)}))}_listenForAuthEvents(){return this.auth.onAuthStateChange((r,a)=>{this._handleTokenChanged(r,"CLIENT",a==null?void 0:a.access_token)})}_handleTokenChanged(r,a,s){(r==="TOKEN_REFRESHED"||r==="SIGNED_IN"||r==="INITIAL_SESSION")&&this.changedAccessToken!==s?(this.changedAccessToken=s,this.realtime.setAuth(s)):r==="SIGNED_OUT"&&(this.realtime.setAuth(),a=="STORAGE"&&this.auth.signOut(),this.changedAccessToken=void 0)}};const a1=(r,a,s)=>new n1(r,a,s);function i1(){if(typeof window<"u"||globalThis.Deno!==void 0)return!1;const r=globalThis.process;if(!r)return!1;const a=r.version;if(a==null)return!1;const s=a.match(/^v(\d+)\./);return s?parseInt(s[1],10)<=20:!1}i1()&&console.warn("⚠️  Node.js 20 and below are deprecated and will no longer be supported in future versions of @supabase/supabase-js. Please upgrade to Node.js 22 or later. For more information, visit: https://github.com/orgs/supabase/discussions/45715");const Eh="https://swycpuuwxshwisjrbfbu.supabase.co".trim(),Ah="sb_publishable_njwjlI8cpYzxoP-HbS9V9Q_RmaEur0G".trim(),r1=!!(Eh&&Ah&&!Eh.includes("your-project-id")&&Ah!=="your_supabase_anon_key_here");const _authSb=r1?a1(Eh,Ah,{auth:{persistSession:!0,autoRefreshToken:!0,detectSessionInUrl:!1,flowType:"implicit",storage:window.localStorage,storageKey:"marvel_tracker_sb_auth_v1"}}):null;const $y="marvel_tracker_watched_v1";function uy(){try{const r=localStorage.getItem($y);if(!r)return{};const a=JSON.parse(r);return a&&typeof a=="object"?a:{}}catch{return{}}}function s1(r){try{localStorage.setItem($y,JSON.stringify(r))}catch{}}function l1(r){const[a,s]=ve.useState(()=>uy()),[l,c]=ve.useState(!1),[h,d]=ve.useState(null);ve.useEffect(()=>{if(!r||!_authSb){s(uy());d(null);return}let _can=!1;c(!0);d(null);(async()=>{try{const {data,error}=await _authSb.from("watched_items").select("tmdb_id,media_type,is_watched,rating,notes,updated_at").eq("user_id",r.id);if(error)throw error;const rem={};for(const row of(data||[])){rem[po(row.media_type,row.tmdb_id)]=row}const loc=uy(),up=[];for(const [k,lr] of Object.entries(loc)){const rr=rem[k];if(!rr&&(lr.is_watched||(lr.notes&&lr.notes.trim()))){up.push(lr);rem[k]=lr}else if(rr&&new Date(lr.updated_at).getTime()>new Date(rr.updated_at).getTime()){up.push(lr);rem[k]=lr}}if(up.length>0){await _authSb.from("watched_items").upsert(up.map(x=>({user_id:r.id,tmdb_id:x.tmdb_id,media_type:x.media_type,is_watched:x.is_watched,rating:x.rating??null,notes:x.notes??null,updated_at:x.updated_at})),{onConflict:"user_id,tmdb_id,media_type"})}if(!_can){s(rem);s1(rem)}}catch(e){if(!_can)d(e?.message||"Lỗi đồng bộ Supabase")}finally{if(!_can)c(!1)}})();return()=>{_can=!0}},[r]);const g=ve.useCallback(async p=>{const b=po(p.media_type,p.tmdb_id);s(w=>{const T={...w,[b]:p};return s1(T),T});if(r&&_authSb){try{await _authSb.from("watched_items").upsert({user_id:r.id,tmdb_id:p.tmdb_id,media_type:p.media_type,is_watched:p.is_watched,rating:p.rating??null,notes:p.notes??null,updated_at:p.updated_at},{onConflict:"user_id,tmdb_id,media_type"})}catch{}}},[r]),v=ve.useCallback(async p=>{if(p.status==="upcoming")return;const b=a[p.key],w=!((b==null?void 0:b.is_watched)??!1),T={tmdb_id:p.tmdbId,media_type:p.mediaType,is_watched:w,rating:(b==null?void 0:b.rating)??null,notes:(b==null?void 0:b.notes)??null,updated_at:new Date().toISOString()};await g(T)},[a,g]),m=ve.useCallback(async(p,b)=>{var T;const w={tmdb_id:p.tmdbId,media_type:p.mediaType,is_watched:p.status==="upcoming"?!1:b.is_watched,rating:b.rating,notes:(T=b.notes)!=null&&T.trim()?b.notes.trim():null,updated_at:new Date().toISOString()};await g(w)},[g]);return{watchedMap:a,syncing:l,syncError:h,toggleWatched:v,saveDetails:m}}function o1({onOpenAdd:_oa,onOpenRoom:_or}){return C.jsx("header",{className:"sticky top-0 z-30 border-b border-white/10 bg-[#0f1014]/90 backdrop-blur-md",children:C.jsxs("div",{className:"mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6",children:[C.jsxs("div",{className:"flex items-center gap-3",children:[C.jsx("div",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#ff3b41] to-[#c9181d] font-black text-white shadow-lg shadow-[#e62429]/30",children:C.jsx("span",{className:"text-xl tracking-tighter",children:"M"})}),C.jsxs("div",{children:[C.jsxs("h1",{className:"text-lg font-extrabold tracking-tight text-white sm:text-xl",children:["MARVEL ",C.jsx("span",{className:"text-[#e62429]",children:"TRACKER"})]}),C.jsx("p",{className:"hidden text-[11px] font-medium uppercase tracking-widest text-zinc-400 sm:block",children:"Danh sách phim MCU đã xem"})]})]}),C.jsxs("div",{className:"flex items-center gap-2 sm:gap-3",children:[C.jsx("button",{type:"button",onClick:_or,style:{border:"1px solid rgba(255,255,255,0.16)",background:"linear-gradient(135deg,#1f232d,#151821)"},className:"inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold text-white transition hover:border-[#e62429] active:scale-95",children:"🎬 Phòng xem chung"}),C.jsx("button",{type:"button",onClick:_oa,className:"inline-flex items-center gap-1.5 rounded-xl bg-[#e62429] px-3.5 py-2 text-xs font-bold text-white shadow-md shadow-[#e62429]/25 transition hover:bg-[#ff2f35] active:scale-95",children:"+ Thêm phim"}),C.jsxs("div",{className:"hidden items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300 sm:inline-flex",children:[C.jsx(Ch,{className:"h-3.5 w-3.5"}),C.jsx("span",{children:"Tự động lưu"})]})]})]})})}function u1({items:r,watchedMap:a,loading:s}){const l=r.filter(w=>w.status==="released"),c=r.filter(w=>w.status==="upcoming"),h=l.filter(w=>w.mediaType==="movie"),d=l.filter(w=>w.mediaType==="tv"),g=l.filter(w=>{var T;return(T=a[w.key])==null?void 0:T.is_watched}),v=h.filter(w=>{var T;return(T=a[w.key])==null?void 0:T.is_watched}),m=d.filter(w=>{var T;return(T=a[w.key])==null?void 0:T.is_watched}),p=l.length,b=p>0?Math.round(g.length/p*100):0;return C.jsxs("section",{className:"relative overflow-hidden rounded-2xl border border-white/10 bg-[#1a1d24] p-5 shadow-xl sm:p-6",children:[C.jsx("div",{className:"pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#e62429]/15 blur-3xl"}),C.jsxs("div",{className:"relative flex flex-col gap-5",children:[C.jsxs("div",{className:"flex flex-col gap-2.5",children:[C.jsxs("div",{className:"flex flex-wrap items-end justify-between gap-2",children:[C.jsxs("div",{children:[C.jsx("p",{className:"text-xs font-semibold uppercase tracking-widest text-[#e62429]",children:"Tiến độ Vũ trụ Điện ảnh Marvel"}),C.jsx("h2",{className:"mt-0.5 text-xl font-bold text-white sm:text-2xl",children:s?C.jsx("span",{className:"inline-block h-7 w-44 animate-pulse rounded bg-white/10"}):C.jsxs(C.Fragment,{children:["Đã xem"," ",C.jsx("span",{className:"text-[#e62429]",children:g.length}),C.jsxs("span",{className:"text-zinc-400",children:[" / ",p," phim đã phát hành"]})]})})]}),C.jsx("div",{className:"text-right",children:C.jsx("span",{className:"text-3xl font-black tracking-tight text-white sm:text-4xl",children:s?"--":`${b}%`})})]}),C.jsx("div",{className:"h-3 w-full overflow-hidden rounded-full bg-[#0f1014] p-0.5 ring-1 ring-white/10",children:C.jsx("div",{className:"h-full rounded-full bg-gradient-to-r from-[#c9181d] via-[#e62429] to-[#ff5a5f] transition-all duration-500 ease-out",style:{width:`${s?0:b}%`}})})]}),C.jsxs("div",{className:"grid grid-cols-2 gap-3 lg:grid-cols-4",children:[C.jsx(io,{icon:C.jsx(Ch,{className:"h-4 w-4 text-emerald-400"}),label:"Tổng đã xem",value:s?"-":`${g.length}`,sub:s?"":`Còn ${Math.max(0,p-g.length)} phim chưa xem`}),C.jsx(io,{icon:C.jsx(u_,{className:"h-4 w-4 text-[#e62429]"}),label:"Phim điện ảnh",value:s?"-":`${v.length} / ${h.length}`,sub:"Movies đã phát hành"}),C.jsx(io,{icon:C.jsx(us,{className:"h-4 w-4 text-sky-400"}),label:"Phim bộ (Series)",value:s?"-":`${m.length} / ${d.length}`,sub:"TV Series đã phát hành"}),C.jsx(io,{icon:C.jsx(Rh,{className:"h-4 w-4 text-[#f5c518]"}),label:"Sắp ra mắt",value:s?"-":`${c.length}`,sub:"Đang chờ công chiếu"})]})]})]})}function io({icon:r,label:a,value:s,sub:l}){return C.jsxs("div",{className:"rounded-xl border border-white/5 bg-[#0f1014]/70 px-3.5 py-3 transition hover:border-white/15",children:[C.jsxs("div",{className:"flex items-center gap-2 text-xs font-medium text-zinc-400",children:[r,C.jsx("span",{children:a})]}),C.jsx("div",{className:"mt-1.5 text-lg font-extrabold text-white sm:text-xl",children:s}),l&&C.jsx("p",{className:"mt-0.5 text-[11px] text-zinc-500",children:l})]})}const c1=[{value:"all",label:"Tất cả"},{value:"movie",label:"Phim lẻ (Movies)"},{value:"tv",label:"Phim bộ (Series)"}],h1=[{value:"all",label:"Tất cả"},{value:"watched",label:"Đã xem"},{value:"unwatched",label:"Chưa xem"},{value:"upcoming",label:"Sắp ra mắt"}];
const _PHASE_TABS=[
  {value:"all",label:"Tất cả"},
  {value:"phase1",label:"Phase 1"},
  {value:"phase2",label:"Phase 2"},
  {value:"phase3",label:"Phase 3"},
  {value:"phase4",label:"Phase 4"},
  {value:"phase5",label:"Phase 5"},
  {value:"phase6",label:"Phase 6"},
  {value:"other",label:"Ngoài MCU / Sony"}
];
const _MCU_META={
  "movie-1771":{p:"phase1",t:1},
  "tv-241388":{p:"phase6",t:2},
  "movie-617126":{p:"phase6",t:3},
  "movie-299537":{p:"phase3",t:4},
  "movie-557":{p:"other",t:5},
  "movie-558":{p:"other",t:6},
  "movie-559":{p:"other",t:7},
  "movie-1726":{p:"phase1",t:8},
  "movie-10138":{p:"phase1",t:9},
  "movie-1724":{p:"phase1",t:10},
  "movie-10195":{p:"phase1",t:11},
  "movie-24428":{p:"phase1",t:12},
  "movie-68721":{p:"phase2",t:13},
  "movie-76338":{p:"phase2",t:14},
  "movie-100402":{p:"phase2",t:15},
  "movie-118340":{p:"phase2",t:16},
  "tv-114478":{p:"phase4",t:17},
  "movie-283995":{p:"phase3",t:18},
  "movie-99861":{p:"phase2",t:19},
  "movie-102899":{p:"phase2",t:20},
  "movie-271110":{p:"phase3",t:21},
  "movie-497698":{p:"phase4",t:22},
  "movie-284054":{p:"phase3",t:23},
  "movie-315635":{p:"phase3",t:24},
  "movie-284052":{p:"phase3",t:25},
  "movie-284053":{p:"phase3",t:26},
  "movie-363088":{p:"phase3",t:27},
  "movie-299536":{p:"phase3",t:28},
  "movie-299534":{p:"phase3",t:29},
  "tv-84958":{p:"phase4",t:30},
  "tv-91363":{p:"phase4",t:31},
  "tv-85271":{p:"phase4",t:32},
  "tv-88396":{p:"phase4",t:33},
  "movie-566525":{p:"phase4",t:34},
  "movie-524434":{p:"phase4",t:35},
  "movie-429617":{p:"phase3",t:36},
  "movie-634649":{p:"phase4",t:37},
  "movie-453395":{p:"phase4",t:38},
  "tv-88329":{p:"phase4",t:39},
  "tv-92749":{p:"phase4",t:40},
  "movie-505642":{p:"phase4",t:41},
  "tv-122226":{p:"phase5",t:42},
  "tv-92783":{p:"phase4",t:43},
  "tv-92782":{p:"phase4",t:44},
  "movie-616037":{p:"phase4",t:45},
  "movie-894205":{p:"phase4",t:46},
  "movie-774752":{p:"phase4",t:47},
  "movie-640146":{p:"phase5",t:48},
  "movie-447365":{p:"phase5",t:49},
  "tv-114472":{p:"phase5",t:50},
  "tv-849582":{p:"phase5",t:51},
  "movie-609681":{p:"phase5",t:52},
  "movie-533535":{p:"phase5",t:53},
  "tv-138501":{p:"phase5",t:54},
  "tv-138503":{p:"phase5",t:55},
  "tv-138505":{p:"phase6",t:56},
  "movie-822119":{p:"phase5",t:57},
  "tv-202555":{p:"phase5",t:58},
  "movie-986056":{p:"phase5",t:59},
  "tv-114471":{p:"phase5",t:60},
  "tv-198178":{p:"phase6",t:61},
  "movie-969681":{p:"phase6",t:62},
  "tv-213375":{p:"phase6",t:63},
  "movie-1003596":{p:"phase6",t:64},
  "movie-1003598":{p:"phase6",t:65}
};
function _getPhase(it){
  const m=_MCU_META[it.key];
  if(m)return m.p;
  if(it.studio&&/sony|columbia/i.test(it.studio)&&!/marvel studios/i.test(it.studio))return "other";
  if(it.releaseDate&&it.releaseDate>="2025-07-01")return "phase6";
  return "other";
}
function _getTimelineRank(it){
  const m=_MCU_META[it.key];
  return m?m.t:999;
}
const _EARTH_STORAGE_KEY="marvel_tracker_earth_v1";
const _EARTH_REALITY_INFO={
  "Earth-616":{name:"Dòng thời gian thiêng liêng MCU",desc:"Thực tại chính của Vũ trụ Điện ảnh Marvel (trong Marvel Studios gọi là Earth-616; trong hệ thống Marvel Comics/Official Handbook được đánh số Earth-199999 để phân biệt với Earth-616 của truyện tranh)."},
  "Earth-96283":{name:"Vũ trụ Người Nhện Sam Raimi",desc:"Thực tại của bộ ba phim Spider-Man (2002–2007) do Sam Raimi đạo diễn."},
  "Earth-10005":{name:"Vũ trụ X-Men & Deadpool (20th Century Fox)",desc:"Thực tại chính của loạt phim X-Men và Deadpool, được TVA xác nhận chính thức là Earth-10005 trong Deadpool & Wolverine."},
  "Earth-828":{name:"Vũ trụ Bộ Tứ Siêu Đẳng (First Steps)",desc:"Thực tại phong cách retro-futuristic thập niên 1960 của The Fantastic Four: First Steps (đánh số 828 để tri ân sinh nhật cố họa sĩ Jack Kirby 28/08)."},
  "Earth-838":{name:"Thực tại Illuminati",desc:"Thực tại thay thế nơi nhóm Illuminati tồn tại, được xác nhận trực tiếp trên màn ảnh trong Doctor Strange in the Multiverse of Madness."},
  "Earth-120703":{name:"Vũ trụ The Amazing Spider-Man (Sony)",desc:"Thực tại của loạt phim The Amazing Spider-Man do Marc Webb đạo diễn."},
  "Earth-688":{name:"Sony's Spider-Man Universe (SSU)",desc:"Thực tại của loạt phim Venom, Morbius, Madame Web và Kraven the Hunter (được ghi nhận là Earth-688 trong Spider-Man: Across the Spider-Verse)."},
  "Earth-1610B":{name:"Vũ trụ Spider-Verse (Miles Morales)",desc:"Thực tại của Miles Morales trong loạt phim hoạt hình Spider-Verse, được hiển thị chính thức là Earth-1610B trong Across the Spider-Verse."},
  "Earth-17315":{name:"Thực tại tương lai Logan",desc:"Thực tại tương lai phân nhánh riêng biệt của phim Logan (2017)."},
  "Earth-92131":{name:"Vũ trụ hoạt hình X-Men '97",desc:"Thực tại của loạt phim hoạt hình X-Men: The Animated Series và X-Men '97."}
};
function _normEarthCode(raw){
  if(raw===null||raw===undefined)return null;
  let s=String(raw).trim();
  if(!s||/^ch[uư]a\s*x[aá]c\s*[dđ][iị]nh$/i.test(s)||/^unknown$/i.test(s)||/^none$/i.test(s))return null;
  s=s.replace(/[\s_]+/g,"-").replace(/-+/g,"-");
  const m=/^(?:earth-?)?(\d+[a-z]*)$/i.exec(s);
  if(m)return"Earth-"+m[1].toUpperCase();
  const m2=/^earth-(.+)$/i.exec(s);
  if(m2)return"Earth-"+m2[1].trim().toUpperCase();
  return s;
}
function _normEarthObj(obj){
  if(!obj||typeof obj!=="object")return{primary:null,secondary:[],multiverse:!1,realityName:"",source:"Chưa xác định"};
  const primary=_normEarthCode(obj.primary);
  const secRaw=Array.isArray(obj.secondary)?obj.secondary:(typeof obj.secondary==="string"?obj.secondary.split(/[,;]+/):[]);
  const secSet=new Set();
  for(const x of secRaw){
    const c=_normEarthCode(x);
    if(c&&c!==primary)secSet.add(c);
  }
  return{
    primary,
    secondary:[...secSet],
    multiverse:Boolean(obj.multiverse),
    realityName:typeof obj.realityName==="string"?obj.realityName.trim():"",
    source:typeof obj.source==="string"&&obj.source.trim()?obj.source.trim():(primary?"Đã xác minh":"Chưa xác định")
  };
}
const _MCU616_SRC="Marvel Studios Official Timeline & xác nhận trong phim (Earth-616 MCU / Earth-199999 Comics Handbook)";
const _VERIFIED_EARTH_DB={
  // Sam Raimi Spider-Man Trilogy
  "movie-557":{primary:"Earth-96283",secondary:[],multiverse:!1,realityName:"Vũ trụ Người Nhện Sam Raimi",source:"Official Handbook of the Marvel Universe"},
  "movie-558":{primary:"Earth-96283",secondary:[],multiverse:!1,realityName:"Vũ trụ Người Nhện Sam Raimi",source:"Official Handbook of the Marvel Universe"},
  "movie-559":{primary:"Earth-96283",secondary:[],multiverse:!1,realityName:"Vũ trụ Người Nhện Sam Raimi",source:"Official Handbook of the Marvel Universe"},
  // MCU Main Sacred Timeline (Earth-616) — Multiverse / Branching titles explicitly flagged
  "movie-299534":{primary:"Earth-616",secondary:[],multiverse:!0,realityName:"Dòng thời gian thiêng liêng MCU (có các dòng thời gian phân nhánh)",source:_MCU616_SRC},
  "tv-84958":{primary:"Earth-616",secondary:[],multiverse:!0,realityName:"Nhánh thời gian tách từ Earth-616 & TVA (ngoài thời gian)",source:_MCU616_SRC},
  "tv-849582":{primary:"Earth-616",secondary:[],multiverse:!0,realityName:"TVA & các dòng thời gian phân nhánh Đa vũ trụ",source:_MCU616_SRC},
  "movie-634649":{primary:"Earth-616",secondary:[],multiverse:!0,realityName:"Dòng thời gian thiêng liêng MCU (giao thoa Đa vũ trụ)",source:_MCU616_SRC},
  "movie-453395":{primary:"Earth-616",secondary:["Earth-838"],multiverse:!0,realityName:"Earth-616 & Thực tại Illuminati (Earth-838)",source:"Xác nhận trực tiếp trong phim Doctor Strange in the Multiverse of Madness"},
  "movie-640146":{primary:"Earth-616",secondary:[],multiverse:!0,realityName:"Earth-616 & Lượng Tử Giới (chiều không gian phụ)",source:_MCU616_SRC},
  "movie-609681":{primary:"Earth-616",secondary:[],multiverse:!0,realityName:"Earth-616 (có vết rách sang thực tại thay thế)",source:_MCU616_SRC},
  "movie-533535":{primary:"Earth-10005",secondary:["Earth-616"],multiverse:!0,realityName:"Vũ trụ X-Men/Deadpool (Earth-10005), The Void & Earth-616",source:"Xác nhận trực tiếp bởi TVA trong phim Deadpool & Wolverine"},
  "movie-617126":{primary:"Earth-828",secondary:[],multiverse:!1,realityName:"Vũ trụ Bộ Tứ Siêu Đẳng (thập niên 1960 retro-futuristic)",source:"Xác nhận chính thức từ Marvel Studios (The Fantastic Four: First Steps)"},
  "movie-1003596":{primary:"Earth-616",secondary:[],multiverse:!0,realityName:"Sự kiện Đa vũ trụ MCU (sắp phát hành)",source:"Công bố chính thức Marvel Studios"},
  "movie-1003598":{primary:"Earth-616",secondary:[],multiverse:!0,realityName:"Sự kiện Đa vũ trụ MCU (sắp phát hành)",source:"Công bố chính thức Marvel Studios"},
  // Alternate animated / multiversal realities without an official on-screen Earth number
  "tv-91363":{primary:null,secondary:[],multiverse:!0,realityName:"Tuyển tập nhiều thực tại phân nhánh trong Đa vũ trụ",source:"Marvel Studios Animation (chưa có một mã Earth đơn lẻ)"},
  "tv-138503":{primary:null,secondary:[],multiverse:!0,realityName:"Thực tại phân nhánh thay thế (Marvel Animation)",source:"Marvel Studios Animation (chưa công bố mã số Earth chính thức)"},
  "tv-138505":{primary:null,secondary:[],multiverse:!0,realityName:"Thực tại nhánh tận thế zombie tách từ What If...?",source:"Marvel Studios Animation (chưa công bố mã số Earth chính thức)"},
  // Additional verified Marvel / Sony / Fox titles for auto-lookup when user adds new movies
  "movie-1930":{primary:"Earth-120703",secondary:[],multiverse:!1,realityName:"Vũ trụ The Amazing Spider-Man",source:"Official Handbook of the Marvel Universe"},
  "movie-102382":{primary:"Earth-120703",secondary:[],multiverse:!1,realityName:"Vũ trụ The Amazing Spider-Man",source:"Official Handbook of the Marvel Universe"},
  "movie-335983":{primary:"Earth-688",secondary:[],multiverse:!1,realityName:"Sony's Spider-Man Universe (SSU)",source:"Xác nhận trong Spider-Man: Across the Spider-Verse (Earth-688)"},
  "movie-580489":{primary:"Earth-688",secondary:[],multiverse:!0,realityName:"Sony's Spider-Man Universe (SSU)",source:"Xác nhận trong Spider-Man: Across the Spider-Verse (Earth-688)"},
  "movie-912649":{primary:"Earth-688",secondary:[],multiverse:!1,realityName:"Sony's Spider-Man Universe (SSU)",source:"Xác nhận trong Spider-Man: Across the Spider-Verse (Earth-688)"},
  "movie-526896":{primary:"Earth-688",secondary:[],multiverse:!0,realityName:"Sony's Spider-Man Universe (SSU)",source:"Xác nhận trong Spider-Man: Across the Spider-Verse (Earth-688)"},
  "movie-634492":{primary:"Earth-688",secondary:[],multiverse:!1,realityName:"Sony's Spider-Man Universe (SSU)",source:"Sony's Spider-Man Universe"},
  "movie-539972":{primary:"Earth-688",secondary:[],multiverse:!1,realityName:"Sony's Spider-Man Universe (SSU)",source:"Sony's Spider-Man Universe"},
  "movie-324857":{primary:"Earth-1610B",secondary:[],multiverse:!0,realityName:"Vũ trụ Spider-Verse (Miles Morales)",source:"Xác nhận trực tiếp trong Spider-Man: Across the Spider-Verse"},
  "movie-569094":{primary:"Earth-1610B",secondary:[],multiverse:!0,realityName:"Vũ trụ Spider-Verse (Đa vũ trụ Người Nhện)",source:"Xác nhận trực tiếp trong Spider-Man: Across the Spider-Verse"},
  "movie-263115":{primary:"Earth-17315",secondary:[],multiverse:!1,realityName:"Thực tại tương lai phân nhánh Logan",source:"Official Handbook of the Marvel Universe"},
  "movie-293660":{primary:"Earth-10005",secondary:[],multiverse:!1,realityName:"Vũ trụ X-Men & Deadpool (Fox)",source:"Xác nhận trong Deadpool & Wolverine"},
  "movie-383498":{primary:"Earth-10005",secondary:[],multiverse:!0,realityName:"Vũ trụ X-Men & Deadpool (Fox)",source:"Xác nhận trong Deadpool & Wolverine"},
  "movie-36657":{primary:"Earth-10005",secondary:[],multiverse:!1,realityName:"Vũ trụ X-Men (Fox)",source:"Official Handbook / Deadpool & Wolverine"},
  "movie-36658":{primary:"Earth-10005",secondary:[],multiverse:!1,realityName:"Vũ trụ X-Men (Fox)",source:"Official Handbook / Deadpool & Wolverine"},
  "movie-36668":{primary:"Earth-10005",secondary:[],multiverse:!1,realityName:"Vũ trụ X-Men (Fox)",source:"Official Handbook / Deadpool & Wolverine"},
  "movie-49538":{primary:"Earth-10005",secondary:[],multiverse:!1,realityName:"Vũ trụ X-Men (Fox)",source:"Official Handbook / Deadpool & Wolverine"},
  "movie-127585":{primary:"Earth-10005",secondary:[],multiverse:!0,realityName:"Vũ trụ X-Men (Fox — dòng thời gian sửa đổi)",source:"Official Handbook / Deadpool & Wolverine"},
  "movie-246655":{primary:"Earth-10005",secondary:[],multiverse:!1,realityName:"Vũ trụ X-Men (Fox)",source:"Official Handbook / Deadpool & Wolverine"},
  "movie-320288":{primary:"Earth-10005",secondary:[],multiverse:!1,realityName:"Vũ trụ X-Men (Fox)",source:"Official Handbook / Deadpool & Wolverine"},
  "movie-2080":{primary:"Earth-10005",secondary:[],multiverse:!1,realityName:"Vũ trụ X-Men (Fox)",source:"Official Handbook / Deadpool & Wolverine"},
  "movie-76170":{primary:"Earth-10005",secondary:[],multiverse:!1,realityName:"Vũ trụ X-Men (Fox)",source:"Official Handbook / Deadpool & Wolverine"},
  "tv-138502":{primary:"Earth-92131",secondary:[],multiverse:!1,realityName:"Vũ trụ hoạt hình X-Men '97",source:"Official Handbook of the Marvel Universe"}
};
const _DEFAULT_MCU_616_KEYS=new Set([
  "movie-1726","movie-1724","movie-10138","movie-10195","movie-1771","movie-24428",
  "movie-68721","movie-76338","movie-100402","movie-118340","movie-99861","movie-102899",
  "movie-271110","movie-284052","movie-283995","movie-315635","movie-284053","movie-284054",
  "movie-299536","movie-363088","movie-299537","movie-429617",
  "tv-85271","tv-88396","movie-497698","movie-566525","movie-524434","tv-88329",
  "tv-92749","tv-92782","movie-616037","tv-114478","tv-92783","movie-894205",
  "movie-505642","movie-774752","movie-447365","tv-114472","tv-122226","tv-138501",
  "movie-822119","tv-202555","movie-986056","tv-114471","tv-241388","tv-198178",
  "movie-969681","tv-213375"
]);
function _lookupVerifiedEarth(key){
  if(_VERIFIED_EARTH_DB[key])return _normEarthObj(_VERIFIED_EARTH_DB[key]);
  if(_DEFAULT_MCU_616_KEYS.has(key))return{primary:"Earth-616",secondary:[],multiverse:!1,realityName:"Dòng thời gian thiêng liêng MCU",source:_MCU616_SRC};
  return null;
}
function _resolveItemEarth(item,overrides){
  if(!item)return{primary:null,secondary:[],multiverse:!1,realityName:"",source:"Chưa xác định"};
  if(overrides&&overrides[item.key])return _normEarthObj(overrides[item.key]);
  if(item.earth&&typeof item.earth==="object")return _normEarthObj(item.earth);
  const ver=_lookupVerifiedEarth(item.key);
  if(ver)return ver;
  return{primary:null,secondary:[],multiverse:!1,realityName:"",source:"Chưa xác định"};
}
function _getItemEarthCodes(earthInfo){
  if(!earthInfo)return[];
  const out=[];
  if(earthInfo.primary)out.push(earthInfo.primary);
  if(Array.isArray(earthInfo.secondary)){
    for(const c of earthInfo.secondary){if(c&&!out.includes(c))out.push(c);}
  }
  return out;
}
function _loadEarthOverrides(){
  try{
    const x=JSON.parse(localStorage.getItem(_EARTH_STORAGE_KEY)||"{}");
    return x&&typeof x==="object"&&!Array.isArray(x)?x:{};
  }catch{return{}}
}
function d1({searchQuery:r,onSearchChange:a,mediaFilter:s,onMediaFilterChange:l,statusFilter:c,onStatusFilterChange:h,phaseFilter:_pf,onPhaseFilterChange:_spf,phaseProgress:_pp,earthFilter:_ef,onEarthFilterChange:_sef,earthOptions:_eOpts,sortBy:d,onSortChange:g,resultCount:v}){return C.jsxs("section",{className:"flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#1a1d24]/80 p-4",children:[C.jsxs("div",{className:"flex flex-col gap-3 sm:flex-row sm:items-center",children:[C.jsxs("div",{className:"relative flex-1",children:[C.jsx(__,{className:"pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"}),C.jsx("input",{type:"text",value:r,onChange:m=>a(m.target.value),placeholder:"Tìm kiếm tên phim tiếng Việt hoặc tiếng Anh (VD: Avengers, Spider-Man, Loki...)",className:"w-full rounded-xl border border-white/10 bg-[#0f1014] py-2.5 pl-10 pr-9 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-[#e62429] focus:ring-1 focus:ring-[#e62429]"}),r&&C.jsx("button",{type:"button",onClick:()=>a(""),"aria-label":"Xóa từ khóa tìm kiếm",className:"absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-zinc-400 hover:bg-white/10 hover:text-white",children:C.jsx(dy,{className:"h-3.5 w-3.5"})})]}),C.jsx("div",{className:"flex items-center gap-2",children:C.jsxs("div",{className:"relative flex items-center",children:[C.jsx(n_,{className:"pointer-events-none absolute left-3 h-3.5 w-3.5 text-zinc-400"}),C.jsxs("select",{value:d,onChange:m=>g(m.target.value),"aria-label":"Sắp xếp phim",className:"w-full cursor-pointer appearance-none rounded-xl border border-white/10 bg-[#0f1014] py-2.5 pl-9 pr-8 text-xs font-medium text-zinc-200 outline-none transition hover:border-white/20 focus:border-[#e62429] sm:w-auto sm:text-sm",children:[C.jsx("option",{value:"release_asc",children:"Thứ tự ra rạp: Cũ → Mới"}),C.jsx("option",{value:"timeline_asc",children:"Thứ tự cốt truyện (Timeline MCU)"}),C.jsx("option",{value:"release_desc",children:"Thứ tự ra rạp: Mới → Cũ"})]})]})})]}),C.jsxs("div",{className:"flex flex-col gap-3 pt-1 lg:flex-row lg:items-center lg:justify-between",children:[C.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[C.jsx("span",{className:"mr-1 text-xs font-medium text-zinc-500",children:"Loại:"}),C.jsx("div",{className:"flex flex-wrap gap-1.5",children:c1.map(m=>{const p=s===m.value;return C.jsx("button",{type:"button",onClick:()=>l(m.value),className:`rounded-full px-3 py-1.5 text-xs font-semibold transition ${p?"bg-[#e62429] text-white shadow-sm shadow-[#e62429]/30":"bg-[#0f1014] text-zinc-400 ring-1 ring-white/10 hover:text-white"}`,children:m.label},m.value)})})]}),C.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 lg:justify-end",children:[C.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[C.jsx("span",{className:"mr-1 text-xs font-medium text-zinc-500",children:"Trạng thái:"}),h1.map(m=>{const p=c===m.value;return C.jsx("button",{type:"button",onClick:()=>h(m.value),className:`rounded-full px-3 py-1.5 text-xs font-semibold transition ${p?"bg-white text-[#0f1014]":"bg-[#0f1014] text-zinc-400 ring-1 ring-white/10 hover:text-white"}`,children:m.label},m.value)})]}),C.jsxs("span",{className:"text-xs text-zinc-500 lg:ml-2",children:[C.jsx("strong",{className:"text-zinc-300",children:v})," kết quả"]})]})]}),C.jsxs("div",{style:{borderTop:"1px solid rgba(255,255,255,0.06)",paddingTop:"0.75rem"},className:"flex flex-wrap items-center justify-between gap-2",children:[C.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[C.jsx("span",{className:"mr-1 text-xs font-medium text-zinc-500",children:"Kỷ nguyên:"}),_PHASE_TABS.map(m=>{const p=_pf===m.value;return C.jsx("button",{type:"button",onClick:()=>_spf(m.value),className:`rounded-full px-3 py-1.5 text-xs font-semibold transition ${p?"bg-[#e62429] text-white shadow-sm shadow-[#e62429]/30":"bg-[#0f1014] text-zinc-400 ring-1 ring-white/10 hover:text-white"}`,children:m.label},m.value)})]}),_pf!=="all"&&_pp&&C.jsxs("span",{className:"text-xs font-semibold text-emerald-400",children:["Đã xem ",_pp.watched," / ",_pp.released," phim"]})]}),Array.isArray(_eOpts)&&_eOpts.length>0&&C.jsxs("div",{style:{borderTop:"1px solid rgba(255,255,255,0.06)",paddingTop:"0.75rem"},className:"flex flex-wrap items-center gap-1.5","data-earth-filter":"true",children:[C.jsx("span",{className:"mr-1 text-xs font-medium text-zinc-500",children:"Earth:"}),_eOpts.map(m=>{const p=_ef===m.value;const isMulti=m.value==="__multiverse__";return C.jsxs("button",{type:"button",onClick:()=>_sef(m.value),"data-earth-opt":m.value,style:p?{background:isMulti?"#9333ea":"#0284c7",color:"#fff",boxShadow:isMulti?"0 2px 10px rgba(147,51,234,0.35)":"0 2px 10px rgba(2,132,199,0.35)"}:undefined,className:`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold transition ${p?"":"bg-[#0f1014] text-zinc-300 ring-1 ring-white/10 hover:text-white"}`,children:[C.jsx("span",{children:m.label}),C.jsx("span",{style:{opacity:p?0.88:0.6},className:"text-[10px]",children:`(${m.count})`})]},m.value)})]})]})}function f1({item:r,record:a,onSelect:s,onToggleWatched:l,onSelectEarth:_ose}){const[c,h]=ve.useState(!1),d=!!(a!=null&&a.is_watched),g=r.status==="upcoming",v=c?null:vy(r.posterPath,"w500"),m=r.releaseDate?r.releaseDate.slice(0,4):"TBA",_ei=r.earthInfo||{primary:null,secondary:[],multiverse:!1},_eLabel=_ei.primary||"Chưa xác định",_eFilterVal=_ei.primary||"__unknown__";return C.jsxs("article",{onClick:()=>s(r),className:`group relative flex cursor-pointer flex-col overflow-hidden rounded-xl bg-[#1a1d24] transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${d?"ring-2 ring-emerald-500/80 shadow-lg shadow-emerald-500/10":"ring-1 ring-white/10 hover:ring-white/25"}`,children:[C.jsxs("div",{className:"relative aspect-[2/3] w-full overflow-hidden bg-[#0f1014]",children:[v?C.jsx("img",{src:v,alt:r.title,loading:"lazy",onError:()=>h(!0),className:"h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"}):C.jsxs("div",{className:"flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-b from-[#232732] to-[#0f1014] p-4 text-center",children:[r.mediaType==="movie"?C.jsx(os,{className:"h-10 w-10 text-zinc-600"}):C.jsx(us,{className:"h-10 w-10 text-zinc-600"}),C.jsx("span",{className:"line-clamp-3 text-xs font-semibold text-zinc-400",children:r.title})]}),C.jsx("div",{className:"pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/90 via-black/40 to-transparent"}),C.jsxs("div",{className:"absolute left-2 top-2 flex flex-col items-start gap-1.5",children:[C.jsxs("span",{className:"inline-flex items-center gap-1 rounded-md bg-black/75 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-zinc-200 backdrop-blur-sm",children:[r.mediaType==="movie"?C.jsx(os,{className:"h-2.5 w-2.5 text-[#e62429]"}):C.jsx(us,{className:"h-2.5 w-2.5 text-sky-400"}),py(r.mediaType)]}),g&&C.jsxs("span",{className:"inline-flex items-center gap-1 rounded-md bg-[#e62429] px-2 py-0.5 text-[10px] font-bold text-white shadow-md",children:[C.jsx(Rh,{className:"h-2.5 w-2.5"}),r.daysUntilRelease!==null?`Còn ${r.daysUntilRelease} ngày`:"Sắp ra mắt"]})]}),!g&&C.jsx("button",{type:"button",onClick:p=>{p.stopPropagation(),l(r)},title:d?"Bỏ đánh dấu đã xem":"Đánh dấu đã xem","aria-label":d?`Bỏ đánh dấu đã xem ${r.title}`:`Đánh dấu đã xem ${r.title}`,className:`absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full border transition-all active:scale-90 ${d?"border-emerald-400 bg-emerald-500 text-white shadow-lg shadow-emerald-500/40":"border-white/30 bg-black/65 text-zinc-200 backdrop-blur-sm hover:border-[#e62429] hover:bg-[#e62429] hover:text-white"}`,children:C.jsx(hy,{className:`h-4 w-4 ${d?"stroke-[3]":"stroke-[2.25]"}`})}),(a==null?void 0:a.notes)&&C.jsx("div",{className:"absolute bottom-2 right-2",children:C.jsx("span",{title:"Có ghi chú cá nhân",className:"inline-flex items-center rounded-md bg-black/75 p-1 text-zinc-200 backdrop-blur-sm",children:C.jsx(d_,{className:"h-3 w-3 text-sky-400"})})})]}),C.jsxs("div",{className:"flex flex-1 flex-col justify-between gap-1.5 p-3",children:[C.jsxs("div",{children:[C.jsx("h3",{title:r.originalTitle,className:"line-clamp-2 text-sm font-bold leading-snug text-white transition-colors group-hover:text-[#ff4b50]",children:r.originalTitle}),r.title!==r.originalTitle&&C.jsx("p",{className:"mt-0.5 line-clamp-1 text-[11px] text-zinc-400",children:r.title}),C.jsxs("div",{className:"mt-1.5 flex flex-wrap items-center gap-1",children:[C.jsx("button",{type:"button",onClick:p=>{p.stopPropagation(),_ose&&_ose(_eFilterVal)},title:`Lọc nhanh phim thuộc ${_eLabel}`,"data-card-earth":_eFilterVal,style:_ei.primary?{background:"rgba(14,165,233,0.14)",color:"#7dd3fc",border:"1px solid rgba(56,189,248,0.32)"}:{background:"rgba(255,255,255,0.06)",color:"#a1a1aa",border:"1px solid rgba(255,255,255,0.12)"},className:"max-w-full truncate rounded px-1.5 py-0.5 text-[10px] font-semibold transition hover:opacity-90",children:_eLabel}),_ei.multiverse&&C.jsx("button",{type:"button",onClick:p=>{p.stopPropagation(),_ose&&_ose("__multiverse__")},title:"Lọc nhanh phim Đa vũ trụ",style:{background:"rgba(168,85,247,0.16)",color:"#d8b4fe",border:"1px solid rgba(192,132,252,0.35)"},className:"rounded px-1.5 py-0.5 text-[10px] font-semibold transition hover:opacity-90",children:"Đa vũ trụ"})]})]}),C.jsxs("div",{className:"mt-1 flex items-center justify-between text-[11px]",children:[C.jsx("span",{className:g?"font-semibold text-[#f5c518]":"text-zinc-400",children:g?yy(r.releaseDate):m}),d&&C.jsx("span",{className:"font-semibold text-emerald-400",children:"Đã xem"})]})]})]})}
const _MCU_PREREQS={
  "movie-24428":["movie-1726","movie-1724","movie-10138","movie-10195","movie-1771"],
  "movie-99861":["movie-24428","movie-68721","movie-100402"],
  "movie-271110":["movie-100402","movie-99861","movie-102899"],
  "movie-315635":["movie-271110"],
  "movie-284053":["movie-76338","movie-99861","movie-284052"],
  "movie-284054":["movie-271110"],
  "movie-299536":["movie-271110","movie-284052","movie-283995","movie-284053","movie-284054"],
  "movie-363088":["movie-102899","movie-271110"],
  "movie-299534":["movie-299536","movie-363088","movie-299537"],
  "movie-429617":["movie-315635","movie-299534"],
  "tv-85271":["movie-99861","movie-299536","movie-299534"],
  "tv-88396":["movie-100402","movie-271110","movie-299534"],
  "tv-84958":["movie-24428","movie-299534"],
  "tv-88329":["movie-299534","movie-497698"],
  "movie-634649":["movie-557","movie-558","movie-559","movie-315635","movie-429617","movie-284052"],
  "movie-453395":["movie-284052","tv-85271","movie-634649"],
  "movie-616037":["movie-284053","movie-299534"],
  "movie-505642":["movie-284054","movie-299534"],
  "movie-640146":["movie-363088","movie-299534","tv-84958"],
  "movie-447365":["movie-283995","movie-299534","movie-774752"],
  "tv-114472":["movie-299537","movie-429617"],
  "tv-849582":["tv-84958","movie-640146"],
  "movie-609681":["movie-299537","tv-85271","tv-92782"],
  "tv-122226":["tv-88329"],
  "movie-533535":["tv-84958","tv-849582"],
  "tv-138501":["tv-85271","movie-453395"],
  "movie-822119":["movie-1724","tv-88396","movie-524434"],
  "tv-202555":["tv-88329","tv-122226","movie-634649"],
  "movie-986056":["movie-497698","tv-88396","movie-363088","movie-822119"],
  "tv-114471":["movie-505642"],
  "movie-969681":["movie-634649","tv-202555"],
  "tv-213375":["tv-85271","tv-138501"],
  "movie-1003596":["tv-849582","movie-533535","movie-822119","movie-986056","movie-617126","movie-969681"],
  "movie-1003598":["movie-1003596","movie-453395","tv-849582"]
};
function g1({item:r,record:a,onClose:s,onSave:l,onDelete:_od,allItems:_allIt,watchedMap:_wMap,onJump:_onJump,onSaveEarth:_ose,onFilterEarth:_ofe,knownEarths:_kEarths}){const[c,h]=ve.useState(!1),[d,g]=ve.useState(""),[v,m]=ve.useState(!1),[p,b]=ve.useState(!1),[_edE,_setEdE]=ve.useState(!1),[_ePrim,_setEPrim]=ve.useState(""),[_eSec,_setESec]=ve.useState(""),[_eMulti,_setEMulti]=ve.useState(!1),[_eSaved,_setESaved]=ve.useState(!1);if(ve.useEffect(()=>{if(r){h(!!(a!=null&&a.is_watched)),g((a==null?void 0:a.notes)??""),b(!1),_setEdE(!1),_setESaved(!1);const ei=r.earthInfo||{primary:null,secondary:[],multiverse:!1};_setEPrim(ei.primary||"");_setESec((ei.secondary||[]).join(", "));_setEMulti(Boolean(ei.multiverse));}},[r,a]),ve.useEffect(()=>{if(!r)return;const D=L=>{L.key==="Escape"&&s()};return window.addEventListener("keydown",D),()=>window.removeEventListener("keydown",D)},[r,s]),!r)return null;const w=r.status==="upcoming",T=R_(r.backdropPath,"w1280"),j=vy(r.posterPath,"w500"),_ei=r.earthInfo||{primary:null,secondary:[],multiverse:!1,realityName:"",source:"Chưa xác định"},_eMeta=_ei.primary?_EARTH_REALITY_INFO[_ei.primary]:null,_saveEarthNow=()=>{if(!_ose)return;const normP=_normEarthCode(_ePrim);const normSec=_eSec.split(/[,;]+/).map(x=>_normEarthCode(x)).filter(x=>x&&x!==normP);const uniqSec=[...new Set(normSec)];const nextObj={primary:normP,secondary:uniqSec,multiverse:Boolean(_eMulti),realityName:(normP&&_EARTH_REALITY_INFO[normP]?.name)||_ei.realityName||"",source:"Chỉnh sửa thủ công bởi người dùng"};_ose(r.key,nextObj);_setEdE(!1);_setESaved(!0);setTimeout(()=>_setESaved(!1),2000);},U=async()=>{m(!0);try{await l(r,{is_watched:w?!1:c,rating:null,notes:d}),b(!0),setTimeout(()=>b(!1),2e3)}finally{m(!1)}};return C.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6",onClick:s,role:"dialog","aria-modal":"true","aria-label":r.title,children:C.jsxs("div",{onClick:D=>D.stopPropagation(),className:"relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/10 bg-[#1a1d24] shadow-2xl",children:[C.jsx("button",{type:"button",onClick:s,"aria-label":"Đóng chi tiết phim",className:"absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-zinc-200 backdrop-blur-sm transition hover:bg-[#e62429] hover:text-white",children:C.jsx(dy,{className:"h-5 w-5"})}),C.jsxs("div",{className:"relative h-44 w-full overflow-hidden bg-[#0f1014] sm:h-56",children:[T?C.jsx("img",{src:T,alt:"",className:"h-full w-full object-cover opacity-60"}):C.jsx("div",{className:"h-full w-full bg-gradient-to-br from-[#e62429]/25 via-[#1a1d24] to-[#0f1014]"}),C.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-[#1a1d24] via-[#1a1d24]/50 to-transparent"})]}),C.jsxs("div",{className:"relative -mt-24 px-5 pb-6 sm:-mt-28 sm:px-7 sm:pb-7",children:[C.jsxs("div",{className:"flex flex-col gap-5 sm:flex-row",children:[C.jsx("div",{className:"mx-auto w-36 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-[#0f1014] shadow-2xl sm:mx-0 sm:w-44",children:C.jsx("div",{className:"aspect-[2/3]",children:j?C.jsx("img",{src:j,alt:r.title,className:"h-full w-full object-cover"}):C.jsx("div",{className:"flex h-full w-full items-center justify-center text-zinc-600",children:r.mediaType==="movie"?C.jsx(os,{className:"h-12 w-12"}):C.jsx(us,{className:"h-12 w-12"})})})}),C.jsxs("div",{className:"flex flex-1 flex-col justify-end pt-1",children:[C.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[C.jsxs("span",{className:"inline-flex items-center gap-1 rounded-md bg-white/10 px-2.5 py-1 text-xs font-semibold text-zinc-200",children:[r.mediaType==="movie"?C.jsx(os,{className:"h-3.5 w-3.5 text-[#e62429]"}):C.jsx(us,{className:"h-3.5 w-3.5 text-sky-400"}),py(r.mediaType)]}),w?C.jsxs("span",{className:"inline-flex items-center gap-1 rounded-md bg-[#e62429] px-2.5 py-1 text-xs font-bold text-white",children:[C.jsx(Rh,{className:"h-3.5 w-3.5"}),r.daysUntilRelease!==null?`Sắp ra mắt · Còn ${r.daysUntilRelease} ngày`:"Sắp ra mắt"]}):C.jsx("span",{className:"inline-flex items-center gap-1 rounded-md bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-400",children:"Đã phát hành"})]}),C.jsx("h2",{className:"mt-2.5 text-2xl font-extrabold leading-tight text-white sm:text-3xl",children:r.originalTitle}),r.title!==r.originalTitle&&C.jsx("p",{className:"mt-1 text-sm text-zinc-400",children:r.title}),C.jsx("div",{className:"mt-3 flex flex-wrap items-center gap-4 text-sm text-zinc-300",children:C.jsxs("span",{className:"inline-flex items-center gap-1.5",children:[C.jsx(r_,{className:"h-4 w-4 text-zinc-400"}),yy(r.releaseDate)]})})]})]}),C.jsxs("div",{className:"mt-5",children:[C.jsx("h3",{className:"text-xs font-bold uppercase tracking-wider text-zinc-400",children:"Tóm tắt nội dung"}),C.jsx("p",{className:"mt-2 text-sm leading-relaxed text-zinc-300",children:r.overview||"Chưa có mô tả chi tiết cho tựa phim này."})]}),C.jsxs("div",{className:"mt-5 rounded-xl border border-white/10 bg-[#0f1014]/75 p-4","data-universe-info":"true",children:[C.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[C.jsx("h3",{className:"text-xs font-bold uppercase tracking-wider text-sky-400",children:"🌌 Thông tin vũ trụ"}),C.jsxs("div",{className:"flex items-center gap-2",children:[_eSaved&&C.jsx("span",{className:"text-[11px] font-semibold text-emerald-400",children:"✓ Đã lưu Earth"}),_ose&&C.jsx("button",{type:"button",onClick:()=>_setEdE(x=>!x),className:"rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-zinc-200 transition hover:border-sky-400 hover:text-white",children:_edE?"Hủy chỉnh sửa":"Chỉnh sửa Earth"})]})]}),!_edE?C.jsxs("div",{className:"mt-3 space-y-2 text-xs text-zinc-300",children:[C.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[C.jsx("span",{className:"text-zinc-400",children:"Earth chính:"}),C.jsx("button",{type:"button",onClick:()=>{if(_ofe){_ofe(_ei.primary||"__unknown__");s();}},className:`rounded-md px-2 py-0.5 font-bold transition ${_ei.primary?"bg-sky-500/20 text-sky-300 ring-1 ring-sky-400/40 hover:bg-sky-500/35":"bg-zinc-700/50 text-zinc-300 ring-1 ring-white/15"}`,children:_ei.primary||"Chưa xác định"}),_ei.multiverse&&C.jsx("button",{type:"button",onClick:()=>{if(_ofe){_ofe("__multiverse__");s();}},className:"rounded-md bg-purple-500/20 px-2 py-0.5 font-bold text-purple-300 ring-1 ring-purple-400/40 hover:bg-purple-500/35",children:"Đa vũ trụ"})]}),_ei.secondary&&_ei.secondary.length>0&&C.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[C.jsx("span",{className:"text-zinc-400",children:"Earth liên quan:"}),_ei.secondary.map(sc=>C.jsx("button",{type:"button",onClick:()=>{if(_ofe){_ofe(sc);s();}},className:"rounded-md bg-white/10 px-2 py-0.5 font-semibold text-sky-200 hover:bg-sky-500/25",children:sc},sc))]}),C.jsxs("p",{children:[C.jsx("span",{className:"text-zinc-400",children:"Trạng thái đa vũ trụ: "}),C.jsx("strong",{className:"text-zinc-100",children:_ei.multiverse?"Có (liên quan đa vũ trụ / dòng thời gian phân nhánh)":"Không"})]}),(_ei.realityName||_eMeta)&&C.jsxs("p",{children:[C.jsx("span",{className:"text-zinc-400",children:"Thực tại: "}),C.jsx("span",{className:"text-zinc-200",children:_ei.realityName||_eMeta?.name}),_eMeta?.desc&&C.jsx("span",{className:"block mt-0.5 text-[11px] text-zinc-400",children:_eMeta.desc})]}),C.jsxs("p",{className:"text-[11px] text-zinc-400",children:[C.jsx("span",{className:"font-semibold text-zinc-300",children:"Nguồn xác minh: "}),_ei.source||"Chưa xác định"]})]}):C.jsxs("div",{className:"mt-3 space-y-3 text-xs",children:[C.jsxs("div",{className:"grid grid-cols-1 gap-2.5 sm:grid-cols-2",children:[C.jsxs("div",{children:[C.jsx("label",{className:"mb-1 block text-[11px] font-semibold text-zinc-400",children:"Earth chính (trống = Chưa xác định)"}),C.jsxs("div",{className:"flex gap-1.5",children:[C.jsx("input",{type:"text",list:"known-earths-dl",value:_ePrim,onChange:D=>_setEPrim(D.target.value),placeholder:"VD: Earth-616, Earth-828, Earth-1610B",className:"w-full rounded-lg border border-white/15 bg-[#1a1d24] px-2.5 py-1.5 text-xs text-white placeholder-zinc-500 outline-none focus:border-sky-400"}),C.jsx("button",{type:"button",onClick:()=>_setEPrim(""),title:"Đặt về Chưa xác định",className:"shrink-0 rounded-lg border border-white/15 bg-white/5 px-2 py-1 text-[10px] font-semibold text-zinc-300 hover:bg-white/15",children:"Chưa rõ"})]}),C.jsx("datalist",{id:"known-earths-dl",children:(_kEarths||[]).map(ke=>C.jsx("option",{value:ke},ke))})]}),C.jsxs("div",{children:[C.jsx("label",{className:"mb-1 block text-[11px] font-semibold text-zinc-400",children:"Earth phụ (cách nhau bởi dấu phẩy)"}),C.jsx("input",{type:"text",value:_eSec,onChange:D=>_setESec(D.target.value),placeholder:"VD: Earth-838, Earth-616",className:"w-full rounded-lg border border-white/15 bg-[#1a1d24] px-2.5 py-1.5 text-xs text-white placeholder-zinc-500 outline-none focus:border-sky-400"})]})]}),C.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[C.jsxs("label",{className:"inline-flex cursor-pointer items-center gap-2 text-xs text-zinc-200",children:[C.jsx("input",{type:"checkbox",checked:_eMulti,onChange:D=>_setEMulti(D.target.checked),className:"h-3.5 w-3.5 accent-purple-500"}),C.jsx("span",{children:"Phim thuộc nhóm Đa vũ trụ"})]}),C.jsx("button",{type:"button",onClick:_saveEarthNow,style:{background:"#0284c7",color:"#fff"},className:"rounded-lg px-3.5 py-1.5 text-xs font-bold transition hover:opacity-90",children:"Lưu Earth"})]})]})]}),(_MCU_PREREQS[r.key]&&_allIt&&(()=>{
  const _map=new Map(_allIt.map(x=>[x.key,x]));
  const _pre=_MCU_PREREQS[r.key].map(k=>_map.get(k)).filter(Boolean);
  if(!_pre.length)return null;
  return C.jsxs("div",{className:"mt-5",children:[
    C.jsx("h3",{className:"text-xs font-bold uppercase tracking-wider text-zinc-400",children:"🔗 Nên xem trước để hiểu trọn cốt truyện"}),
    C.jsx("div",{className:"mt-2 flex flex-wrap gap-2",children:_pre.map(it=>{
      const done=Boolean(_wMap&&_wMap[it.key]?.is_watched);
      return C.jsxs("button",{
        key:it.key,type:"button",onClick:()=>_onJump&&_onJump(it),
        style:{
          border:done?"1px solid rgba(16,185,129,0.45)":"1px solid rgba(255,255,255,0.12)",
          background:done?"rgba(16,185,129,0.12)":"rgba(255,255,255,0.04)"
        },
        className:"inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-zinc-100 transition hover:border-[#e62429] hover:text-white",
        children:[
          C.jsx("span",{className:done?"text-emerald-400":"text-zinc-500",children:done?"✓":"○"}),
          C.jsx("span",{children:it.originalTitle})
        ]
      });
    })})
  ]});
})()),C.jsxs("div",{className:"mt-6 rounded-xl border border-white/10 bg-[#0f1014]/80 p-4 sm:p-5",children:[C.jsx("h3",{className:"text-xs font-bold uppercase tracking-wider text-zinc-400",children:"Trạng thái & Ghi chú"}),w?C.jsx("p",{className:"mt-3 rounded-lg border border-[#f5c518]/20 bg-[#f5c518]/10 px-3.5 py-2.5 text-xs text-[#f5c518]",children:"Phim này chưa phát hành. Bạn có thể lưu ghi chú trước, nút đánh dấu Đã xem sẽ tự mở khi phim ra mắt."}):C.jsx("div",{className:"mt-4",children:C.jsxs("button",{type:"button",onClick:()=>h(D=>!D),className:`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition active:scale-[0.98] ${c?"bg-emerald-500 text-white shadow-lg shadow-emerald-500/25 hover:bg-emerald-600":"border border-white/15 bg-[#1a1d24] text-zinc-200 hover:border-[#e62429] hover:bg-[#e62429] hover:text-white"}`,children:[C.jsx(Ch,{className:"h-4 w-4"}),c?"Đã xem phim này":"Đánh dấu đã xem"]})}),C.jsxs("div",{className:"mt-4",children:[C.jsx("label",{htmlFor:"movie-notes",className:"block text-xs font-medium text-zinc-400",children:"Ghi chú cá nhân"}),C.jsx("textarea",{id:"movie-notes",rows:3,value:d,onChange:D=>g(D.target.value),placeholder:'Ví dụ: "Xem ở rạp IMAX ngày...", "Đoạn after-credit cực hay!"',className:"mt-1.5 w-full resize-none rounded-xl border border-white/10 bg-[#1a1d24] p-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-[#e62429] focus:ring-1 focus:ring-[#e62429]"})]}),C.jsxs("div",{className:"mt-4 flex flex-wrap items-center justify-between gap-3",children:[_od&&C.jsxs("button",{type:"button",onClick:()=>_od(r),className:"inline-flex items-center gap-1.5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-xs font-semibold text-red-400 transition hover:bg-red-500 hover:text-white",children:[C.jsx(dy,{className:"h-4 w-4"}),"Xóa khỏi danh sách"]}),C.jsxs("div",{className:"ml-auto flex items-center gap-3",children:[p&&C.jsxs("span",{className:"inline-flex items-center gap-1 text-xs font-semibold text-emerald-400",children:[C.jsx(hy,{className:"h-4 w-4"}),"Đã lưu thay đổi!"]}),C.jsxs("button",{type:"button",onClick:U,disabled:v,className:"inline-flex items-center gap-2 rounded-xl bg-[#e62429] px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-[#e62429]/25 transition hover:bg-[#ff2f35] disabled:opacity-50",children:[C.jsx(p_,{className:"h-4 w-4"}),v?"Đang lưu...":"Lưu thông tin"]})]})]})]})]})]})})}function v1(){return C.jsx("div",{className:"grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5",children:Array.from({length:15}).map((r,a)=>C.jsxs("div",{className:"overflow-hidden rounded-xl border border-white/5 bg-[#1a1d24]",children:[C.jsx("div",{className:"aspect-[2/3] w-full animate-pulse bg-white/5"}),C.jsxs("div",{className:"space-y-2 p-3",children:[C.jsx("div",{className:"h-4 w-4/5 animate-pulse rounded bg-white/10"}),C.jsx("div",{className:"h-3 w-1/2 animate-pulse rounded bg-white/5"})]})]},a))})}function gh(r){return r.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")}
function _AddModal({open:o,onClose:cl,onAdd:ad,existingKeys:ex,knownEarths:_kEarths}){
  const [q,sq]=ve.useState(""),[res,sres]=ve.useState([]),[ld,sld]=ve.useState(!1),[err,serr]=ve.useState(null),[eDrafts,setEDrafts]=ve.useState({});
  ve.useEffect(()=>{if(!o)return;const hk=e=>{if(e.key==="Escape")cl()};window.addEventListener("keydown",hk);return()=>window.removeEventListener("keydown",hk)},[o,cl]);
  if(!o)return null;
  const isMarvelOrSony=det=>{
    const cos=[...(det?.production_companies||[]),...(det?.networks||[])];
    const allowedIds=new Set([420,7505,19551,38679,13252,5,34,2188,53462,14439]);
    return cos.some(c=>allowedIds.has(c.id)||/marvel|sony|columbia pictures/i.test(c.name||""));
  };
  const doSearch=async e=>{
    e&&e.preventDefault();
    const term=q.trim();
    if(!term)return;
    sld(!0);serr(null);
    try{
      const key=gy();
      const [rVi,rEn]=await Promise.all([
        fetch(`https://api.themoviedb.org/3/search/multi?api_key=${key}&language=vi-VN&include_adult=false&query=${encodeURIComponent(term)}`).then(r=>r.json()),
        fetch(`https://api.themoviedb.org/3/search/multi?api_key=${key}&language=en-US&include_adult=false&query=${encodeURIComponent(term)}`).then(r=>r.json())
      ]);
      const enMap=new Map((rEn.results||[]).filter(x=>x.media_type==="movie"||x.media_type==="tv").map(x=>[`${x.media_type}-${x.id}`,x]));
      const viList=(rVi.results||[]).filter(x=>x.media_type==="movie"||x.media_type==="tv").slice(0,15);
      const checked=await Promise.all(viList.map(async vi=>{
        try{
          const det=await fetch(`https://api.themoviedb.org/3/${vi.media_type}/${vi.id}?api_key=${key}&language=en-US`).then(r=>r.json());
          if(!isMarvelOrSony(det))return null;
          const k=`${vi.media_type}-${vi.id}`,en=enMap.get(k);
          const mt=vi.media_type;
          const releaseDate=((mt==="movie"?(vi.release_date||en?.release_date||det.release_date):(vi.first_air_date||en?.first_air_date||det.first_air_date))||"").trim()||null;
          const title=((mt==="movie"?(vi.title||en?.title):(vi.name||en?.name))||"").trim()||"Chưa rõ tên";
          const originalTitle=((mt==="movie"?(en?.title||det.title||vi.original_title):(en?.name||det.name||vi.original_name))||title).trim();
          const overview=((vi.overview||"").trim()||(en?.overview||"").trim()||(det.overview||"").trim()||"");
          const {status,daysUntilRelease}=my(releaseDate);
          const studio=(det.production_companies||[]).find(c=>/marvel/i.test(c.name||""))?.name||(det.production_companies||[]).find(c=>/sony|columbia/i.test(c.name||""))?.name||"Marvel / Sony";
          const _verE=_lookupVerifiedEarth(po(mt,vi.id));
          return{
            key:po(mt,vi.id),tmdbId:vi.id,mediaType:mt,title,originalTitle,overview,studio,
            posterPath:vi.poster_path??en?.poster_path??det.poster_path??null,
            backdropPath:vi.backdrop_path??en?.backdrop_path??det.backdrop_path??null,
            releaseDate,voteAverage:Number((vi.vote_average??0).toFixed(1)),
            voteCount:vi.vote_count??0,popularity:vi.popularity??50,status,daysUntilRelease,
            earth:_verE||{primary:null,secondary:[],multiverse:!1,realityName:"",source:"Chưa xác định"}
          };
        }catch{return null}
      }));
      const filtered=checked.filter(Boolean);
      sres(filtered);
      if(filtered.length===0)serr("Không tìm thấy phim nào của Marvel hoặc Sony khớp với từ khóa này.");
    }catch{
      serr("Lỗi kết nối TMDB. Vui lòng thử lại.");
    }finally{sld(!1)}
  };
  return C.jsx("div",{
    className:"fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm",
    onClick:cl,role:"dialog","aria-modal":"true","aria-label":"Thêm phim mới",
    children:C.jsxs("div",{
      onClick:e=>e.stopPropagation(),
      style:{width:"100%",maxWidth:"42rem",maxHeight:"82vh",display:"flex",flexDirection:"column"},
      className:"relative overflow-hidden rounded-2xl border border-white/10 bg-[#1a1d24] shadow-2xl",
      children:[
        C.jsxs("div",{style:{flexShrink:0},className:"flex items-center justify-between border-b border-white/10 px-5 py-4",children:[
          C.jsxs("div",{children:[
            C.jsx("h2",{className:"text-lg font-extrabold text-white",children:"Thêm phim Marvel / Sony"}),
            C.jsx("p",{className:"text-xs text-zinc-400",children:"Chỉ cần nhập tên phim — tự động lọc phim Marvel & Sony và điền đủ thông tin"})
          ]}),
          C.jsx("button",{type:"button",onClick:cl,ariaLabel:"Đóng",className:"rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white",children:C.jsx(dy,{className:"h-5 w-5"})})
        ]}),
        C.jsxs("form",{onSubmit:doSearch,style:{flexShrink:0},className:"flex gap-2 border-b border-white/10 p-4",children:[
          C.jsx("input",{
            type:"text",autoFocus:!0,value:q,onChange:e=>sq(e.target.value),
            placeholder:"Nhập tên phim (VD: Venom, Logan, Spider-Man, X-Men, Deadpool...)",
            className:"flex-1 rounded-xl border border-white/10 bg-[#0f1014] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-[#e62429]"
          }),
          C.jsx("button",{
            type:"submit",disabled:ld||!q.trim(),
            className:"rounded-xl bg-[#e62429] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#ff2f35] disabled:opacity-50",
            children:ld?"Đang tìm...":"Tìm phim"
          })
        ]}),
        C.jsxs("div",{style:{flex:1,minHeight:0,overflowY:"auto"},className:"space-y-2.5 p-4",children:[
          err&&C.jsx("p",{className:"py-6 text-center text-sm text-zinc-400",children:err}),
          !ld&&!err&&res.length===0&&C.jsx("p",{className:"py-8 text-center text-xs text-zinc-500",children:"Gõ tên phim Marvel hoặc Sony (VD: Venom, The Amazing Spider-Man, Logan...) rồi bấm Tìm phim."}),
          res.map(it=>{
            const has=ex.has(it.key),pUrl=vy(it.posterPath,"w342"),yr=it.releaseDate?it.releaseDate.slice(0,4):"TBA";
            const curE=eDrafts[it.key]!==undefined?eDrafts[it.key]:(it.earth?.primary||"");
            const addWithEarth=()=>{
              const normP=_normEarthCode(curE);
              const baseE=it.earth||{primary:null,secondary:[],multiverse:!1,realityName:"",source:"Chưa xác định"};
              const finalE=normP===baseE.primary?baseE:{primary:normP,secondary:baseE.secondary||[],multiverse:Boolean(baseE.multiverse),realityName:(normP&&_EARTH_REALITY_INFO[normP]?.name)||"",source:normP?"Nhập thủ công khi thêm phim":"Chưa xác định"};
              ad({...it,earth:finalE});
            };
            return C.jsxs("div",{
              className:"flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#0f1014]/80 p-2.5 transition hover:border-white/20",
              children:[
                C.jsx("div",{style:{width:"56px",height:"84px",flexShrink:0},className:"overflow-hidden rounded-lg bg-[#1a1d24]",children:pUrl?C.jsx("img",{src:pUrl,alt:it.originalTitle,className:"h-full w-full object-cover"}):C.jsx("div",{className:"flex h-full w-full items-center justify-center text-zinc-600",children:C.jsx(os,{className:"h-5 w-5"})})}),
                C.jsxs("div",{style:{minWidth:0,flex:1},children:[
                  C.jsx("h3",{className:"truncate text-sm font-bold text-white",children:it.originalTitle}),
                  it.title!==it.originalTitle&&C.jsx("p",{className:"truncate text-xs text-zinc-400",children:it.title}),
                  C.jsxs("div",{className:"mt-1 flex flex-wrap items-center gap-1.5 text-[11px] text-zinc-500",children:[
                    C.jsx("span",{className:"rounded bg-white/10 px-1.5 py-0.5 font-semibold text-zinc-300",children:it.mediaType==="movie"?"Phim lẻ":"Series"}),
                    C.jsx("span",{children:yr}),
                    it.studio&&C.jsx("span",{className:"rounded bg-[#e62429]/15 px-1.5 py-0.5 font-medium text-[#ff6b6f]",children:it.studio}),
                    !has&&C.jsx("input",{
                      type:"text",list:"add-known-earths-dl",value:curE,
                      onChange:e=>setEDrafts(p=>({...p,[it.key]:e.target.value})),
                      placeholder:"Earth (trống = Chưa xác định)",
                      title:"Tự động điền nếu đã xác minh, hoặc nhập Earth thủ công (VD: Earth-828, Earth-1610B)",
                      className:"w-36 rounded border border-white/15 bg-[#1a1d24] px-2 py-0.5 text-[11px] font-semibold text-sky-300 placeholder-zinc-500 outline-none focus:border-sky-400"
                    })
                  ]})
                ]}),
                has
                  ?C.jsxs("span",{className:"inline-flex shrink-0 items-center gap-1 rounded-lg bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-400",children:[C.jsx(hy,{className:"h-3.5 w-3.5"}),"Đã có"]})
                  :C.jsx("button",{type:"button",onClick:addWithEarth,className:"shrink-0 rounded-lg bg-[#e62429] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#ff2f35] active:scale-95",children:"+ Thêm"})
              ]
            },it.key);
          }),
          C.jsx("datalist",{id:"add-known-earths-dl",children:(_kEarths||[]).map(ke=>C.jsx("option",{value:ke},ke))})
        ]})
      ]
    })
  });
}

function _CinemaLogo({id:id,size:sz="md"}){
  const h=sz==="lg"?40:sz==="sm"?18:26;
  const src=id==="t1"?"./assets/t1-logo.svg":"./assets/marvel-logo.svg";
  const alt=id==="t1"?"T1":"Marvel";
  return C.jsx("img",{src,alt,style:{height:h+"px",width:"auto",display:"block",objectFit:"contain"}});
}
const _WP_THEMES={
  marvel:{
    id:"marvel",name:"Marvel",badge:"M",title:"MARVEL FAN CINEMA",
    sub:"MCU 3D Cinema · Avengers Assemble",ribbon:"",
    accent:"#e62429",accent2:"#ff5a5f",gold:"#f5c518",
    bg:"radial-gradient(ellipse at 50% 0%, rgba(230,36,41,0.22), #0b070a 60%)",
    cardBorder:"rgba(230,36,41,0.35)",
    aisleGlow:"rgba(230,36,41,0.45)",
    seatBase:"#3b1219",seatHover:"#6e1a27",
    emojis:["__MVLOGO__","🕷️ SPIDEY","🛡️ CAP","🔨 THOR","⚡ STARK","🌀 PORTAL","💎 SNAP","🔥 MCU"],
    prefix:"MCU",
    effects:[
      {id:"portal",name:"Cổng Doctor Strange",rarity:"SANCTUM",icon:"◎",color:"#f59e0b",desc:"Gửi lời cổ vũ lên màn chiếu"},
      {id:"mjolnir",name:"Sét Mjolnir",rarity:"ASGARD",icon:"⚡",color:"#38bdf8",desc:"Gửi lời cổ vũ lên màn chiếu"},
      {id:"gauntlet",name:"Găng Tay Vô Cực",rarity:"INFINITY",icon:"❖",color:"#a855f7",desc:"Gửi lời cổ vũ lên màn chiếu"},
      {id:"assemble",name:"Avengers Tập Hợp",rarity:"AVENGERS",icon:"A",color:"#e62429",desc:"Gửi lời cổ vũ lên màn chiếu"},
      {id:"stark",name:"Công Nghệ Stark",rarity:"STARK HUD",icon:"◈",color:"#38bdf8",desc:"Gửi lời cổ vũ lên màn chiếu"},
      {id:"multiverse",name:"Vết Nứt Đa Vũ Trụ",rarity:"QUANTUM",icon:"✦",color:"#8b5cf6",desc:"Gửi lời cổ vũ lên màn chiếu"}
    ]
  },
  t1:{
    id:"t1",name:"T1 Esports",badge:"T1",title:"T1 LEGACY ARENA",
    sub:"Championship VIP Cinema · 6× World Champions (2013 · 2015 · 2016 · 2023 · 2024 · 2025)",ribbon:"★ ★ ★ ★ ★ ★   ·   2013 · 2015 · 2016 · 2023 · 2024 · 2025   ·   T1 LEGACY ARENA   ·   T1 FIGHTING!",
    accent:"#E4002B",accent2:"#FF1744",gold:"#D4AF37",
    bg:"#080809",
    cardBorder:"rgba(228,0,43,0.44)",
    aisleGlow:"rgba(228,0,43,0.65)",
    seatBase:"#16161a",seatHover:"#2b1218",
    sidePosters:["./assets/t1-2013.jpg?v=2","./assets/t1-2015.jpg?v=2","./assets/t1-2016.jpg?v=2","./assets/t1-2023.jpg?v=2","./assets/t1-2024.jpg?v=2","./assets/t1-2025.jpg?v=2"],
    sideLabels:["🏆 WORLDS 2013","🏆 WORLDS 2015","🏆 WORLDS 2016","🏆 WORLDS 2023","🏆 WORLDS 2024","🏆 WORLDS 2025"],
    emojis:["__T1LOGO__","T1 FIGHTING!","Faker!","ACE!","PENTAKILL!","WORLD CHAMPIONS!","LET'S GO T1!","6★"],
    prefix:"T1",
    effects:[
      {id:"championship_red",name:"T1 Championship Red",rarity:"SIGNATURE · ARENA",icon:"🔴",color:"#E4002B",desc:"Toàn bộ rạp chuyển sang ánh sáng đỏ T1 kết hợp đèn sân khấu quét"},
      {id:"worlds_victory",name:"Worlds Victory (6★)",rarity:"CHAMPIONSHIP · 3D",icon:"🏆",color:"#D4AF37",desc:"Pháo hoa, confetti đỏ vàng kim, ánh sáng sân khấu và cúp vô địch"},
      {id:"faker_moment",name:"Faker Legendary Moment",rarity:"HALL OF LEGENDS",icon:"👑",color:"#FFFFFF",desc:"Spotlight tập trung màn hình cùng holographic typography Quỷ Vương"},
      {id:"energy_surge",name:"T1 Energy Surge",rarity:"ESPORTS · LED",icon:"⚡",color:"#FF1744",desc:"Sóng năng lượng đỏ T1 chạy dọc hai bên tường rạp"},
      {id:"golden_aura",name:"Championship Golden Aura",rarity:"6× WORLDS · GOLD",icon:"✦",color:"#D4AF37",desc:"Hào quang vàng kim tỏa sáng quanh màn hình chính và logo T1"},
      {id:"arena_entrance",name:"Arena Entrance",rarity:"STAGE · LIVE",icon:"🏟️",color:"#E4002B",desc:"Màn hình tối dần, vệt sáng đỏ và logo T1 xuất hiện trên sân khấu"},
      {id:"oxygen",name:"Bơm Bình Oxy Cấp Cứu T1",rarity:"FAN SERVICE · T1",icon:"🫁",color:"#38bdf8",desc:"Phát bình oxy khẩn cấp cho cả rạp khi T1 đánh ván 5 đau tim!"}
    ]
  }
};
const _WP_AVATARS={
  marvel:["🦾","🕷️","🛡️","🔨","🧙","💚","⚔️","🐾"],
  t1:["🐐","⚡","🐅","🎯","🧠","🏆","🔥","👑"]
};

const _CHIBI_OUTFITS=[
  {id:"t1red",label:"Áo T1 Đỏ",jersey:"#e4002b",trim:"#f5c518",hair:"#18181b",cap:!1},
  {id:"t1white",label:"Áo T1 Trắng V5",jersey:"#f8fafc",trim:"#e4002b",hair:"#1e293b",cap:!0},
  {id:"t1black",label:"Áo T1 Đen 6★",jersey:"#18181b",trim:"#f5c518",hair:"#27272a",cap:!1},
  {id:"mvred",label:"Áo Iron Man",jersey:"#dc2626",trim:"#facc15",hair:"#3f2e21",cap:!1},
  {id:"mvblue",label:"Áo Spidey",jersey:"#1d4ed8",trim:"#ef4444",hair:"#451a03",cap:!1}
];
function _ChibiSeatAvatar({outfitId:oid,action:act,oxy:ox,lightstick:ls}){
  const o=_CHIBI_OUTFITS.find(x=>x.id===oid)||_CHIBI_OUTFITS[0];
  const cls=act==="cheer"?"chibi-cheer":act==="wave"?"chibi-wave":"";
  return C.jsxs("div",{
    className:cls,
    style:{position:"relative",width:"34px",height:"34px",marginTop:"-14px",display:"flex",alignItems:"center",justifyContent:"center",pointerEvents:"none"},
    children:[
      C.jsx("svg",{
        viewBox:"0 0 40 42",style:{width:"34px",height:"36px",filter:"drop-shadow(0 2px 4px rgba(0,0,0,0.85))"},
        children:[
          // Shoulders / Jersey
          C.jsx("path",{key:"jr",d:"M7 40 C7 29, 33 29, 33 40 Z",fill:o.jersey,stroke:o.trim,strokeWidth:"1.8"}),
          // Head
          C.jsx("circle",{key:"hd",cx:"20",cy:"17",r:"10.5",fill:"#fde68a",stroke:"#1e293b",strokeWidth:"1.6"}),
          // Hair or White Champion Cap
          o.cap
            ? C.jsx("path",{key:"cp",d:"M9 14 C10 6, 30 6, 31 14 L34 15 L9 15 Z",fill:"#ffffff",stroke:"#e4002b",strokeWidth:"1.3"})
            : C.jsx("path",{key:"hr",d:"M9.5 16 C10 6, 30 6, 30.5 16 C27 11, 13 11, 9.5 16 Z",fill:o.hair}),
          // Cute Eyes
          C.jsx("circle",{key:"e1",cx:"16.2",cy:"17.5",r:"1.4",fill:"#0f172a"}),
          C.jsx("circle",{key:"e2",cx:"23.8",cy:"17.5",r:"1.4",fill:"#0f172a"}),
          // Smile or Oxygen Mask
          ox
            ? C.jsx("ellipse",{key:"om",cx:"20",cy:"22",rx:"4.5",ry:"3",fill:"#38bdf8",stroke:"#e0f2fe",strokeWidth:"1"})
            : C.jsx("path",{key:"sm",d:"M17 21.5 Q20 24 23 21.5",stroke:"#92400e",strokeWidth:"1.4",fill:"none",strokeLinecap:"round"})
        ]
      }),
      ls&&C.jsx("span",{className:"lightstick-glow",style:{position:"absolute",right:"-6px",top:"4px",fontSize:"11px"},children:"🏮"})
    ]
  });
}
const _SEAT_ROWS=["A","B","C","D","E"];
const _SEAT_COLS=[1,2,3,4,5,6,7,8,9,10];
function _fmtSeat(r,c){return r+String(c).padStart(2,"0")}
const _WP_ICE={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun.cloudflare.com:3478"}]};
let _wpClient=null,_wpPreviewClient=null;
function _getWpClient(){
  if(!_wpClient&&r1){
    _wpClient=a1(Eh,Ah,{auth:{persistSession:!1},realtime:{params:{eventsPerSecond:40}}});
  }
  return _wpClient;
}
function _getPreviewClient(){
  if(!_wpPreviewClient&&r1){
    _wpPreviewClient=a1(Eh,Ah,{auth:{persistSession:!1},realtime:{params:{eventsPerSecond:10}}});
  }
  return _wpPreviewClient;
}

// Marvel rooms trust keys, not claims. Every viewer signs every packet, a viewer's id is the hash of the
// public key, and the invite link names the host's id. So a guest cannot pose as the host or as another
// viewer, and a packet means nothing in another room. T1 rooms keep their open protocol.
const _SIGN={name:"ECDSA",namedCurve:"P-256",hash:"SHA-256"};
const _HOST_ID=/^[\w-]{22}$/;
const _HOST_ONLY=new Set(["wp-yt","wp-pause","wp-seek","wp-sync","wp-offer","wp-live-ready","wp-stop"]);
const _ANY_VIEWER=new Set(["wp-iam","wp-who","wp-bye","wp-req","wp-clock","wp-pose","wp-answer","wp-ice"]);
const _b64=buf=>btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=/g,"");
const _unb64=s=>Uint8Array.from(atob(s.replace(/-/g,"+").replace(/_/g,"/")),c=>c.charCodeAt(0));
const _keyId=async raw=>_b64(await crypto.subtle.digest("SHA-256",raw)).slice(0,22);
async function _newKey(){
  const pair=await crypto.subtle.generateKey(_SIGN,false,["sign","verify"]);
  const raw=await crypto.subtle.exportKey("raw",pair.publicKey);
  return{id:await _keyId(raw),pub:_b64(raw),secret:pair.privateKey};
}
// A host who reloads or crashes gets the same room back, so friends keep their link. The key cannot be
// read out of this store, only used. One tab at a time owns the stored room.
const _roomStore=(mode,run)=>new Promise((ok,no)=>{
  const q=indexedDB.open("marvel-room",1);
  q.onupgradeneeded=()=>q.result.createObjectStore("host");
  q.onerror=()=>no(q.error);
  q.onsuccess=()=>{
    const db=q.result,tx=db.transaction("host",mode),r=run(tx.objectStore("host"));
    tx.oncomplete=()=>{db.close();ok(r.result)};
    tx.onabort=()=>{db.close();no(tx.error)};
  };
});
let _ownsRoom=!1,_claim=null,_unclaim=null;
async function _claimRoom(){
  _ownsRoom=await(_claim||=new Promise(ok=>navigator.locks.request("marvel-room",{ifAvailable:true},l=>{ok(!!l);return l&&new Promise(free=>{_unclaim=free})}).catch(()=>ok(!1))));
  if(!_ownsRoom)_claim=null;
  return _ownsRoom;
}
// Only for a tab that invites. One that just shows the cinema must not stand in the way of the host's tab.
async function _hostKey(fresh){
  try{
    const room=await _claimRoom()&&await _roomStore("readonly",s=>s.get("room"));
    if(room&&Date.now()-room.at<432e5)return{...room,last:Number(localStorage.getItem("marvel-room-n"))||0};
  }catch{}
  return fresh;
}
// Wraps one channel in place: packets leave signed, and only verified ones reach the room's handlers.
function _guardRoom(ch,me,hostId){
  const send=ch.send.bind(ch),on=ch.on.bind(ch),presence=ch.presenceState.bind(ch);
  const peers=new Map(),seen=new Map(),left=new Map(),nonce=crypto.randomUUID();
  // Made-up identities must not fill the memory. Viewers in the room and the host are never forgotten.
  const trim=map=>{for(const id of map.keys())if(map.size>500&&id!==hostId&&!shown.has(id))map.delete(id)};
  let shown=new Map(),outbox=Promise.resolve(),inbox=Promise.resolve(),sync=()=>{},listedAt=-1e4,listing;
  // A newcomer cannot tell a live host from a recording until the host signs the newcomer's nonce.
  let hostProved=me.id===hostId,asked=-1e4;
  // Asks for the film too: this viewer may have been waiting for a host who comes back with one playing.
  const ask=()=>{
    if(hostProved||performance.now()-asked<1e3)return;
    asked=performance.now();ch.send({type:"broadcast",event:"wp-req",payload:{}}).catch(()=>{});
  };
  const bytes=(event,n,body)=>new TextEncoder().encode(JSON.stringify([ch.topic,event,n,body]));
  const seal=async(event,data)=>{
    // Guests refuse lower numbers, so they must keep rising over a reconnect, a reload or a clock set back.
    const n=me.last=Math.max((me.last||0)+1,Date.now()),body=JSON.stringify(data);
    if(_ownsRoom&&me.id===hostId&&n>(me.saved||0)){me.saved=n+6e4;try{localStorage.setItem("marvel-room-n",me.saved)}catch{}}
    return{pub:me.pub,n,body,sig:_b64(await crypto.subtle.sign(_SIGN,me.secret,bytes(event,n,body)))};
  };
  const open=async(event,p)=>{
    try{
      if(!Number.isSafeInteger(p.n)||p.pub.length>99||p.sig.length>99)return null;
      let peer=peers.get(p.pub);
      if(!peer){
        if(peers.size>500)peers.clear();
        const raw=_unb64(p.pub);
        peer={id:await _keyId(raw),key:await crypto.subtle.importKey("raw",raw,_SIGN,false,["verify"])};
        peers.set(p.pub,peer);
      }
      if(!await crypto.subtle.verify(_SIGN,peer.key,_unb64(p.sig),bytes(event,p.n,p.body)))return null;
      const data=JSON.parse(p.body);
      return data&&typeof data==="object"?{from:peer.id,n:p.n,sig:p.sig,data}:null;
    }catch{return null}
  };
  // A recorded entry must not bring back somebody who left, so a returning viewer needs a newer signature.
  const refresh=async()=>{
    const now=new Map(),listed=presence();
    for(const [id,metas] of Object.entries(listed))for(const p of metas){
      const old=shown.get(id);let m=old&&p.sig===old.sig?old:await open("track",p);
      if(m?.from===id&&old?.n>m.n)m={...old,sig:m.sig};
      if(m?.from===id&&Math.max(m.n,seen.get(id)||0)>(left.get(id)||0)&&!(now.get(id)?.n>m.n))now.set(id,m);
    }
    for(const [id,m] of shown)if(!now.has(id))left.set(id,Math.max(m.n,seen.get(id)||0));
    shown=now;trim(left);
    if(shown.has(hostId))ask();
  };
  const visible=id=>shown.has(id)&&(id!==hostId||hostProved);
  ch.presenceState=()=>Object.fromEntries([...shown].filter(([id])=>visible(id)).map(([id,m])=>[id,[m.data]]));
  ch.send=(msg,opts)=>{
    const {type,event,payload}=msg;
    if(type==="broadcast"&&!_HOST_ONLY.has(event)&&!_ANY_VIEWER.has(event))return Promise.resolve("ok");
    if(type==="presence"){
      if(event!=="track")return send(msg,opts);
      // Supabase throws out whoever changes its list six times without a pause of five seconds. Friends hear of
      // a new seat through wp-iam at once, so the list may follow later, with the last seat only.
      clearTimeout(listing);
      const wait=listedAt+6e3-performance.now();
      if(wait>0){listing=setTimeout(()=>{if(ch.state==="joined")ch.send(msg,opts).catch(()=>{})},wait);return Promise.resolve("ok")}
      listedAt=performance.now();
    }
    // Sign in order, but never wait for the answer to an earlier packet.
    const sealed=outbox.then(()=>seal(event,hostProved||event!=="wp-who"&&event!=="wp-req"?payload:{...payload,nonce}));
    outbox=sealed.catch(()=>{});
    return sealed.then(p=>send({...msg,payload:p},opts));
  };
  // Whoever comes (back) in must be listed at once. The server starts counting again.
  const subscribe=ch.subscribe.bind(ch);
  ch.subscribe=(act,timeout)=>subscribe((status,err)=>{if(status==="SUBSCRIBED"){clearTimeout(listing);listedAt=-1e4}act(status,err)},timeout);
  ch.on=(type,filter,act)=>{
    const {event}=filter,queue=job=>{inbox=inbox.then(job).catch(e=>console.error("[room]",e))};
    if(type==="presence"){sync=act;return on(type,filter,msg=>queue(async()=>{await refresh();act(msg)}))}
    if(!_HOST_ONLY.has(event)&&!_ANY_VIEWER.has(event))return ch;
    return on(type,filter,msg=>queue(async()=>{
      const m=await open(event,msg.payload);
      if(!m||m.from===me.id||_HOST_ONLY.has(event)&&m.from!==hostId)return;
      if(m.from===hostId&&!hostProved){
        // The host, or a recording. The server's list can be seconds late, so ask right away.
        if(m.data.echo!==nonce)return ask();
        hostProved=true;
      }else if(m.n<=(seen.get(m.from)||0))return;
      const back=!visible(m.from)||!seen.has(m.from);
      seen.set(m.from,m.n);trim(seen);
      // The list is behind, so what a viewer says goes before it.
      if(event==="wp-iam"&&shown.has(m.from))shown.set(m.from,{...m,sig:shown.get(m.from).sig});
      // The server goes on listing a viewer for seconds after the goodbye.
      if(event==="wp-bye"){left.set(m.from,m.n);shown.delete(m.from)}
      // A forged entry under this name must not hide the viewer while the real one is on its way.
      if(back&&presence()[m.from]){await refresh();if(shown.has(m.from))sync()}
      act({...msg,payload:{...m.data,from:m.from,id:m.from}});
    }));
  };
  return ch;
}

const _STREAM_PRESETS={
  "480p":{label:"480p (Ổn định)",w:854,h:480,fps:30,bitrate:1200000},
  "720p":{label:"720p (Khuyên dùng)",w:1280,h:720,fps:30,bitrate:2500000},
  "1080p":{label:"1080p (Mạng mạnh)",w:1920,h:1080,fps:30,bitrate:4500000}
};
// The Marvel screen is a Full HD plane. WebRTC still scales down by itself when
// the network or the processor cannot keep up.
const _streamPreset=(theme,quality)=>_STREAM_PRESETS[theme==="marvel"?"1080p":quality]||_STREAM_PRESETS["720p"];
// Chrome opens every stream near 300 kb/s and needs about ten seconds to become
// sharp. Let the first video codec of the answer start at a realistic rate.
function _sharpStart(desc){
  const pt=/^m=video \d+ \S+ (\d+)/m.exec(desc?.sdp||"")?.[1];
  if(!pt)return desc;
  const hint="x-google-start-bitrate=2500",fmtp=new RegExp("^(a=fmtp:"+pt+" [^\\r\\n]*)","m");
  return {type:desc.type,sdp:fmtp.test(desc.sdp)?desc.sdp.replace(fmtp,"$1;"+hint):desc.sdp.replace(new RegExp("^(a=rtpmap:"+pt+" [^\\r\\n]*)","m"),"$1\r\na=fmtp:"+pt+" "+hint)};
}
const _DRM_OR_AUTH_HOSTS=/(?:^|\.)(netflix\.com|disneyplus\.com|primevideo\.com|hbomax\.com|max\.com|tv\.apple\.com|fptplay\.vn|vieon\.vn|galaxyplay\.vn|kplus\.vn|iq\.com|wetv\.vip|viu\.com)$/i;
function _validateMediaUrl(raw){
  if(!raw||!String(raw).trim())return{ok:!1,state:"invalid",msg:"Vui lòng dán đường dẫn video."};
  const parsed=_parseAnyMedia(raw);
  if(!parsed)return{ok:!1,state:"invalid",msg:"URL sai định dạng — hãy dán link YouTube, .mp4, .webm, .ogg, .m3u8, Drive, Vimeo, Twitch..."};
  let host="";
  try{host=new URL(parsed.url).hostname.replace(/^www\./i,"").toLowerCase();}catch{}
  if(parsed.kind==="iframe"&&_DRM_OR_AUTH_HOSTS.test(host)){
    return{ok:!1,parsed,state:"auth_required",suggestLiveTab:!0,msg:`${host} yêu cầu đăng nhập / bảo vệ DRM và chặn nhúng iframe. Hãy mở phim trên thẻ Chrome rồi bấm 📺 Live Tab!`};
  }
  const syncable=parsed.kind==="youtube"||parsed.kind==="video"||parsed.kind==="hls";
  let warn="";
  if(parsed.kind==="iframe"){
    warn=`${parsed.label} chạy qua iframe (không đồng bộ Play/Pause/Seek). Nếu bị chặn nhúng hoặc đòi đăng nhập, hãy dùng 📺 Live Tab.`;
  }
  return{ok:!0,parsed,state:"valid",syncable,warn};
}
function _parseAnyMedia(raw){
  if(!raw)return null;
  let s=String(raw).trim();
  if(!s)return null;
  // Support pasting raw <iframe src="..."> embed snippet
  const ifrM=s.match(/<iframe[^>]+src=["']([^"']+)["']/i);
  if(ifrM&&ifrM[1])s=ifrM[1].trim();
  const yt=_parseYtId(s);
  if(yt)return{kind:"youtube",id:yt,url:s,label:"YouTube"};
  if(!/^https?:\/\//i.test(s)){
    if(/^[a-z0-9-]+\.[a-z]{2,}/i.test(s))s="https://"+s;
    else return null;
  }
  let u;
  try{u=new URL(s)}catch{return null}
  if(u.protocol!=="http:"&&u.protocol!=="https:")return null;
  const host=u.hostname.replace(/^www\./i,"").toLowerCase();
  const p=u.pathname;
  // Direct HLS stream (.m3u8)
  if(/\.m3u8(\?|$)/i.test(s))return{kind:"hls",url:s,label:"HLS Stream (.m3u8)"};
  // Direct video files (.mp4, .webm, .ogg, .ogv, .mov)
  if(/\.(mp4|webm|ogg|ogv|mov)(\?|$)/i.test(s)||u.searchParams.get("mime")?.startsWith("video/"))return{kind:"video",url:s,label:"Video trực tiếp"};
  // Google Drive
  if(host==="drive.google.com"){
    const m=p.match(/\/file\/d\/([^/]+)/)||[null,u.searchParams.get("id")];
    if(m&&m[1])return{kind:"iframe",url:"https://drive.google.com/file/d/"+m[1]+"/preview",label:"Google Drive"};
  }
  // Twitch (Live, VOD, Clips)
  if(host==="clips.twitch.tv"){
    const parent=window.location.hostname||"localhost";
    const clm=p.match(/^\/([a-zA-Z0-9_-]+)/);
    if(clm&&clm[1])return{kind:"iframe",url:"https://clips.twitch.tv/embed?clip="+clm[1]+"&parent="+parent,label:"Twitch Clip"};
  }
  if(host==="twitch.tv"||host==="m.twitch.tv"){
    const parent=window.location.hostname||"localhost";
    const clm=p.match(/\/clip\/([a-zA-Z0-9_-]+)/);
    if(clm&&clm[1])return{kind:"iframe",url:"https://clips.twitch.tv/embed?clip="+clm[1]+"&parent="+parent,label:"Twitch Clip"};
    const vm=p.match(/^\/videos\/(\d+)/);
    if(vm)return{kind:"iframe",url:"https://player.twitch.tv/?video="+vm[1]+"&parent="+parent,label:"Twitch VOD"};
    const cm=p.match(/^\/([a-zA-Z0-9_]+)/);
    if(cm&&cm[1])return{kind:"iframe",url:"https://player.twitch.tv/?channel="+cm[1]+"&parent="+parent,label:"Twitch Live"};
  }
  // Vimeo (standard + unlisted hash)
  if(host==="vimeo.com"||host==="player.vimeo.com"){
    const m=p.match(/\/(\d+)(?:\/([a-zA-Z0-9]+))?/);
    if(m)return{kind:"iframe",url:"https://player.vimeo.com/video/"+m[1]+"?autoplay=1"+(m[2]?"&h="+m[2]:""),label:"Vimeo"};
  }
  // Dailymotion
  if(host==="dailymotion.com"||host==="dai.ly"){
    const m=p.match(/\/video\/([a-zA-Z0-9]+)/)||p.match(/^\/([a-zA-Z0-9]+)/);
    if(m)return{kind:"iframe",url:"https://www.dailymotion.com/embed/video/"+m[1]+"?autoplay=1",label:"Dailymotion"};
  }
  // Facebook Video / Watch
  if(host.endsWith("facebook.com")||host==="fb.watch"){
    return{kind:"iframe",url:"https://www.facebook.com/plugins/video.php?href="+encodeURIComponent(s)+"&show_text=0&autoplay=1",label:"Facebook Video"};
  }
  // Streamable
  if(host==="streamable.com"){
    const m=p.match(/^\/(?:e\/)?([a-zA-Z0-9]+)/);
    if(m)return{kind:"iframe",url:"https://streamable.com/e/"+m[1]+"?autoplay=1",label:"Streamable"};
  }
  // TikTok
  if(host.endsWith("tiktok.com")){
    const m=p.match(/\/video\/(\d+)/);
    if(m)return{kind:"iframe",url:"https://www.tiktok.com/embed/v2/"+m[1],label:"TikTok"};
  }
  // Bilibili
  if(host.endsWith("bilibili.com")){
    const m=p.match(/\/(BV[a-zA-Z0-9]+)/);
    if(m)return{kind:"iframe",url:"https://player.bilibili.com/player.html?bvid="+m[1]+"&autoplay=1",label:"Bilibili"};
  }
  // OK.ru
  if(host==="ok.ru"||host==="odnoklassniki.ru"){
    const m=p.match(/\/video(?:embed)?\/(\d+)/);
    if(m)return{kind:"iframe",url:"https://ok.ru/videoembed/"+m[1]+"?autoplay=1",label:"OK.ru"};
  }
  // Fallback: any https/http webpage or embed URL
  return{kind:"iframe",url:s,label:host};
}
function _parseYtId(url){
  if(!url)return null;
  const m=url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/))([A-Za-z0-9_-]{11})/);
  return m?m[1]:null;
}

function _getRoomTheme(code){
  const s=(code||"").trim().toUpperCase().replace(/[\s_]+/g,"-");
  if(!s)return null;
  if(/^T1-?\d{3,6}$/.test(s))return"t1";
  if(/^MCU-?\d{3,6}$/.test(s))return"marvel";
  return null;
}
function _normCode(raw,tid){
  const s=(raw||"").trim().toUpperCase().replace(/[\s_]+/g,"-");
  if(!s)return"";
  const mT1=/^T1-?(\d{3,6})$/.exec(s);
  if(mT1)return"T1-"+mT1[1];
  const mMcu=/^MCU-?(\d{3,6})$/.exec(s);
  if(mMcu)return"MCU-"+mMcu[1];
  if(/^\d{3,6}$/.test(s))return(tid==="t1"?"T1-":"MCU-")+s;
  return s;
}
function _resolveInviteParams(rawRoom,rawTheme){
  const fallback=rawTheme&&_WP_THEMES[rawTheme]?rawTheme:"marvel";
  const cleanRaw=(rawRoom||"").trim();
  if(!cleanRaw)return{room:"",theme:fallback};
  const explicitTheme=_getRoomTheme(cleanRaw);
  if(explicitTheme)return{room:_normCode(cleanRaw,explicitTheme),theme:explicitTheme};
  if(/^\d{3,6}$/.test(cleanRaw))return{room:_normCode(cleanRaw,fallback),theme:fallback};
  return{room:cleanRaw.toUpperCase(),theme:fallback};
}
// What the hall needs before its canvas exists. The atlas comes with the engine and has its own time limit,
// so a slow line only delays the hall, which still opens under even light when the baked atlas is missing.
const _loadHall=tag=>{
  const stop=new AbortController(),late=setTimeout(()=>stop.abort(),6000);
  const atlas=fetch("./assets/marvel-hall-light.webp"+tag,{signal:stop.signal}).then(r=>r.blob()).catch(()=>null).finally(()=>clearTimeout(late));
  return import("./marvel-hall.js"+tag).then(async({startHall,loadLight})=>({startHall,light:await loadLight(atlas)}));
};
// Pointing at the Marvel card starts the work, so the hall is ready by the click. The next hall to open takes it,
// unless something failed to load: then the click tries again.
let _hallAhead=null;
const _prepareHall=()=>{const hall=_hallAhead??=_loadHall("?v="+encodeURIComponent(_APP_VERSION));hall.then(({light})=>light||Promise.reject()).catch(()=>{if(_hallAhead===hall)_hallAhead=null})};
function _MarvelHall({children,focus,dim,countdown,playing,controls,onSeat,canSeat,reservedSeat,guestSpawn,view=_mhView()}){
  const canvas=ve.useRef(null), screen=ve.useRef(null), stick=ve.useRef(null), scene=ve.useRef(null);
  const [attempt,retry]=ve.useState(0);
  const [state,setState]=ve.useState("loading");
  const [help,setHelp]=ve.useState(true),[physicalSeat,setPhysicalSeat]=ve.useState("");
  const seatAction=ve.useRef(onSeat),seatCheck=ve.useRef(canSeat);
  seatAction.current=onSeat;seatCheck.current=canSeat;
  ve.useEffect(()=>{if(physicalSeat&&reservedSeat&&physicalSeat!==reservedSeat)scene.current?.toggleSeat()},[physicalSeat,reservedSeat]);
  ve.useEffect(()=>{if(playing)setHelp(false)},[playing]);
  ve.useEffect(()=>{
    let alive=true;
    const fail=()=>{
      if(!alive)return;
      alive=false;
      scene.current?.dispose();
      scene.current=null;
      if(controls){controls.current=null;onSeat("")}
      setState("error");
    };
    const timeout=setTimeout(fail,15000);
    if(attempt)_hallAhead=_loadHall("?retry="+Date.now());
    _prepareHall();
    const loading=_hallAhead;_hallAhead=null;
    loading.then(({startHall,light})=>{
      clearTimeout(timeout);
      if(!alive)return;
      scene.current=startHall(canvas.current,screen.current,stick.current,fail,onSeat?id=>{setPhysicalSeat(id);seatAction.current?.(id)}:undefined,id=>seatCheck.current?.(id)!==false,guestSpawn,light,view.level,view.look);
      if(controls)controls.current=scene.current;
      setState("ready");
    }).catch(fail);
    return()=>{alive=false;clearTimeout(timeout);scene.current?.dispose();scene.current=null;if(controls)controls.current=null};
  },[attempt]);
  ve.useEffect(()=>{scene.current?.update(focus,dim,Boolean(playing))},[state,dim,focus,playing]);
  ve.useEffect(()=>{scene.current?.tune(view.level,view.look)},[state,view.level,view.look]);
  return C.jsxs("section",{className:"mh-hall","data-state":state,"data-focus":focus,"aria-label":"Rạp Marvel 3D",children:[
    C.jsx("div",{ref:screen,className:"mh-plane",children}),
    C.jsx("canvas",{ref:canvas,"aria-label":"Không gian rạp và nhân vật của bạn"},attempt),
    C.jsx("div",{ref:stick,className:"mh-stick","aria-label":"Cần di chuyển",children:C.jsx("span",{})}),
    !controls&&!focus&&state==="ready"&&C.jsxs("div",{className:"mh-tools",children:[
      onSeat&&C.jsx("button",{type:"button",onClick:()=>scene.current?.toggleSeat(),title:"Ngồi / đứng (F)","aria-keyshortcuts":"F",children:physicalSeat?"Đứng dậy":"Ngồi"}),
      C.jsx("button",{type:"button",onClick:()=>scene.current?.reset(),children:"↺ Về lối giữa"}),
      C.jsx("button",{type:"button","aria-label":"Đổi góc máy",title:"Đổi góc máy",onClick:()=>scene.current?.cycle(),children:"Góc máy"}),
      C.jsx("button",{type:"button","aria-label":"Hướng dẫn di chuyển","aria-expanded":help,onClick:()=>setHelp(!help),children:"?"})
    ]}),
    !controls&&!focus&&state==="ready"&&help&&C.jsx("button",{type:"button",className:"mh-help",onClick:()=>setHelp(false),children:matchMedia("(pointer:coarse)").matches?"Dùng cần ảo để đi · Vuốt để xoay  ×":"WASD di chuyển · Kéo xoay · Cuộn thu phóng  ×"}),
    !focus&&state!=="ready"&&C.jsx("div",{className:"mh-notice",role:"status",children:state==="loading"?"Đang dựng rạp 3D…":C.jsxs("div",{children:[
      "Không tải được rạp 3D. Kiểm tra WebGL. ",
      C.jsx("button",{type:"button",onClick:()=>{setState("loading");retry(a=>a+1)},children:"Thử lại"})
    ]})}),
    countdown!==null&&C.jsx("div",{className:"mh-count",children:countdown})
  ]})
}

// The solo screen owns its controls, never a room, channel or host heartbeat.
// Keep the projected player in one React slot across every view change.

// Playback actions belong to the host. Sound, subtitles and rendition stay local.
function _mhRate(n) {
  return Number.isFinite(n)&&n>=.25&&n<=4?n:1;
}
function _mhTracks(v) {
  const h=v._mhHls;
  if(h?.subtitleTracks?.length){
    const list=h.subtitleTracks.map((t,i)=>({id:i,label:t.name||t.lang||("Phụ đề "+(i+1)),lang:t.lang||""}));
    return {list,active:h.subtitleDisplay===false?-1:h.subtitleTrack,set(i){
      h.subtitleDisplay=i!==-1;
      h.subtitleTrack=i;
    }};
  }
  const tracks=Array.from(v.textTracks||[]).filter(t=>["subtitles","captions"].includes(t.kind));
  return {list:tracks.map((t,i)=>({id:i,label:t.label||t.language||("Phụ đề "+(i+1)),lang:t.language||""})),
    active:tracks.findIndex(t=>t.mode==="showing"),set(i){
      tracks.forEach((t,j)=>{t.mode=i===j?"showing":"disabled"});
    }};
}
function _mhStamp(t) {
  if(!Number.isFinite(t))return "0:00";
  const n=Math.max(0,Math.floor(t)),m=Math.floor(n/60),pad=x=>String(x).padStart(2,"0");
  return (m>=60?Math.floor(m/60)+":"+pad(m%60):m)+":"+pad(n%60);
}
function _MarvelTransport({video,host,controls,toggle,seek,focus,expand,lights,light,muted,notify}) {
  const last=ve.useRef(null),timer=ve.useRef(),draft=ve.useRef(null);
  const [ui,setUI]=ve.useState({paused:true,pos:0,dur:0,vol:1,rate:1,tracks:[],cc:-1,levels:[],quality:-1});
  const [visible,setVisible]=ve.useState(true),[panel,setPanel]=ve.useState(""),[preview,setPreview]=ve.useState(null);
  const wake=()=>{
    setVisible(true);clearTimeout(timer.current);
    timer.current=setTimeout(()=>setVisible(false),3000);
  };
  const refresh=()=>{
    const v=video.current;if(!v)return;
    const h=v._mhHls,t=_mhTracks(v);
    setUI({pos:v.currentTime||0,dur:v.duration,paused:v.paused,vol:v.muted?0:v.volume,
      rate:_mhRate(v.playbackRate),cc:t.active,tracks:t.list,quality:h?.autoLevelEnabled?-1:h?.manualLevel??h?.loadLevel??-1,
      levels:(h?.levels||[]).map((l,i)=>({id:i,label:l.height?l.height+"p":Math.round(l.bitrate/1000)+" kb/s"}))});
  };
  function captions(i){
    const v=video.current;if(!v)return;
    const t=_mhTracks(v);
    if(!t.list.length){setPanel("cc");wake();notify("Nguồn này không có phụ đề rời. Chữ có sẵn trong hình không thể tắt.");return;}
    const vi=t.list.find(x=>/^(vi|vie)(-|$)/i.test(x.lang)||/việt|vietnamese/i.test(x.label));
    const next=i??(t.active>=0?-1:last.current??vi?.id??0);
    if(next>=0&&!t.list[next])return;
    if(next>=0)last.current=next;else if(t.active>=0)last.current=t.active;
    t.set(next);refresh();setPanel("");wake();
  }
  function volume(value){
    const v=video.current;if(!v)return;
    if(value===undefined){v.muted=!v.muted;if(!v.muted&&!v.volume)v.volume=.7}
    else {v.volume=Math.min(1,Math.max(0,value));v.muted=v.volume===0}
    muted(v.muted);refresh();wake();
  }
  ve.useEffect(()=>{
    const v=video.current;if(!v)return;
    const abort=new AbortController();
    for(const name of ["loadedmetadata","durationchange","timeupdate","play","pause","ended","ratechange","volumechange","mh-tracks"])
      v.addEventListener(name,refresh,{signal:abort.signal});
    for(const name of ["change","addtrack","removetrack"])v.textTracks?.addEventListener(name,refresh,{signal:abort.signal});
    controls.current={captions,volume};
    refresh();wake();
    return()=>{abort.abort();clearTimeout(timer.current);controls.current=null};
  },[video]);
  const canSeek=Number.isFinite(ui.dur)&&ui.dur>0;
  const show=visible||ui.paused||panel||preview!==null;
  const btn=(label,content,onClick,props={})=>C.jsx("button",{type:"button",title:label,"aria-label":label,onClick,children:content,...props});
  const menu=name=>{setPanel(old=>old===name?"":name);wake()};
  const choose=(items,active,action)=>items.map(it=>C.jsx("button",{type:"button","aria-pressed":active===it.id,
    onClick:()=>{action(it.id);setPanel("");wake()},children:it.label},it.id));
  const finishSeek=()=>{
    const val=draft.current;draft.current=null;setPreview(null);
    if(host&&Number.isFinite(val))seek(val,true);
    wake();
  };
  const when=preview??ui.pos;
  return C.jsxs("div",{className:"mh-watch","data-show":!!show,
    onPointerMove:wake,onPointerDown:wake,onFocus:wake,
    onKeyDown:e=>{if(e.key==="Escape"&&panel){e.preventDefault();e.stopPropagation();setPanel("");wake()}},
    children:[
      C.jsx("div",{className:"mh-watch-hit",onClick:()=>{
        wake();if(panel){setPanel("");return}
        if(host)toggle();
      },style:{cursor:host?"pointer":"default"}}),
      C.jsxs("div",{className:"mh-watch-bar",children:[
        panel&&C.jsx("div",{className:"mh-watch-menu",children:panel==="cc"?
          ui.tracks.length?choose([{id:-1,label:"Tắt phụ đề"},...ui.tracks],ui.cc,captions):
          C.jsx("p",{children:"Không có phụ đề rời. Nếu chữ đã nằm trong hình, hãy chọn nguồn phim khác."}):
          C.jsxs(ve.Fragment,{children:[
            host&&C.jsxs(ve.Fragment,{children:[C.jsx("strong",{children:"Tốc độ cả phòng"}),
              choose([.5,.75,1,1.25,1.5,2].map(n=>({id:n,label:n+"×"})),ui.rate,n=>{video.current.playbackRate=n})]}),
            C.jsx("strong",{children:"Chất lượng trên máy bạn"}),
            ui.levels.length?choose([{id:-1,label:"Tự động"},...ui.levels],ui.quality,n=>{
              const h=video.current?._mhHls;if(h){h.nextLevel=n;refresh()}
            }):C.jsx("p",{children:"Theo nguồn phát"})
          ]})}),
        canSeek&&C.jsx("input",{type:"range",className:"mh-watch-time","aria-label":"Tua phim",min:0,max:ui.dur,step:.1,
          disabled:!host,value:Math.min(when,ui.dur),onChange:e=>{draft.current=Number(e.target.value);setPreview(draft.current)},
          onPointerDown:e=>e.currentTarget.setPointerCapture?.(e.pointerId),onPointerUp:e=>{finishSeek();e?.currentTarget.blur()},onKeyUp:finishSeek,onBlur:finishSeek,onPointerCancel:()=>{draft.current=null;setPreview(null)}}),
        C.jsxs("div",{className:"mh-watch-row",children:[
          host&&btn(ui.paused?"Phát tiếp":"Tạm dừng",ui.paused?"▶":"❚❚",toggle),
          btn(ui.vol?"Tắt tiếng":"Bật tiếng",ui.vol?"🔊":"🔇",()=>volume()),
          C.jsx("input",{type:"range",min:0,max:1,step:.01,"aria-label":"Âm lượng",value:ui.vol,onPointerUp:e=>e.currentTarget.blur(),onChange:e=>volume(Number(e.target.value))}),
          C.jsx("span",{children:ui.dur===Infinity?"Trực tiếp":_mhStamp(when)+(canSeek?" / "+_mhStamp(ui.dur):"")}),
          btn("Phụ đề (C)","CC",()=>menu("cc"),{"aria-expanded":panel==="cc","aria-pressed":ui.cc>=0}),
          btn("Cài đặt","⚙",()=>menu("settings"),{"aria-expanded":panel==="settings"}),
          btn(lights?"Bật đèn":"Tắt đèn",lights?"☀":"☾",()=>light(x=>!x)),
          btn(focus?"Thu nhỏ":"Phóng to",focus?"⤢":"⛶",expand)
        ]})
      ]})
    ]});
}

// Picture quality of the hall and look speed are personal and stay on this device.
function _mhView(){
  let saved={};
  try{saved=JSON.parse(localStorage.getItem("mh-view"))||{}}catch{}
  const look=Number(saved.look);
  return {level:["auto","low","medium","high"].includes(saved.level)?saved.level:"auto",look:look>=.4&&look<=2.5?look:1};
}

function _SoloCinema({children,focus,fullscreen,exit,invite,media,playingLive,paused,pause,stop,
  share,shareAudio,play,url,setUrl,favorites,error,warning,ytFrame,toast,lights,setLights,
  scene,shared,host,copied,connection,connectionIssue,memberCount,hostAway,onPhysicalSeat,canSeat,reservedSeat,reconnect,reconnectRoom}){
  const trigger=ve.useRef(null);
  const [open,setOpen]=ve.useState(false),[seat,setSeat]=ve.useState("");
  const [started,setStarted]=ve.useState(false),[ended,setEnded]=ve.useState(false),[view,setView]=ve.useState(_mhView);
  const adjust=next=>setView(old=>{
    const v={...old,...next};
    try{localStorage.setItem("mh-view",JSON.stringify(v))}catch{}
    return v;
  });
  const source=playingLive?"live":media;
  const confirmed=ve.useRef(null);
  const startedPlayback=()=>{
    if(!source||confirmed.current===source)return;
    confirmed.current=source;
    setStarted(true);
    setEnded(false);
    setLights(true);
    setOpen(false);
  };
  ve.useEffect(()=>{
    if(!source||confirmed.current!==source){
      confirmed.current=null;
      setStarted(false);
      setEnded(false);
      setLights(false);
    }
  },[source]);
  ve.useEffect(()=>{
    if(!ytFrame.current)return;
    const receive=e=>{
      if(e.source!==ytFrame.current?.contentWindow||e.origin!=="https://www.youtube.com")return;
      try{
        const data=typeof e.data==="string"?JSON.parse(e.data):e.data;
        if(data?.info?.playerState===1||(data?.event==="onStateChange"&&data.info===1))startedPlayback();
      }catch{}
    };
    window.addEventListener("message",receive);
    return()=>window.removeEventListener("message",receive);
  },[source]);
  ve.useEffect(()=>{
    const close=e=>{
      if(e.key!=="Escape"||e.defaultPrevented||document.querySelector(".jarvis-panel"))return;
      if(open){setOpen(false);trigger.current?.focus()}
      else if(focus)fullscreen();
      else exit();
    };
    window.addEventListener("keydown",close);
    return()=>window.removeEventListener("keydown",close);
  },[open,focus,exit]);
  const action=(label,onClick,props={})=>C.jsx("button",{type:"button",onClick,...props,children:label});
  const dismissAfter=fn=>()=>{fn();setOpen(false)};
  const sources=favorites.filter(f=>typeof f?.url==="string"&&_validateMediaUrl(f.url).ok);
  return C.jsxs("div",{className:"mh-solo",role:"dialog","aria-modal":"true","aria-label":"Rạp Marvel",
    "data-seat":seat,"data-lights":lights?"off":"on","data-playing":started&&!paused,"data-shared":shared,"data-host":host,
    onPlaying:startedPlayback,onEnded:()=>{setLights(false);setStarted(false);setEnded(true);confirmed.current=null},
    children:[
      C.jsx(_MarvelHall,{focus,view,dim:lights ? (started&&!paused ? 0 : .16) : source&&!started&&!ended&&media?.kind!=="iframe" ? .62 : 1,countdown:null,playing:started,controls:scene,onSeat:id=>{setSeat(id);onPhysicalSeat(id)},canSeat,reservedSeat,guestSpawn:shared&&!host,children}),
      open&&C.jsxs("section",{className:"mh-dock",id:"mh-film-panel","aria-label":"Điều khiển phim",children:[
        C.jsxs("div",{className:"mh-dock-head",children:[
          C.jsx("strong",{children:"Màn chiếu"}),
          action("Rời rạp",exit,{className:"mh-leave"})
        ]}),
        host&&sources.length>0&&C.jsxs("select",{"aria-label":"Chọn nguồn phim yêu thích",value:"",onChange:e=>setUrl(e.target.value),children:[
          C.jsx("option",{value:"",disabled:true,children:"Chọn nguồn phim yêu thích"}),
          sources.map(f=>C.jsx("option",{value:f.url,children:(f.label||"Video")+" · "+f.url},f.url))
        ]}),
        host&&C.jsxs("form",{onSubmit:play,children:[
          C.jsx("input",{type:"text",inputMode:"url",value:url,onChange:e=>setUrl(e.target.value),
            "aria-label":"Link phim",placeholder:"Dán link phim hoặc YouTube…"}),
          C.jsx("button",{type:"submit",disabled:!url.trim(),children:"Phát"})
        ]}),
        error&&C.jsx("p",{role:"alert",children:error}),
        warning&&C.jsx("p",{role:"status",children:warning}),
        playingLive&&!shareAudio&&C.jsx("p",{role:"status",children:"Tab đang chia sẻ không có âm thanh."}),
        host&&source&&C.jsxs("div",{className:"mh-pair",children:[
          media?.kind!=="iframe"&&action(paused?"Phát tiếp":"Tạm dừng",pause),
          action(playingLive?"Dừng chiếu":"Dừng phát",stop)
        ]}),
        action(copied?"Đã sao chép link mời":shared?"Mời bạn":"Mời bạn / Xem chung",invite,{className:"mh-share"}),
        shared&&C.jsx("p",{role:"status",children:connection==="live"?(memberCount+" người trong rạp"+(host?" · Bạn là chủ rạp":"")):connection==="error"?(connectionIssue||"Chưa kết nối được phòng chung. Kiểm tra mạng rồi thử lại."):"Đang kết nối phòng chung…"}),
        shared&&!host&&C.jsx("p",{children:hostAway?"Chủ rạp không có trong phòng nên phim chưa điều khiển được. Nếu chủ rạp đã thoát hẳn, hãy xin link mời mới.":"Chủ rạp điều khiển phim. Bạn có thể di chuyển, ngồi ghế và xem cùng."}),
        shared&&connection==="error"&&action("Thử kết nối lại phòng",reconnectRoom,{className:"mh-share"}),
        shared&&!host&&connection==="live"&&action("Kết nối lại màn chiếu",reconnect),
        host&&!playingLive&&action("Live Tab / Màn hình",share,{className:"mh-share"}),
        C.jsxs("div",{className:"mh-pair",children:[
          action(focus?"Thu nhỏ":"Phóng to",dismissAfter(fullscreen),{title:focus?"Thu nhỏ (V)":"Phóng to màn chiếu (V)","aria-keyshortcuts":"V"}),
          action(lights?"Bật đèn":"Tắt đèn",()=>setLights(v=>!v))
        ]}),
        !focus&&C.jsxs("div",{className:"mh-pair",children:[
          action(seat?"Đứng dậy · "+seat:"Ngồi",dismissAfter(()=>scene.current?.toggleSeat())),
          action("Góc máy",()=>scene.current?.cycle()),
          action("Về lối giữa",dismissAfter(()=>scene.current?.reset()))
        ]}),
        !focus&&C.jsxs("div",{className:"mh-pair mh-view",children:[
          C.jsxs("label",{children:["Đồ họa rạp",C.jsxs("select",{value:view.level,
            // After a mouse or touch choice, give V, C, F and WASD back to the hall.
            onPointerDown:e=>{e.currentTarget.dataset.tap="1"},onKeyDown:e=>{delete e.currentTarget.dataset.tap},
            onChange:e=>{adjust({level:e.target.value});if(e.currentTarget.dataset.tap)e.currentTarget.blur()},children:[
            C.jsx("option",{value:"auto",children:"Tự động"}),C.jsx("option",{value:"low",children:"Nhẹ"}),
            C.jsx("option",{value:"medium",children:"Vừa"}),C.jsx("option",{value:"high",children:"Cao"})]})]}),
          C.jsxs("label",{children:["Tốc độ xoay",C.jsx("input",{type:"range",min:.4,max:2.5,step:.1,value:view.look,onChange:e=>adjust({look:Number(e.target.value)}),onPointerUp:e=>e.currentTarget.blur()})]})
        ]}),
        !focus&&C.jsx("p",{children:matchMedia("(pointer:coarse)").matches
          ?"Dùng cần để đi, vuốt để nhìn quanh. Chạm ghế để ngồi."
          :"C bật/tắt phụ đề rời · YouTube dùng nút CC · ← → tua 5 giây · WASD để đi · Kéo để xoay · Cuộn để thu phóng · F để ngồi hoặc đứng · V để phóng to/thu nhỏ màn chiếu. Bạn cũng có thể bấm vào ghế."})
      ]}),
      toast&&C.jsx("div",{role:"status",className:"mh-watch-toast",children:toast}),
      !focus&&!open&&action(seat?"Đứng dậy · F · "+seat:"Ngồi · F",()=>scene.current?.toggleSeat(),{className:"mh-seat-action","aria-label":seat?"Đứng dậy khỏi ghế":"Ngồi ghế gần nhất","aria-keyshortcuts":"F",title:seat?"Đứng dậy (F)":"Ngồi ghế gần nhất (F) hoặc bấm trực tiếp ghế trong rạp"}),
      action("🎬 Phim",()=>setOpen(v=>!v),{ref:trigger,className:"mh-film","aria-expanded":open,"aria-controls":"mh-film-panel"})
    ]});
}

function _WatchPartyModal({open:o,onClose:cl,initialRoom:initR,initialTheme:initT,initialHost:initH,direct,accountName:accName,onCinemaStateChange:_onCS}){
  const _initResolved=_resolveInviteParams(initR,initT);
  const directMarvelInvite=Boolean(initR)&&_initResolved.theme==="marvel";
  const [step,setStep]=ve.useState(direct?"solo":directMarvelInvite?"joining":"lobby");
  const directJoinAttempt=ve.useRef(false);
  const [party,setParty]=ve.useState(Boolean(initR));
  const solo=step==="solo";
  const marvelSceneRef=ve.useRef(null),physicalSeatRef=ve.useRef("");
  const remotePoses=ve.useRef(new Map());
  const captureSession=ve.useRef(0);
  const [themeId,setThemeId]=ve.useState(_initResolved.theme);
  ve.useEffect(()=>{_onCS&&_onCS({open:Boolean(o),step,theme:themeId})},[o,step,themeId]);
  const [nick,setNick]=ve.useState(()=>{try{return localStorage.getItem("wp_nick_v1")||""}catch{return""}});
  const [selectedSeat,setSelectedSeat]=ve.useState("D06");
  const [roomCode,setRoomCode]=ve.useState(_initResolved.room);
  const [lobbyErr,setLobbyErr]=ve.useState("");
  const [isHost,setIsHost]=ve.useState(Boolean(direct));
  const [members,setMembers]=ve.useState([]);const [lobbyMembers,setLobbyMembers]=ve.useState([]);
  const activeRoomRef=ve.useRef({code:"",theme:"",host:""});
  // This viewer's key pair, a new one for every room.
  const keyRef=ve.useRef(null),[keyReady,setKeyReady]=ve.useState(!1);
  ve.useEffect(()=>{
    if(!o||themeId!=="marvel"||keyRef.current)return;
    let alive=!0;
    _newKey().then(k=>{if(alive){keyRef.current=k;setKeyReady(!0)}}).catch(()=>{if(alive)setLobbyErr("Trình duyệt này không tạo được khóa bảo vệ phòng. Hãy mở Marvel Tracker bằng https hoặc cập nhật trình duyệt.")});
    return()=>{alive=!1};
  },[o,themeId,step]);
  const _stampWp=p=>({...p,room:activeRoomRef.current.code,cinema:activeRoomRef.current.theme});
  ve.useEffect(()=>{
    if(!o||step!=="lobby"||(themeId==="marvel"&&!party)){setLobbyMembers([]);return}
    const rawTrim=roomCode.trim();
    const code=(rawTrim?_normCode(rawTrim,themeId):myFixedCode).toUpperCase();
    const codeTheme=_getRoomTheme(code);
    if(!codeTheme||codeTheme!==themeId){setLobbyMembers([]);return}
    const sb=_getPreviewClient();
    if(!sb)return;
    const pCh=sb.channel("watch-party-"+code,{config:{presence:{key:"preview_"+peerIdRef.current}}});
    const readP=()=>{
      const st=pCh.presenceState();
      const arr=[];
      for(const [k,v] of Object.entries(st)){
        if(k.startsWith("preview_"))continue;
        const meta=v[0]||{};
        if(meta.name||meta.seat)arr.push({id:k,name:meta.name||"Fan",host:!!meta.host,seat:meta.seat||"D06"});
      }
      setLobbyMembers(arr);
    };
    pCh.on("presence",{event:"sync"},readP);
    pCh.on("presence",{event:"join"},readP);
    pCh.on("presence",{event:"leave"},readP);
    pCh.on("broadcast",{event:"wp-iam"},({payload:p})=>{
      if(!p||!p.id)return;
      if((p.room&&p.room!==code)||(p.cinema&&p.cinema!==themeId))return;
      setLobbyMembers(prev=>[...prev.filter(x=>x.id!==p.id),p]);
    });
    pCh.on("broadcast",{event:"wp-bye"},({payload:p})=>{
      if(!p||!p.id)return;
      if((p.room&&p.room!==code)||(p.cinema&&p.cinema!==themeId))return;
      setLobbyMembers(prev=>prev.filter(x=>x.id!==p.id));
    });
    pCh.subscribe(st=>{
      if(st==="SUBSCRIBED"){
        pCh.send({type:"broadcast",event:"wp-who",payload:{from:"preview_"+peerIdRef.current,room:code,cinema:themeId}});
      }
    });
    return()=>{try{sb.removeChannel(pCh)}catch{}};
  },[o,step,roomCode,themeId,party]);
  const [msgs,setMsgs]=ve.useState([]);
  const [chatTxt,setChatTxt]=ve.useState("");
  const [floats,setFloats]=ve.useState([]);
  const [copied,setCopied]=ve.useState(!1);const [copiedCode,setCopiedCode]=ve.useState(!1);const [hostCode,setHostCode]=ve.useState(()=>"MCU-"+Math.floor(1000+Math.random()*9000));const regenCode=tid=>{const pf=(tid==="t1"?"T1":"MCU");setHostCode(pf+"-"+Math.floor(1000+Math.random()*9000))};ve.useEffect(()=>{const pf=themeId==="t1"?"T1":"MCU";setHostCode(prev=>prev.startsWith(pf+"-")?prev:pf+"-"+Math.floor(1000+Math.random()*9000))},[themeId]);
  const [streaming,setStreaming]=ve.useState(!1);
  const [remoteLive,setRemoteLive]=ve.useState(!1);
  const [remoteMuted,setRemoteMuted]=ve.useState(!1);const [viewerVol,setViewerVol]=ve.useState(100);const [streamQuality,setStreamQuality]=ve.useState("720p");const streamQualityRef=ve.useRef("720p");ve.useEffect(()=>{streamQualityRef.current=streamQuality},[streamQuality]);
  const [shareAudioOk,setShareAudioOk]=ve.useState(!0);
  const [shareSurface,setShareSurface]=ve.useState("");
  const [rtcState,setRtcState]=ve.useState("idle");
  const [rtcStats,setRtcStats]=ve.useState(null);
  const [linkStatus,setLinkStatus]=ve.useState({state:"idle",msg:"",suggestLiveTab:!1});
  const [driftWarn,setDriftWarn]=ve.useState("");
  const [cinemaErrors,setCinemaErrors]=ve.useState([]);
  const pushCinemaErr=(code,msg)=>setCinemaErrors(p=>[{id:Date.now()+"_"+Math.random(),code,msg,time:new Date().toTimeString().slice(0,5)},...p].slice(0,8));
  const [watchQueue,setWatchQueue]=ve.useState([]);
  const [linkHistory,setLinkHistory]=ve.useState(()=>{try{const x=JSON.parse(localStorage.getItem("wp_link_hist_v1")||"[]");return Array.isArray(x)?x:[]}catch{return[]}});
  const [favSources,setFavSources]=ve.useState(()=>{try{const x=JSON.parse(localStorage.getItem("wp_fav_src_v1")||"[]");return Array.isArray(x)?x:[]}catch{return[]}});
  const [queueModalOpen,setQueueModalOpen]=ve.useState(!1);
  const [queueTab,setQueueTab]=ve.useState("queue");
  const addLinkHistory=(url,label)=>{
    setLinkHistory(prev=>{
      const next=[{url,label,ts:new Date().toTimeString().slice(0,5)},...prev.filter(x=>x.url!==url)].slice(0,12);
      try{localStorage.setItem("wp_link_hist_v1",JSON.stringify(next))}catch{}
      return next;
    });
  };
  const toggleFavSource=(url,label)=>{
    setFavSources(prev=>{
      const exists=prev.some(x=>x.url===url);
      const next=exists?prev.filter(x=>x.url!==url):[{url,label},...prev].slice(0,12);
      try{localStorage.setItem("wp_fav_src_v1",JSON.stringify(next))}catch{}
      return next;
    });
  };
  const addToQueue=raw=>{
    const chk=_validateMediaUrl(raw);
    if(!chk.ok){_showKbToast("⚠️ "+chk.msg);return;}
    setWatchQueue(p=>[...p,{id:Date.now()+"_"+Math.random(),url:chk.parsed.url,label:chk.parsed.label}]);
    _showKbToast("➕ Đã thêm vào hàng đợi ("+chk.parsed.label+")");
  };
  const pendingIceRef=ve.useRef(new Map());
  const offerTsRef=ve.useRef(new Map());
  const rtcRetryRef=ve.useRef(0);
  const rtcTimeoutRef=ve.useRef(null);
  const shareBusyRef=ve.useRef(!1);
  const lastBytesRef=ve.useRef({bytes:0,ts:0});
  const [ytInput,setYtInput]=ve.useState("");
  const [ytId,setYtId]=ve.useState(null);const [extMedia,setExtMedia]=ve.useState(null);const extMediaRef=ve.useRef(null);ve.useEffect(()=>{extMediaRef.current=extMedia},[extMedia]);const extVideoRef=ve.useRef(null);const [isPaused,setIsPaused]=ve.useState(!1);const isPausedRef=ve.useRef(!1);ve.useEffect(()=>{isPausedRef.current=isPaused},[isPaused]);const [mediaErr,setMediaErr]=ve.useState("");const [mediaLoading,setMediaLoading]=ve.useState(!1);const ytFrameRef=ve.useRef(null);const ytPosRef=ve.useRef(0);const ytTickRef=ve.useRef(null);
  const transportRef=ve.useRef(null),ytVolume=ve.useRef(100);
  // Follow native YouTube controls even in a private hall, before inviting anyone.
  ve.useEffect(()=>{
    if(!o||themeId!=="marvel"||!ytId)return;
    const frame=ytFrameRef.current;
    if(!frame)return;
    const read=e=>{
      if(e.source!==frame.contentWindow||e.origin!=="https://www.youtube.com")return;
      try{
        const data=typeof e.data==="string"?JSON.parse(e.data):e.data;
        const i=data?.info;
        if(typeof i?.muted==="boolean")_ytMutedRef.current=i.muted;
        if(Number.isFinite(i?.volume))ytVolume.current=i.volume;
        if(!isHostRef.current)return;
        if(Number.isFinite(i?.currentTime))ytPosRef.current=i.currentTime;
        const state=data?.event==="onStateChange"?i:i?.playerState;
        if([0,1,2].includes(state)&&isPausedRef.current!==(state!==1)){
          isPausedRef.current=state!==1;setIsPaused(state!==1);
        }
      }catch{}
    };
    window.addEventListener("message",read);
    return()=>window.removeEventListener("message",read);
  },[o,themeId,ytId]);

  ve.useEffect(()=>{
    const v=extVideoRef.current;
    if(!v||!extMedia||(extMedia.kind!=="video"&&extMedia.kind!=="hls")){setMediaErr("");setMediaLoading(!1);return;}
    let hlsInst=null,cancelled=!1;
    setMediaErr("");setMediaLoading(!0);
    const safePlay=el=>{
      if(!el||cancelled||(extMedia.groupStart&&rtStatus==="live"))return;
      el.play().catch(()=>{
        if(cancelled||!el)return;
        el.muted=!0;setRemoteMuted(!0);
        el.play().catch(()=>{});
      });
    };
    const onErr=()=>{
      if(cancelled)return;
      setMediaLoading(!1);
      const offline=typeof navigator!=="undefined"&&navigator.onLine===!1;
      setMediaErr(offline?"Mất kết nối mạng — không thể tải nguồn video.":"Không thể phát video này (lỗi 404, chặn CORS/quyền truy cập hoặc định dạng không hỗ trợ).");
      setStatusTxt("⚠️ Lỗi tải video — kiểm tra lại link hoặc dùng 📺 Live Tab.");
    };
    const onPlay=()=>{if(!cancelled){setMediaLoading(!1);setMediaErr("");}};
    const onWait=()=>{if(!cancelled)setMediaLoading(!0);};
    v.addEventListener("error",onErr);
    v.addEventListener("playing",onPlay);
    v.addEventListener("canplay",onPlay);
    v.addEventListener("waiting",onWait);
    const attach=()=>{
      if(extMedia.kind==="hls"){
        if(v.canPlayType("application/vnd.apple.mpegurl")){
          v.src=extMedia.url;v.load();safePlay(v);
        }else if(window.Hls&&window.Hls.isSupported()){
          hlsInst=new window.Hls();
          if(themeId==="marvel"){
            v._mhHls=hlsInst;
            for(const name of ["MANIFEST_PARSED","LEVEL_SWITCHED","SUBTITLE_TRACKS_UPDATED","SUBTITLE_TRACK_SWITCH"]){
              const event=window.Hls.Events[name];
              if(event)hlsInst.on(event,()=>{if(!cancelled)v.dispatchEvent(new Event("mh-tracks"))});
            }
          }
          hlsInst.on(window.Hls.Events.ERROR,(_,d)=>{
            if(d&&d.fatal&&!cancelled){
              setMediaLoading(!1);
              setMediaErr(d.type==="networkError"?"Không thể tải luồng HLS (.m3u8) — lỗi mạng, 404 hoặc bị chặn CORS.":"Lỗi giải mã luồng HLS (.m3u8).");
            }
          });
          hlsInst.loadSource(extMedia.url);hlsInst.attachMedia(v);
          hlsInst.on(window.Hls.Events.MANIFEST_PARSED,()=>safePlay(v));
        }else{
          const sc=document.createElement("script");
          sc.src="https://cdn.jsdelivr.net/npm/hls.js@1/dist/hls.min.js";
          sc.onerror=()=>{if(!cancelled){setMediaLoading(!1);setMediaErr("Mất kết nối mạng — không thể tải bộ phát HLS (hls.js).");}};
          sc.onload=()=>{
            if(!cancelled&&window.Hls&&window.Hls.isSupported()&&extVideoRef.current){
              hlsInst=new window.Hls();
          if(themeId==="marvel"){
            v._mhHls=hlsInst;
            for(const name of ["MANIFEST_PARSED","LEVEL_SWITCHED","SUBTITLE_TRACKS_UPDATED","SUBTITLE_TRACK_SWITCH"]){
              const event=window.Hls.Events[name];
              if(event)hlsInst.on(event,()=>{if(!cancelled)v.dispatchEvent(new Event("mh-tracks"))});
            }
          }
              hlsInst.on(window.Hls.Events.ERROR,(_,d)=>{
                if(d&&d.fatal&&!cancelled){
                  setMediaLoading(!1);
                  setMediaErr(d.type==="networkError"?"Không thể tải luồng HLS (.m3u8) — lỗi mạng, 404 hoặc bị chặn CORS.":"Lỗi giải mã luồng HLS (.m3u8).");
                }
              });
              hlsInst.loadSource(extMedia.url);hlsInst.attachMedia(extVideoRef.current);
              hlsInst.on(window.Hls.Events.MANIFEST_PARSED,()=>safePlay(extVideoRef.current));
            }
          };
          document.head.appendChild(sc);
        }
      }else{
        v.src=extMedia.url;v.load();safePlay(v);
      }
    };
    attach();
    return()=>{
      cancelled=!0;
      v.removeEventListener("error",onErr);
      v.removeEventListener("playing",onPlay);
      v.removeEventListener("canplay",onPlay);
      v.removeEventListener("waiting",onWait);
      if(hlsInst&&v._mhHls===hlsInst)delete v._mhHls;
      if(hlsInst){try{hlsInst.destroy()}catch{}}
      try{v.pause();v.removeAttribute("src");v.load();}catch{}
    };
  },[extMedia]);
  ve.useEffect(()=>{
    if(ytTickRef.current)clearInterval(ytTickRef.current);
    if((themeId!=="marvel")&&ytId&&!isPaused){
      ytTickRef.current=setInterval(()=>{ytPosRef.current+=1},1000);
    }
    return()=>{if(ytTickRef.current)clearInterval(ytTickRef.current)};
  },[themeId,step,ytId,isPaused]);
  const [statusTxt,setStatusTxt]=ve.useState("");const [rtStatus,setRtStatus]=ve.useState("connecting");
  const [rtIssue,setRtIssue]=ve.useState("");const roomRetryRef=ve.useRef(false);
  const [viewMode,setViewMode]=ve.useState("cinema3d"); // "cinema3d" | "focus"
  const [sideTab,setSideTab]=ve.useState("chat"); // "chat" | "audience"
  const [fxModalOpen,setFxModalOpen]=ve.useState(!1);
  const [activeFx,setActiveFx]=ve.useState(null);
  const [ambientDim,setAmbientDim]=ve.useState(70);const [lightsOff,setLightsOff]=ve.useState(!1);
  const [mvTab,setMvTab]=ve.useState("playback");
  const [mvPanelOpen,setMvPanelOpen]=ve.useState(!0);
  const [mvCountdown,setMvCountdown]=ve.useState(null);
  const mvCdTimerRef=ve.useRef(null);
  const runMvCountdown=()=>{
    if(mvCdTimerRef.current)clearInterval(mvCdTimerRef.current);
    let n=3;setMvCountdown(3);
    mvCdTimerRef.current=setInterval(()=>{
      n-=1;
      if(n>0){setMvCountdown(n);}
      else if(n===0){setMvCountdown("ACTION");}
      else{clearInterval(mvCdTimerRef.current);mvCdTimerRef.current=null;setMvCountdown(null);}
    },950);
  };
  const handleTriggerCountdown=()=>{
    if(!isHostRef.current||themeRef.current!=="marvel")return;
    runMvCountdown();
    if(chRef.current)chRef.current.send({type:"broadcast",event:"wp-countdown",payload:_stampWp({from:peerIdRef.current})});
  };
  const handleMvStoneReact=st=>{
    handleReact("💎 "+st.name+" ("+st.vi+")");
  };
  // T1 Legacy Arena state
  const [t1Light,setT1Light]=ve.useState("standby");
  const [t1SidebarOpen,setT1SidebarOpen]=ve.useState(!0);
  const [t1Tab,setT1Tab]=ve.useState("playback");
  const [t1PanelOpen,setT1PanelOpen]=ve.useState(!0);
  const [t1IntroOpen,setT1IntroOpen]=ve.useState(!1);
  const [t1Showcase,setT1Showcase]=ve.useState({open:!1,tab:"hof",year:2025});
  const [t1BootUid,setT1BootUid]=ve.useState(0);
  ve.useEffect(()=>{if(themeId==="t1"&&step==="room")setT1BootUid(Date.now())},[streaming,remoteLive,ytId,extMedia,themeId,step]);
  const focusT1LinkInput=()=>{
    setT1Tab("playback");setT1PanelOpen(!0);
    setTimeout(()=>{const el=document.querySelector('input[placeholder*="Dán link YouTube"]');if(el)el.focus();},80);
  };
  const [lightstickOn,setLightstickOn]=ve.useState(!1);const [outfitId,setOutfitId]=ve.useState(()=>{try{return localStorage.getItem("wp_outfit_v1")||"t1red"}catch{return"t1red"}});const outfitRef=ve.useRef(outfitId);ve.useEffect(()=>{outfitRef.current=outfitId;try{localStorage.setItem("wp_outfit_v1",outfitId)}catch{}},[outfitId]);const [seatBubbles,setSeatBubbles]=ve.useState({});const [seatActions,setSeatActions]=ve.useState({});
  const showSeatBubble=(seat,text)=>{
    if(!seat||!text)return;
    const bid=Date.now()+"_"+Math.random();
    setSeatBubbles(p=>({...p,[seat]:{id:bid,text:String(text).slice(0,48)}}));
    setTimeout(()=>setSeatBubbles(p=>p[seat]?.id===bid?Object.fromEntries(Object.entries(p).filter(([k])=>k!==seat)):p),4600);
  };
  const triggerSeatAction=(pid,act)=>{
    if(!pid||!act)return;
    setSeatActions(p=>({...p,[pid]:act}));
    setTimeout(()=>setSeatActions(p=>{const n={...p};delete n[pid];return n}),3000);
  };const [avatar,setAvatar]=ve.useState(()=>{try{return localStorage.getItem("wp_avatar_v1")||"🐐"}catch{return"🐐"}});const avatarRef=ve.useRef(avatar);ve.useEffect(()=>{avatarRef.current=avatar;try{localStorage.setItem("wp_avatar_v1",avatar)}catch{}},[avatar]);const [onOxygen,setOnOxygen]=ve.useState(!1);const [bpm,setBpm]=ve.useState(158);const onOxyRef=ve.useRef(!1);const [oxyCrawlers,setOxyCrawlers]=ve.useState([]);const spawnCrawler=(who,seat)=>{const id=Date.now()+"_"+Math.random();setOxyCrawlers(p=>[...p.slice(-4),{id,who,seat,phase:"crawl"}]);setTimeout(()=>setOxyCrawlers(p=>p.map(x=>x.id===id?{...x,phase:"breathe"}:x)),2500);setTimeout(()=>setOxyCrawlers(p=>p.filter(x=>x.id!==id)),8500)};ve.useEffect(()=>{onOxyRef.current=onOxygen;if(!onOxygen)return;const iv=setInterval(()=>setBpm(148+Math.floor(Math.random()*38)),900);return()=>clearInterval(iv)},[onOxygen]);

  const peerIdRef=ve.useRef("p_"+Math.random().toString(36).slice(2,10));
  const chRef=ve.useRef(null);
  const localStreamRef=ve.useRef(null);
  const pcsRef=ve.useRef(new Map());
  const localVideoRef=ve.useRef(null);
  const remoteVideoRef=ve.useRef(null);const remoteStreamRef=ve.useRef(null);
  ve.useEffect(()=>{
    if(remoteLive&&remoteStreamRef.current&&remoteVideoRef.current){
      if(remoteVideoRef.current.srcObject!==remoteStreamRef.current){
        remoteVideoRef.current.srcObject=remoteStreamRef.current;
      }
      remoteVideoRef.current.play().catch(()=>{
        if(remoteVideoRef.current){
          remoteVideoRef.current.muted=!0;
          setRemoteMuted(!0);
          remoteVideoRef.current.play().catch(()=>{});
        }
      });
    }
  },[remoteLive,viewMode]);
  ve.useEffect(()=>{
    if(solo&&isPausedRef.current)return;
    if(streaming&&localStreamRef.current&&localVideoRef.current){
      if(localVideoRef.current.srcObject!==localStreamRef.current){
        localVideoRef.current.srcObject=localStreamRef.current;
      }
      localVideoRef.current.play().catch(()=>{});
    }
  },[streaming,viewMode]);
  const chatEndRef=ve.useRef(null);
  const fxTimerRef=ve.useRef(null);
  const isHostRef=ve.useRef(!1);
  const nickRef=ve.useRef("");
  const seatRef=ve.useRef("D06");
  const themeRef=ve.useRef(themeId);const ytIdRef=ve.useRef(null);const membersRef=ve.useRef([]);const msgsRef=ve.useRef([]);ve.useEffect(()=>{msgsRef.current=msgs},[msgs]);
  ve.useEffect(()=>{ytIdRef.current=ytId},[ytId]);
  ve.useEffect(()=>{membersRef.current=members},[members]);
  ve.useEffect(()=>{
    if(step!=="lobby"||lobbyMembers.length===0)return;
    const takenSet=new Set(lobbyMembers.map(m=>m.seat));
    if(takenSet.has(selectedSeat)){
      const prefs=["D05","D07","D04","D08","C06","C05","C07","E06","E05","E07"];
      let pick=prefs.find(s=>!takenSet.has(s));
      if(!pick){
        outer:for(const rw of _SEAT_ROWS){for(const cl of _SEAT_COLS){const s=_fmtSeat(rw,cl);if(!takenSet.has(s)){pick=s;break outer}}}
      }
      if(pick)setSelectedSeat(pick);
    }
  },[lobbyMembers,step]);

  ve.useEffect(()=>{themeRef.current=themeId},[themeId]);
  ve.useEffect(()=>{isHostRef.current=isHost},[isHost]);
  ve.useEffect(()=>{nickRef.current=nick},[nick]);
  ve.useEffect(()=>{seatRef.current=selectedSeat},[selectedSeat]);
  ve.useEffect(()=>{const res=_resolveInviteParams(initR,initT);if(initR)setRoomCode(res.room);setThemeId(res.theme);setLobbyErr("")},[initR,initT]);ve.useEffect(()=>{if(accName)setNick(accName)},[accName]);
  ve.useEffect(()=>{if(themeId==="marvel"&&chatEndRef.current){
    const log=chatEndRef.current.parentElement;
    log.scrollTop=log.scrollHeight;
  }else if(chatEndRef.current)chatEndRef.current.scrollIntoView({behavior:"smooth"})},[msgs]);
  ve.useEffect(()=>{
    const onFs=()=>{if(!document.fullscreenElement)setViewMode("cinema3d")};
    document.addEventListener("fullscreenchange",onFs);
    return()=>document.removeEventListener("fullscreenchange",onFs);
  },[]);
  const toggleTrueFullscreen=async()=>{
    if(viewMode==="cinema3d"){
      setViewMode("focus");
      try{if(!document.fullscreenElement&&document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen()}catch{}
    }else{
      setViewMode("cinema3d");
      try{if(document.fullscreenElement&&document.exitFullscreen)await document.exitFullscreen()}catch{}
    }
  };

  const spawnFloat=emoji=>{
    const id=Date.now()+"_"+Math.random();
    const left=10+Math.floor(Math.random()*80);
    setFloats(p=>[...p.slice(-18),{id,emoji,left}]);
    setTimeout(()=>setFloats(p=>p.filter(x=>x.id!==id)),2500);
  };

  const triggerFxDisplay=payload=>{
    if(fxTimerRef.current)clearTimeout(fxTimerRef.current);
    setActiveFx({...payload,uid:Date.now()});
    if(payload?.fx?.id==="assemble"||payload?.fx?.id==="worlds_victory"||payload?.fx?.id==="championship_red"){triggerSeatAction(peerIdRef.current,"cheer");membersRef.current.forEach(m=>triggerSeatAction(m.id,"cheer"));}
    fxTimerRef.current=setTimeout(()=>setActiveFx(null),6500);
  };

  const cleanupRoom=()=>{
    setRtIssue("");roomRetryRef.current=false;
    remotePoses.current.clear();marvelSceneRef.current?.setPeers([]);
    captureSession.current++;
    if(fxTimerRef.current){clearTimeout(fxTimerRef.current);fxTimerRef.current=null}if(mvCdTimerRef.current){clearInterval(mvCdTimerRef.current);mvCdTimerRef.current=null}if(rtcTimeoutRef.current){clearTimeout(rtcTimeoutRef.current);rtcTimeoutRef.current=null}if(ytTickRef.current){clearInterval(ytTickRef.current);ytTickRef.current=null}setMvCountdown(null);setT1IntroOpen(!1);setT1Showcase({open:!1,tab:"hof",year:2025});
    for(const pc of pcsRef.current.values()){try{pc.close()}catch{}}
    pcsRef.current.clear();pendingIceRef.current.clear();offerTsRef.current.clear();rtcRetryRef.current=0;shareBusyRef.current=!1;stoppedFilm.current=!1;
    if(localStreamRef.current){
      localStreamRef.current.getTracks().forEach(t=>t.stop());
      localStreamRef.current=null;
    }
    remoteStreamRef.current=null;
    const prevRoom=activeRoomRef.current;
    if(chRef.current){
      const ch=chRef.current,close=()=>{try{_getWpClient()?.removeChannel(ch)}catch{}};
      let bye;
      try{bye=ch.send({type:"broadcast",event:"wp-bye",payload:{id:peerIdRef.current,room:prevRoom.code,cinema:prevRoom.theme}})}catch{}
      // A Marvel goodbye is signed first, which takes a moment.
      if(prevRoom.theme==="marvel")Promise.race([bye,new Promise(r=>setTimeout(r,300))]).catch(()=>{}).then(close);
      else close();
      chRef.current=null;
      if(prevRoom.theme==="marvel"){keyRef.current=null;setKeyReady(!1)}
    }
    activeRoomRef.current={code:"",theme:"",host:""};
    try{if(document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen()}catch{}if(localVideoRef.current)localVideoRef.current.srcObject=null;if(remoteVideoRef.current)remoteVideoRef.current.srcObject=null;if(extVideoRef.current){try{extVideoRef.current.pause();extVideoRef.current.src=""}catch{}}extMediaRef.current=null;ytPosRef.current=0;setViewMode("cinema3d");setStreaming(!1);setRemoteLive(!1);setYtId(null);setExtMedia(null);setMediaErr("");setMediaLoading(!1);setLinkStatus({state:"idle",msg:"",suggestLiveTab:!1});setShareAudioOk(!0);setShareSurface("");setRtcState("idle");setRtcStats(null);setDriftWarn("");setMembers([]);setMsgs([]);setChatTxt("");setYtInput("");setFloats([]);setSeatBubbles({});setSeatActions({});setOxyCrawlers([]);setCinemaErrors([]);setWatchQueue([]);setQueueModalOpen(!1);setRtStatus("connecting");setStatusTxt("");setActiveFx(null);setFxModalOpen(!1);setOnOxygen(!1);onOxyRef.current=!1;setIsPaused(!1);isPausedRef.current=!1;
  };

  const enterSolo=()=>{
    setThemeId("marvel");themeRef.current="marvel";
    setParty(false);setRoomCode("");setLobbyErr("");
    setIsHost(true);isHostRef.current=true;
    setLightsOff(false);setStep("solo");
  };
  const leaveSolo=()=>{
    physicalSeatRef.current="";cleanupRoom();setIsHost(false);isHostRef.current=false;
    setLightsOff(false);setStep("lobby");
  };
  const inviteFromSolo=async()=>{
    const active=activeRoomRef.current.code;
    if(active){void copyInviteFor(active,"marvel");return;}
    if(!_getWpClient()){_showKbToast("Chưa kết nối được dịch vụ phòng chung.");return;}
    const fresh=keyRef.current;
    if(!fresh){_showKbToast("Chưa mở được phòng chung an toàn. Hãy thử lại sau giây lát.");return;}
    const key=await _hostKey(fresh);
    // A second click came through first.
    if(keyRef.current!==fresh||activeRoomRef.current.code)return;
    keyRef.current=key;
    const code=key.code||"MCU-"+(100000+Math.floor(Math.random()*900000));
    if(key.code)_showKbToast("Đã mở lại phòng cũ. Bạn bè còn ở trong phòng sẽ xem tiếp cùng bạn.",4000);
    // Every opening starts the 12 hours again, so a room in use is never forgotten.
    if(_ownsRoom)_roomStore("readwrite",s=>s.put({...key,code,at:Date.now()},"room")).catch(()=>{});
    setParty(true);setHostCode(code);
    enterRoom(code,true,"marvel",physicalSeatRef.current,solo);
    void copyInviteFor(code,"marvel");
  };
  ve.useEffect(()=>{
    if(o)return;
    if(solo)leaveSolo();
    if(!initR)setParty(false);
  },[o]);
  ve.useEffect(()=>{if(!o&&step==="room"){cleanupRoom();setRoomCode("");setStep("lobby")}},[o]);
  ve.useEffect(()=>()=>cleanupRoom(),[]);

  // Small pose packets, only while another viewer is present; idle clients send a slow keepalive.
  ve.useEffect(()=>{
    if(!o||step!=="room"||themeId!=="marvel"||rtStatus!=="live"||members.length<2)return;
    // Repeat the first packets: they can overtake the presence update that
    // introduces this viewer, and unknown senders are ignored.
    let previous="",sent=0;const began=Date.now();
    const sendPose=()=>{
      const scene=marvelSceneRef.current,ch=chRef.current;
      if(!scene||!ch)return;
      const pose=scene.getPose(),key=JSON.stringify(pose),now=Date.now();
      if(key===previous&&now-sent<(now-began<3000?450:2000))return;
      previous=key;sent=now;
      ch.send({type:"broadcast",event:"wp-pose",payload:_stampWp({from:peerIdRef.current,...pose})}).catch(()=>{});
    };
    sendPose();const timer=setInterval(sendPose,160);return()=>clearInterval(timer);
  },[o,step,themeId,rtStatus,members.length]);

  // Each browser has its own monotonic time origin. Match the host clock
  // with a targeted round trip instead of assuming matching system clocks.
  const filmClock=ve.useRef(null);
  ve.useEffect(()=>{
    if(!o||step!=="room"||themeId!=="marvel"||rtStatus!=="live")return;
    const video=extVideoRef.current,frame=ytFrameRef.current;
    if(!(ytId&&frame)&&!(video&&["video","hls"].includes(extMedia?.kind)))return;
    const ch=chRef.current,me=peerIdRef.current;
    if(!ch)return;
    // A compact media discriminator keeps old snapshots off the next film.
    let media=0;
    for(const c of (ytId||extMedia.url))media=(Math.imul(media,31)+c.charCodeAt(0))|0;
    const now=()=>performance.now(),abort=new AbortController();
    const listen=(el,name,fn)=>el?.addEventListener(name,fn,{signal:abort.signal});
    let seekCost=.145,pending=-1,offset=null,latest=null,lastSeek=-Infinity,lastProbe=-Infinity;
    let yt=null,ytState=-1,rateTimer,lastSent=-Infinity,previousHost="";
    let ytRate=1,baseRate=1,lastYtRate=-Infinity;
    const send=(event,data)=>{
      if(ch===chRef.current)ch.send({type:"broadcast",event,payload:_stampWp({from:me,media,page:performance.timeOrigin,...data})}).catch(()=>{});
    };
    // The initial barrier only applies to files started with viewers present.
    // Joining an existing session never stops the film for the host.
    const waiting=new Set(membersRef.current.map(m=>m.id).filter(id=>id!==me));
    let barrier=!!(isHost&&video&&extMedia?.groupStart&&video.paused&&video.currentTime<.01);
    let actionTimer=0,act=null,startTimer=0,lastAction=-Infinity;
    const samples=[],leadByViewer=new Map();
    // A host who reloads keeps the same id but starts a new clock.
    const meet=p=>{
      const host=p.from+(p.page||"");
      if(previousHost===host)return;
      const returned=previousHost;
      previousHost=host;latest=null;offset=null;samples.length=0;lastAction=-Infinity;
      if(returned)probe(true);
    };
    const scheduleAction=(paused,at,sec)=>{
      if(!Number.isFinite(at)||at<=lastAction)return;
      lastAction=at;
      clearTimeout(actionTimer);
      const wait=isHost?at-now():offset===null?0:at-(now()+offset);
      act=()=>{
        actionTimer=0;
        if(ch!==chRef.current||isHost!==isHostRef.current)return;
        latest=null;resetRate();
        if(Number.isFinite(sec)){lastSeek=now();applyLocalSeek(sec)}
        else applyLocalPauseState(paused);
      };
      actionTimer=setTimeout(act,Math.max(0,Math.min(350,wait)));
    };
    const command=(paused,sec)=>{
      if(!isHost||membersRef.current.length<2)return false;
      if(barrier||actionTimer)return true;
      // Schedule one shared deadline. A departed viewer cannot keep the
      // room waiting. A slow link can never add more than 300ms per control.
      let lead=80;
      for(const member of membersRef.current){
        if(member.id!==me)lead=Math.max(lead,leadByViewer.get(member.id)??230);
      }
      const at=now()+lead;
      if(Number.isFinite(sec))send("wp-seek",{at,sec});
      else send("wp-pause",{at,paused});
      scheduleAction(paused,at,sec);
      return true;
    };
    const launch=(force=false)=>{
      if(!barrier||(!force&&(waiting.size||video.readyState<3)))return;
      barrier=false;clearTimeout(startTimer);
      if(!command(false))applyLocalPauseState(false);
    };
    const probe=(ready=false)=>{
      if(isHost||(!ready&&now()-lastProbe<350))return;
      lastProbe=pending=now();
      const rtt=samples.length?Math.min(...samples.map(s=>s.rtt)):null;
      send("wp-clock",{echo:pending,rtt,ready:!!(video&&video.readyState>=3)});
    };
    const position=()=>{
      if(video)return video.readyState>=1&&Number.isFinite(video.currentTime)?video.currentTime:null;
      if(!yt||ytState===1&&now()-yt.at>2000)return null;
      return yt.sec+(ytState===1?(now()-yt.at)*.001*ytRate:0);
    };
    const transmit=(request)=>{
      if(!isHost||!isHostRef.current||video?.seeking||(!request&&actionTimer))return;
      const sec=position();
      if((sec===null&&!barrier)||(!request&&now()-lastSent<35&&video&&!video.paused&&video.readyState<3))return;
      lastSent=now();
      const paused=video?video.paused:ytState===1?false:ytState===2||ytState===0||isPausedRef.current;
      const running=video?!paused&&!video.seeking&&video.readyState>=3:!paused&&ytState===1;
      send("wp-sync",{sec:sec??0,paused,running,rate:video?_mhRate(video.playbackRate):ytRate,clock:lastSent,...(request?{to:request.from,echo:request.echo}:{})});
    };
    const resetRate=()=>{
      clearTimeout(rateTimer);
      if(video&&video.playbackRate!==baseRate)video.playbackRate=baseRate;
    };
    const align=()=>{
      if(!latest||actionTimer||isHostRef.current||ch!==chRef.current)return;
      const {packet:p,at}=latest,t=now(),sec=position();
      if(sec===null||t-at>2800||video?.seeking)return;
      const age=offset===null?t-at:t+offset-p.clock;
      if(age>3500||age< -500)return;
      baseRate=_mhRate(p.rate);
      let target=p.sec+(p.running&&!p.paused?Math.max(0,age)*.001*baseRate:0);
      if(video){
        if(Number.isFinite(video.duration))target=Math.min(video.duration,target);
        if(video.seekable.length){
          const ranges=video.seekable;
          target=Math.max(ranges.start(0),Math.min(ranges.end(ranges.length-1),target));
        }
      }
      const diff=target-sec,err=Math.abs(diff);
      if(video){
        if(p.paused!==isPausedRef.current){isPausedRef.current=p.paused;setIsPaused(p.paused)}
        const hold=p.paused||!p.running;
        if(hold&&!video.paused)video.pause();
        if(!hold&&video.paused&&!video.ended)video.play().catch(()=>{});
        // Large offsets require one seek. Smooth small differences with a
        // bounded rate adjustment that expires even on loss of connection.
        if(err>(p.paused ? .018:.32)&&(!video.ended||p.paused||target<video.duration-.4)){
          resetRate();
          if(p.paused||t-lastSeek>1100){
            lastSeek=t;
            // The decoder spends time finding a keyframe after a seek.
            const lead=p.running&&!p.paused?seekCost*baseRate:0;
            try{video.currentTime=Math.min(target+lead,video.duration||Infinity)}catch{}
            if(!hold&&video.paused)video.play().catch(()=>{});
          }
        }else if(p.running&&err>.023&&!video.ended&&video.readyState>=3){
          const rate=baseRate+Math.max(-.075,Math.min(.075,diff*1.25));
          if(Math.abs(video.playbackRate-rate)>.003)video.playbackRate=rate;
          clearTimeout(rateTimer);rateTimer=setTimeout(resetRate,Math.min(1100,Math.max(120,1000*Math.abs(diff/(rate-baseRate)))));
        }else resetRate();
      }else if(yt&&ytState!==3){
        if(ytRate!==baseRate&&t-lastYtRate>800){
          lastYtRate=t;
          frame.contentWindow?.postMessage(JSON.stringify({event:"command",func:"setPlaybackRate",args:[baseRate]}),"https://www.youtube.com");
        }
        const hold=p.paused||p.running===false;
        if(hold!==isPausedRef.current||(hold&&ytState===1)||(!hold&&ytState===2)){
          isPausedRef.current=hold;applyLocalPauseState(hold);
        }
        if(err>(p.paused ? .06:.35)&&t-lastSeek>(p.paused?220:850)){
          lastSeek=t;applyLocalSeek(target);
        }
      }
    };
    const receive=p=>{
      if(isHost||p.to&&p.to!==me||!Number.isFinite(p.sec)||p.sec<0)return;
      if(p.media!==undefined&&p.media!==media)return;
      meet(p);
      const t=now();
      if(!Number.isFinite(p.clock)){
        // Older hosts only announce their position every five seconds.
        p={...p,clock:t,running:!p.paused};
      }
      if(p.to===me&&pending>=0&&p.echo===pending){
        if(t-pending<2000){
          // Use the least congested recent exchange to estimate clock skew.
          samples.push({rtt:t-pending,offset:p.clock-(pending+t)/2});
          if(samples.length>5)samples.shift();
          offset=samples.reduce((a,b)=>a.rtt<b.rtt?a:b).offset;
        }
        pending=-1;
      }
      if(p.clock<lastAction||latest&&p.clock<latest.packet.clock)return;
      latest={packet:p,at:t};
      align();
    };
    if(frame)listen(window,"message",e=>{
      if(e.source!==frame.contentWindow||e.origin!=="https://www.youtube.com")return;
      try{
        const data=typeof e.data==="string"?JSON.parse(e.data):e.data;
        const info=data?.info;
      const oldState=ytState,oldRate=ytRate,expected=position();
      const state=typeof info?.playerState==="number"?info.playerState:
        data?.event==="onStateChange"&&typeof info==="number"?info:oldState;
      const speed=info?.playbackRate??(data?.event==="onPlaybackRateChange"?info:null);
      if(Number.isFinite(speed))ytRate=_mhRate(speed);
      const sec=Number.isFinite(info?.currentTime)?info.currentTime:null;
      const jump=sec!==null&&expected!==null&&Math.abs(sec-expected)>.55;
      const changed=state!==oldState||ytRate!==oldRate;
      ytState=state;
      if(sec!==null||changed&&expected!==null){
        const first=!yt;yt={sec:sec??expected,at:now()};
        ytPosRef.current=yt.sec;
        if(isHost&&(state===1||state===2||state===0)){
          const paused=state!==1;
          if(isPausedRef.current!==paused){isPausedRef.current=paused;setIsPaused(paused)}
        }
        if(first||changed||jump){
          if(isHost)transmit();
          else align();
        }
      }






      }catch{}
    });
    filmClock.current={receive,command,schedule:p=>{
      if(p.media===media&&Number.isFinite(p.at)){meet(p);scheduleAction(p.paused,p.at,p.sec)}
    },answer:p=>{
      if(p.media!==media||typeof p.from!=="string"||!Number.isFinite(p.echo))return;
      if(Number.isFinite(p.rtt)&&p.rtt>=0&&membersRef.current.some(m=>m.id===p.from)){
        leadByViewer.set(p.from,Math.min(300,Math.ceil(p.rtt/2+52)));
      }
      transmit(p);
      if(barrier&&p.ready){waiting.delete(p.from);launch()}
    }};
    if(isHost){
      if(barrier){
        listen(video,"canplay",()=>launch());
        startTimer=setTimeout(()=>launch(true),2500);
        launch();
      }
      if(video){
        const reflect=()=>{
          if(barrier||!isHostRef.current||video.seeking)return;
          isPausedRef.current=video.paused;setIsPaused(video.paused);
        };
        for(const name of ["playing","pause","ended"])listen(video,name,reflect);
      }
      for(const event of ["playing","pause","waiting","seeked","ended","ratechange"])listen(video,event,()=>transmit());
      transmit();
    }else{
      let reported=false;
      listen(video,"canplay",()=>{if(!reported){reported=true;probe(true)}});
      listen(video,"loadedmetadata",align);
      listen(video,"playing",()=>{
        const elapsed=now()-lastSeek;
        if(elapsed>0&&elapsed<850)seekCost=Math.max(.06,Math.min(.26,.5*seekCost+elapsed*.0005));
        if(latest?.packet.running&&!latest.packet.paused)align();
      });
      listen(document,"visibilitychange",()=>{if(!document.hidden)probe()});
      probe();
      for(const ms of [600,1800]){const id=setTimeout(()=>probe(),ms);abort.signal.addEventListener("abort",()=>clearTimeout(id),{once:true})}
    }
    const timer=setInterval(isHost?()=>transmit():probe,isHost?750:8000);
    return()=>{
      abort.abort();clearInterval(timer);clearTimeout(actionTimer);clearTimeout(startTimer);
      // The link dropped while a press was waiting for the shared moment. Nobody is left to wait for.
      if(actionTimer&&ch.state!=="joined")act();
      if(!isHost)resetRate();
      if(barrier&&video&&isHostRef.current&&ch===chRef.current&&extVideoRef.current===video)video.play().catch(()=>{});
      filmClock.current=null;
    };
  },[o,step,themeId,rtStatus,isHost,ytId,extMedia]);


  // Periodic Host Sync Heartbeat (every 5s) for HTML5/HLS/YouTube
  ve.useEffect(()=>{
    if(themeId==="marvel"||!o||step!=="room"||!isHost)return;
    const isSyncable=Boolean(ytId||(extMedia&&(extMedia.kind==="video"||extMedia.kind==="hls")));
    if(!isSyncable)return;
    const iv=setInterval(()=>{
      if(!chRef.current||!isHostRef.current)return;
      const curSec=extVideoRef.current?Number((extVideoRef.current.currentTime||0).toFixed(2)):ytPosRef.current;
      chRef.current.send({type:"broadcast",event:"wp-sync",payload:_stampWp({from:peerIdRef.current,sec:curSec,paused:isPausedRef.current,ts:Date.now()})});
    },5000);
    return()=>clearInterval(iv);
  },[o,step,themeId,isHost,ytId,extMedia]);

  // Real WebRTC getStats() Diagnostics Polling (every 2s when streaming or receiving)
  ve.useEffect(()=>{
    if(!o||step!=="room"||(!streaming&&!remoteLive)){setRtcStats(null);lastBytesRef.current={bytes:0,ts:0};return;}
    const iv=setInterval(async()=>{
      const pc=[...pcsRef.current.values()].find(p=>p&&p.connectionState!=="closed");
      if(!pc||typeof pc.getStats!=="function")return;
      try{
        const rep=await pc.getStats();
        let w=0,h=0,fps=0,bytes=0,lost=0,rttMs=null,jitterMs=null,dropped=0,hasAudio=!1;
        rep.forEach(s=>{
          if(s.type===(streaming?"outbound-rtp":"inbound-rtp")&&s.kind==="video"){
            if(s.frameWidth)w=s.frameWidth;
            if(s.frameHeight)h=s.frameHeight;
            if(typeof s.framesPerSecond==="number")fps=Math.round(s.framesPerSecond);
            bytes+=(s.bytesSent||s.bytesReceived||0);
            if(typeof s.packetsLost==="number")lost+=s.packetsLost;
            if(typeof s.jitter==="number")jitterMs=Math.round(s.jitter*1000);
            if(typeof s.framesDropped==="number")dropped+=s.framesDropped;
          }
          if(s.type===(streaming?"outbound-rtp":"inbound-rtp")&&s.kind==="audio"){
            if((s.bytesSent||s.bytesReceived||0)>0)hasAudio=!0;
          }
          if(s.type==="candidate-pair"&&s.state==="succeeded"&&typeof s.currentRoundTripTime==="number"){
            rttMs=Math.round(s.currentRoundTripTime*1000);
          }
        });
        const now=Date.now(),prev=lastBytesRef.current;
        const kbps=prev.ts>0&&now>prev.ts?Math.max(0,Math.round(((bytes-prev.bytes)*8)/(now-prev.ts))):0;
        lastBytesRef.current={bytes,ts:now};
        setRtcStats({w,h,fps,kbps,lost,rttMs,jitterMs,dropped,hasAudio,peers:pcsRef.current.size});
      }catch{}
    },2000);
    return()=>clearInterval(iv);
  },[o,step,streaming,remoteLive]);

  const flushPendingIce=async(peerId,pc)=>{
    const q=pendingIceRef.current.get(peerId);
    if(!q||!q.length||!pc||!pc.remoteDescription)return;
    pendingIceRef.current.delete(peerId);
    for(const cand of q){try{await pc.addIceCandidate(new RTCIceCandidate(cand))}catch{}}
  };

  const createHostOfferFor=async targetPeer=>{
    const stream=localStreamRef.current,ch=chRef.current;
    if(!stream||!ch)return;
    const old=pcsRef.current.get(targetPeer);
    const lastTs=offerTsRef.current.get(targetPeer)||0;
    const marvelRoom=themeRef.current==="marvel";
    if(old&&(old.connectionState==="new"||old.connectionState==="connecting"||(marvelRoom&&old.connectionState==="connected"))&&Date.now()-lastTs<(marvelRoom?8000:2500))return;
    offerTsRef.current.set(targetPeer,Date.now());
    if(old){try{old.close()}catch{}}
    pendingIceRef.current.delete(targetPeer);
    const pc=new RTCPeerConnection(_WP_ICE);
    pcsRef.current.set(targetPeer,pc);
    const preset=_streamPreset(themeRef.current,streamQualityRef.current);
    stream.getTracks().forEach(t=>{
      const sender=pc.addTrack(t,stream);
      if(t.kind==="video"&&sender&&sender.getParameters){
        try{
          const pr=sender.getParameters();
          pr.degradationPreference="maintain-framerate";
          if(pr.encodings&&pr.encodings.length>0)pr.encodings[0].maxBitrate=preset.bitrate;
          sender.setParameters(pr).catch(()=>{});
        }catch{}
      }
    });
    let iceBuf=[],iceTimer=null;
    const flushIceOut=()=>{
      if(!iceBuf.length||!chRef.current)return;
      const batch=iceBuf;iceBuf=[];iceTimer=null;
      ch.send({type:"broadcast",event:"wp-ice",payload:_stampWp({from:peerIdRef.current,to:targetPeer,candidates:batch})});
    };
    pc.onicecandidate=e=>{
      if(e.candidate){
        iceBuf.push(e.candidate);
        if(!iceTimer)iceTimer=setTimeout(flushIceOut,marvelRoom?20:120);
      }else{
        if(iceTimer){clearTimeout(iceTimer);iceTimer=null;}
        flushIceOut();
      }
    };
    pc.onconnectionstatechange=()=>{
      const st=pc.connectionState;
      setRtcState(st);
      if(st==="failed"||st==="closed"){
        if(pcsRef.current.get(targetPeer)===pc){try{pc.close()}catch{}pcsRef.current.delete(targetPeer);}
      }
    };
    const offer=await pc.createOffer();
    await pc.setLocalDescription(offer);
    if(marvelRoom&&(pcsRef.current.get(targetPeer)!==pc||chRef.current!==ch))return;
    ch.send({type:"broadcast",event:"wp-offer",payload:_stampWp({from:peerIdRef.current,to:targetPeer,sdp:offer})});
  };

  const enterRoom=(code,hostFlag,chosenTheme,seatId,preserveCinema=false,invitedBy=initH)=>{
    const cleanCode=_normCode(code,chosenTheme||themeId).toUpperCase();
    const lockedTheme=_getRoomTheme(cleanCode);
    if(!cleanCode||!lockedTheme){
      setLobbyErr("⚠️ Mã phòng không hợp lệ — vui lòng nhập đúng định dạng MCU-XXXX hoặc T1-XXXX.");
      return;
    }
    const key=keyRef.current,hostId=lockedTheme!=="marvel"?"":hostFlag?key?.id:invitedBy;
    if(lockedTheme==="marvel"){
      if(!key||!_HOST_ID.test(hostId||"")){setLobbyErr("Phòng Marvel chỉ vào được bằng link mời của chủ rạp.");return;}
      peerIdRef.current=key.id;
    }
    const savedNick=(nick||"").trim();
    const identity=lockedTheme==="marvel"?(String(accName||"").trim()||(!hostFlag&&/^(Chủ phòng|Chủ rạp)$/i.test(savedNick)?"":savedNick)):savedNick;
    const cleanNick=identity||(hostFlag?"Chủ rạp":"Fan "+Math.floor(10+Math.random()*89));
    const finalSeat=lockedTheme==="marvel"?(seatId||""):seatId||selectedSeat||"D06";
    if(!preserveCinema){physicalSeatRef.current="";cleanupRoom()}
    try{localStorage.setItem("wp_nick_v1",cleanNick)}catch{}
    setLobbyErr("");
    setNick(cleanNick);nickRef.current=cleanNick;
    setSelectedSeat(finalSeat);seatRef.current=finalSeat;
    setRoomCode(cleanCode);
    setIsHost(hostFlag);isHostRef.current=hostFlag;
    setThemeId(lockedTheme);themeRef.current=lockedTheme;
    activeRoomRef.current={code:cleanCode,theme:lockedTheme,host:hostId};

    const sb=_getWpClient();
    if(!sb){setStatusTxt("Chưa kết nối được Supabase Realtime.");return}
    setStep("room");
    setStatusTxt("Đang mở cửa rạp chiếu...");
    try{
      const rm=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if(lockedTheme==="t1"&&!rm&&!sessionStorage.getItem("t1_intro_seen_v1")){
        sessionStorage.setItem("t1_intro_seen_v1","1");
        setT1IntroOpen(!0);
      }
    }catch{}

    // The host's id is part of a Marvel channel's name: a guessed room code leads nowhere.
    const ch=sb.channel("watch-party-"+cleanCode+(hostId&&"-"+hostId),{config:{presence:{key:peerIdRef.current},broadcast:{self:!1}}});
    if(hostId)_guardRoom(ch,key,hostId);
    chRef.current=ch;
    const stamp=p=>({...p,room:cleanCode,cinema:lockedTheme});
    const echo=p=>String(p?.nonce||"").slice(0,40)||void 0;
    const isValidEvent=p=>{
      if(chRef.current!==ch)return !1;
      if(!p)return !0;
      if(p.room&&p.room!==cleanCode)return !1;
      if(p.cinema&&p.cinema!==lockedTheme)return !1;
      return !0;
    };

    const viewer=(id,m)=>({id,name:String(m.name||"Fan").slice(0,40),host:id===hostId,seat:typeof m.seat==="string"?m.seat:"",oxy:!1,av:"",of:"t1red"});
    const syncPresence=()=>{
      if(chRef.current!==ch)return;
      const st=ch.presenceState();
      const list=[];
      for(const [k,arr] of Object.entries(st)){
        if(k.startsWith("preview_"))continue;
        if(k===peerIdRef.current){
          list.push({id:k,name:nickRef.current||"Fan",host:isHostRef.current,seat:seatRef.current,oxy:onOxyRef.current,av:avatarRef.current,of:outfitRef.current});
          continue;
        }
        const meta=(arr&&arr[arr.length-1])||{};
        if(hostId)list.push(viewer(k,meta));
        else if(meta.name||meta.seat)list.push({id:k,name:meta.name||"Fan",host:!!meta.host,seat:meta.seat||"D06",oxy:!!meta.oxy,av:meta.av||"",of:meta.of||"t1red"});
      }
      if(list.length>0){
        if(!list.some(m=>m.id===peerIdRef.current)){
          list.push({id:peerIdRef.current,name:nickRef.current||"Fan",host:isHostRef.current,seat:seatRef.current,oxy:onOxyRef.current,av:avatarRef.current,of:outfitRef.current});
        }
        // Instant invites reserve a seat without a picker. Resolve simultaneous
        // reservations deterministically (host keeps priority) when presence arrives.
        if(lockedTheme==="marvel"){
          const me=list.find(m=>m.id===peerIdRef.current);
          if(me?.seat){
            const rivals=list.filter(m=>m.seat===me.seat).sort((a,b)=>Number(b.host)-Number(a.host)||(a.id<b.id?-1:a.id>b.id?1:0));
            if(rivals.length>1&&rivals[0].id!==me.id){
              me.seat="";seatRef.current="";setSelectedSeat("");
              if(physicalSeatRef.current)marvelSceneRef.current?.toggleSeat();
              ch.track({name:me.name,host:me.host,seat:"",oxy:me.oxy,av:me.av,of:me.of}).catch(()=>{});
            }
          }
        }
        if(lockedTheme==="marvel"){
          const present=new Set(list.map(m=>m.id));
          for(const id of remotePoses.current.keys())if(!present.has(id))remotePoses.current.delete(id);
          marvelSceneRef.current?.setPeers([...remotePoses.current.values()]);
        }
        setMembers(list);
      }
    };
    ch.on("presence",{event:"sync"},syncPresence);
    ch.on("presence",{event:"join"},syncPresence);
    ch.on("presence",{event:"leave"},syncPresence);

    if(lockedTheme==="marvel")ch.on("broadcast",{event:"wp-pose"},({payload:p})=>{
      if(!isValidEvent(p)||!p||p.from===peerIdRef.current||typeof p.from!=="string"||!Object.hasOwn(ch.presenceState(),p.from))return;
      if(![p.x,p.z,p.facing,p.step,p.gait].every(Number.isFinite)||Math.abs(p.x)>8.5||p.z<1.0||p.z>18.7)return;
      remotePoses.current.set(p.from,{id:p.from,x:p.x,z:p.z,facing:p.facing%(2*Math.PI),step:p.step%(2*Math.PI),gait:Math.max(0,Math.min(1,p.gait)),seat:Boolean(p.seat),solo:true,remote:true});
      marvelSceneRef.current?.setPeers([...remotePoses.current.values()]);
    });
    ch.on("broadcast",{event:"wp-chat"},({payload:p})=>{
      if(!isValidEvent(p)||!p||!p.id)return;
      setMsgs(prev=>prev.some(x=>x.id===p.id)?prev:[...prev.slice(-80),p]);
      if(p.seat&&p.text)showSeatBubble(p.seat,p.text);
    });
    ch.on("broadcast",{event:"wp-action"},({payload:p})=>{
      if(!isValidEvent(p)||!p||!p.id)return;
      triggerSeatAction(p.id,p.act);
      if(p.seat)showSeatBubble(p.seat,p.act==="cheer"?"🙌 CỐ LÊN!!":"👋 Chào cả rạp!");
    });
    ch.on("broadcast",{event:"wp-chat-hist"},({payload:p})=>{
      if(!isValidEvent(p)||!p||!Array.isArray(p.msgs))return;
      setMsgs(prev=>{
        const map=new Map(prev.map(x=>[x.id,x]));
        for(const m of p.msgs)if(m&&m.id)map.set(m.id,m);
        return[...map.values()].slice(-80);
      });
    });

    ch.on("broadcast",{event:"wp-oxy-crawl"},({payload:p})=>{
      if(lockedTheme!=="t1"||!isValidEvent(p))return;
      if(p&&p.who)spawnCrawler(p.who,p.seat||"");
    });
    ch.on("broadcast",{event:"wp-react"},({payload:p})=>{
      if(!isValidEvent(p))return;
      if(p&&p.emoji){spawnFloat(p.emoji);if(p.seat)showSeatBubble(p.seat,p.emoji==="__T1LOGO__"?"🔥 T1 WIN!":p.emoji==="__MVLOGO__"?"🔥 MARVEL!":p.emoji);}
    });

    ch.on("broadcast",{event:"wp-fx"},({payload:p})=>{
      if(!isValidEvent(p))return;
      if(p&&p.fx)triggerFxDisplay(p);
    });

    const isFromHost=p=>{
      if(!p||!p.from)return !1;
      if(hostId)return p.from===hostId;
      try{
        const st=ch.presenceState();
        if(Object.entries(st).some(([pid,arr])=>pid===p.from&&Array.isArray(arr)&&arr.some(x=>x&&x.host)))return !0;
      }catch{}
      return membersRef.current.some(m=>m.id===p.from&&m.host);
    };

    ch.on("broadcast",{event:"wp-countdown"},({payload:p})=>{
      if(lockedTheme!=="marvel"||!isValidEvent(p)||!isFromHost(p))return;
      runMvCountdown();
    });

    ch.on("broadcast",{event:"wp-yt"},({payload:p})=>{
      if(!isValidEvent(p)||!isFromHost(p))return;
      // Room data is written by another browser: only web addresses reach a player.
      if(p?.ytId&&!/^[\w-]{11}$/.test(p.ytId))return;
      if(p?.extMedia&&!(["video","hls","iframe"].includes(p.extMedia.kind)&&/^https?:\/\//i.test(p.extMedia.url)))return;
      setYtId(p?.ytId||null);
      setExtMedia(prev=>lockedTheme==="marvel"&&p?.snapshot&&prev&&p?.extMedia&&prev.kind===p.extMedia.kind&&prev.url===p.extMedia.url?prev:p?.extMedia||null);
      setMediaErr("");
      setIsPaused(Boolean(p?.paused));
      if(p?.ytId||p?.extMedia)setRemoteLive(!1);
      if(!p?.ytId&&!p?.extMedia)setStatusTxt("Chủ rạp đã dừng phát video.");
    });
    ch.on("broadcast",{event:"wp-pause"},({payload:p})=>{
      if(!isValidEvent(p)||!isFromHost(p))return;
      if(typeof p?.paused!=="boolean")return;
      if(lockedTheme==="marvel"&&filmClock.current&&Number.isFinite(p.at))filmClock.current.schedule(p);
      else applyLocalPauseState(p.paused);
    });
    ch.on("broadcast",{event:"wp-seek"},({payload:p})=>{
      if(!isValidEvent(p)||!isFromHost(p))return;
      if(!Number.isFinite(p?.sec))return;
      if(lockedTheme==="marvel"&&filmClock.current&&Number.isFinite(p.at))filmClock.current.schedule(p);
      else applyLocalSeek(p.sec);
    });
    if(lockedTheme==="marvel")ch.on("broadcast",{event:"wp-clock"},({payload:p})=>{
      if(isValidEvent(p)&&p?.from&&isHostRef.current)filmClock.current?.answer(p);
    });
    ch.on("broadcast",{event:"wp-sync"},({payload:p})=>{
      if(!isValidEvent(p)||isHostRef.current||!isFromHost(p)||typeof p.sec!=="number")return;
      if(lockedTheme==="marvel"){
        if(typeof p.paused==="boolean")filmClock.current?.receive(p);
        return;
      }
      if(typeof p.paused==="boolean"&&p.paused!==isPausedRef.current)applyLocalPauseState(p.paused);
      if(extVideoRef.current&&!isNaN(extVideoRef.current.currentTime)){
        const diff=Math.abs(extVideoRef.current.currentTime-p.sec);
        if(diff>2.5){
          setDriftWarn(`Đang cân chỉnh lệch ${diff.toFixed(1)}s...`);
          try{extVideoRef.current.currentTime=p.sec}catch{}
          setTimeout(()=>setDriftWarn(""),2200);
        }else if(driftWarn){setDriftWarn("");}
      }
    });

    ch.on("broadcast",{event:"wp-who"},({payload:p})=>{
      if(!isValidEvent(p))return;
      ch.send({type:"broadcast",event:"wp-iam",payload:stamp({echo:echo(p),id:peerIdRef.current,name:nickRef.current||"Fan",host:isHostRef.current,seat:seatRef.current,oxy:onOxyRef.current,av:avatarRef.current,of:outfitRef.current})});
    });
    ch.on("broadcast",{event:"wp-iam"},({payload:p})=>{
      if(!isValidEvent(p)||!p||!p.id)return;
      setMembers(prev=>[...prev.filter(x=>x.id!==p.id),hostId?viewer(p.id,p):p]);
      // Whoever leaves before the server lists them is never reported as gone. By then its list has caught up.
      if(hostId)setTimeout(syncPresence,6000);
    });
    ch.on("broadcast",{event:"wp-transfer-host"},({payload:p})=>{
      if(!isValidEvent(p)||!isFromHost(p)||!p||!p.to)return;
      const amNewHost=p.to===peerIdRef.current;
      setIsHost(amNewHost);isHostRef.current=amNewHost;
      setMembers(prev=>prev.map(m=>({...m,host:m.id===p.to})));
      if(amNewHost){
        setStatusTxt("👑 Bạn vừa trở thành Chủ rạp! Bạn có thể bấm Live Tab hoặc phát YouTube.");
        ch.track({name:nickRef.current||"Fan",host:!0,seat:seatRef.current,oxy:onOxyRef.current,av:avatarRef.current,of:outfitRef.current}).catch(()=>{});
      }
    });
        ch.on("broadcast",{event:"wp-bye"},({payload:p})=>{
      if(!isValidEvent(p)||!p||!p.id)return;
      const wasHost=hostId?p.id===hostId:membersRef.current.some(m=>m.id===p.id&&m.host);
      if(wasHost)hostClosed.current=!0;
      if(lockedTheme==="marvel"){remotePoses.current.delete(p.id);marvelSceneRef.current?.setPeers([...remotePoses.current.values()])}
      setMembers(prev=>prev.filter(x=>x.id!==p.id));
      const oldPc=pcsRef.current.get(p.id);
      if(oldPc){try{oldPc.close()}catch{}pcsRef.current.delete(p.id)}
      pendingIceRef.current.delete(p.id);
      if(wasHost&&!isHostRef.current){
        remoteStreamRef.current=null;setRemoteLive(!1);setRtcState("idle");
        if(remoteVideoRef.current)remoteVideoRef.current.srcObject=null;
        setStatusTxt("⚠️ Chủ rạp đã rời phòng hoặc mất kết nối.");
        pushCinemaErr("HOST_LEFT","Chủ rạp đã rời phòng — luồng chiếu tạm dừng.");
      }
    });
    const shareFilm=()=>{
      const marvel=lockedTheme==="marvel",ytId=ytIdRef.current,film=extMediaRef.current;
      // Friends who were offline when the film was stopped still have it on, so tell them about "no film" too.
      if(ytId||film||marvel&&stoppedFilm.current&&!localStreamRef.current)ch.send({type:"broadcast",event:"wp-yt",payload:stamp({from:peerIdRef.current,ytId,extMedia:film?.groupStart?{...film,groupStart:false}:film,paused:isPausedRef.current,...(marvel?{snapshot:true}:{})})});
    };
    ch.on("broadcast",{event:"wp-req"},({payload:p})=>{
      if(!isValidEvent(p)||!p||!p.from)return;
      ch.send({type:"broadcast",event:"wp-iam",payload:stamp({echo:echo(p),id:peerIdRef.current,name:nickRef.current||"Fan",host:isHostRef.current,seat:seatRef.current,oxy:onOxyRef.current,av:avatarRef.current,of:outfitRef.current})});
      if(isHostRef.current){
        shareFilm();
        if(lockedTheme!=="marvel"&&(ytIdRef.current||extMediaRef.current))setTimeout(()=>{
          if(chRef.current!==ch||!isHostRef.current)return;
          const curSec=extVideoRef.current?Math.floor(extVideoRef.current.currentTime||0):ytPosRef.current;
          ch.send({type:"broadcast",event:"wp-seek",payload:stamp({from:peerIdRef.current,sec:curSec})});
          if(isPausedRef.current)ch.send({type:"broadcast",event:"wp-pause",payload:stamp({from:peerIdRef.current,paused:!0})});
        },1400);
        if(msgsRef.current.length>0)ch.send({type:"broadcast",event:"wp-chat-hist",payload:stamp({msgs:msgsRef.current.slice(-25)})});
        if(localStreamRef.current)createHostOfferFor(p.from);
      }
    });

    ch.on("broadcast",{event:"wp-offer"},async({payload:p})=>{
      if(!isValidEvent(p)||!p||p.to!==peerIdRef.current)return;
      if(lockedTheme==="marvel"&&(isHostRef.current||!isFromHost(p)))return;
      try{
        const old=pcsRef.current.get(p.from);
        if(old){try{old.close()}catch{}}
        pendingIceRef.current.delete(p.from);
        remoteStreamRef.current=null;
        if(remoteVideoRef.current){try{remoteVideoRef.current.pause();remoteVideoRef.current.srcObject=null;}catch{}}
        if(rtcTimeoutRef.current)clearTimeout(rtcTimeoutRef.current);
        const pc=new RTCPeerConnection(_WP_ICE);
        pcsRef.current.set(p.from,pc);
        setRtcState("connecting");
        const assembledStream=new MediaStream();
        pc.ontrack=ev=>{
          if(lockedTheme==="marvel"){
            if(chRef.current!==ch||pcsRef.current.get(p.from)!==pc)return;
            // Let the decoder adapt to network jitter without adding a fixed
            // playout floor. Apply the same preference to audio and video.
            const rx=ev.receiver;
            try{
              if(rx&&"jitterBufferTarget" in rx)rx.jitterBufferTarget=0;
              else if(rx&&"playoutDelayHint" in rx)rx.playoutDelayHint=0;
            }catch{}
          }
          if(ev.track&&!assembledStream.getTracks().some(t=>t.id===ev.track.id))assembledStream.addTrack(ev.track);
          const st=lockedTheme==="marvel"?assembledStream:(ev.streams&&ev.streams[0])||assembledStream;
          if(st){
            remoteStreamRef.current=st;
            setYtId(null);setExtMedia(null);setMediaErr("");
            setRemoteLive(!0);
            setShareAudioOk(st.getAudioTracks().length>0);
            setStatusTxt(st.getAudioTracks().length>0?"Đang chiếu trực tiếp từ chủ rạp":"Đang chiếu trực tiếp từ chủ rạp (luồng không có âm thanh)");
            if(remoteVideoRef.current){
              if(remoteVideoRef.current.srcObject!==st)remoteVideoRef.current.srcObject=st;
              remoteVideoRef.current.play().catch(()=>{
                if(remoteVideoRef.current){
                  remoteVideoRef.current.muted=!0;
                  setRemoteMuted(!0);
                  remoteVideoRef.current.play().catch(()=>{});
                }
              });
            }
          }
        };
        let vIceBuf=[],vIceTimer=null;
        const flushVIceOut=()=>{
          if(!vIceBuf.length||!chRef.current)return;
          const batch=vIceBuf;vIceBuf=[];vIceTimer=null;
          ch.send({type:"broadcast",event:"wp-ice",payload:stamp({from:peerIdRef.current,to:p.from,candidates:batch})});
        };
        pc.onicecandidate=e=>{
          if(e.candidate){
            vIceBuf.push(e.candidate);
            if(!vIceTimer)vIceTimer=setTimeout(flushVIceOut,lockedTheme==="marvel"?20:120);
          }else{
            if(vIceTimer){clearTimeout(vIceTimer);vIceTimer=null;}
            flushVIceOut();
          }
        };
        pc.onconnectionstatechange=()=>{
          const st=pc.connectionState;
          setRtcState(st);
          if(st==="connected"){
            rtcRetryRef.current=0;
            if(rtcTimeoutRef.current){clearTimeout(rtcTimeoutRef.current);rtcTimeoutRef.current=null;}
          }else if(st==="failed"||st==="disconnected"){
            pushCinemaErr("WEBRTC_"+st.toUpperCase(),"Kết nối WebRTC bị gián đoạn ("+st+"). Đang thử kết nối lại...");
            if(rtcRetryRef.current<2&&chRef.current){
              rtcRetryRef.current+=1;
              setTimeout(()=>{if(chRef.current===ch)chRef.current.send({type:"broadcast",event:"wp-req",payload:stamp({from:peerIdRef.current})});},1500);
            }else{
              setStatusTxt("⚠️ Mất kết nối màn chiếu (NAT/Firewall hoặc chỉ có STUN không có TURN). Bấm 🔄 Kết nối lại.");
            }
          }
        };
        rtcTimeoutRef.current=setTimeout(()=>{
          if(pc.connectionState!=="connected"&&pc.connectionState!=="closed"){
            setRtcState("timeout");
            pushCinemaErr("WEBRTC_TIMEOUT","Quá hạn kết nối WebRTC (12s) — mạng có thể bị NAT/Firewall chặn khi thiếu TURN server.");
            setStatusTxt("⚠️ Kết nối màn chiếu quá hạn (12s). Thử bấm 🔄 Kết nối lại hoặc đổi mạng.");
          }
        },12000);
        await pc.setRemoteDescription(new RTCSessionDescription(p.sdp));
        await flushPendingIce(p.from,pc);
        const ans=await pc.createAnswer();
        await pc.setLocalDescription(ans);
        ch.send({type:"broadcast",event:"wp-answer",payload:stamp({from:peerIdRef.current,to:p.from,sdp:ans})});
      }catch(e){setRtcState("failed");pushCinemaErr("WEBRTC_OFFER",e?.message||"Lỗi offer");setStatusTxt("Lỗi kết nối màn chiếu: "+(e?.message||""))}
    });

    ch.on("broadcast",{event:"wp-answer"},async({payload:p})=>{
      if(!isValidEvent(p)||!p||p.to!==peerIdRef.current)return;
      const pc=pcsRef.current.get(p.from);
      if(pc){try{await pc.setRemoteDescription(new RTCSessionDescription(lockedTheme==="marvel"?_sharpStart(p.sdp):p.sdp));await flushPendingIce(p.from,pc);}catch{}}
    });

    ch.on("broadcast",{event:"wp-ice"},async({payload:p})=>{
      if(!isValidEvent(p)||!p||p.to!==peerIdRef.current)return;
      const list=Array.isArray(p.candidates)?p.candidates:(p.candidate?[p.candidate]:[]);
      if(!list.length)return;
      const pc=pcsRef.current.get(p.from);
      if(pc&&pc.remoteDescription){
        for(const c of list){try{await pc.addIceCandidate(new RTCIceCandidate(c))}catch{}}
      }else if(!hostId||pc||p.from===hostId){
        const q=pendingIceRef.current.get(p.from)||[];
        q.push(...list);
        pendingIceRef.current.set(p.from,q.slice(-50));
      }
    });

    ch.on("broadcast",{event:"wp-live-ready"},({payload:p})=>{
      if(!isValidEvent(p)||isHostRef.current||!p||p.from===peerIdRef.current)return;
      const curPc=pcsRef.current.get(p.from);
      if(!curPc||p.returned||curPc.connectionState==="failed"||curPc.connectionState==="closed"){
        ch.send({type:"broadcast",event:"wp-req",payload:stamp({from:peerIdRef.current})});
      }
    });

    ch.on("broadcast",{event:"wp-stop"},({payload:p})=>{
      if(!isValidEvent(p))return;
      if((lockedTheme==="marvel"||p&&p.from)&&!isFromHost(p))return;
      if(rtcTimeoutRef.current){clearTimeout(rtcTimeoutRef.current);rtcTimeoutRef.current=null;}
      for(const pc of pcsRef.current.values()){try{pc.close()}catch{}}
      pcsRef.current.clear();pendingIceRef.current.clear();
      remoteStreamRef.current=null;setRemoteLive(!1);setRtcState("idle");setRtcStats(null);
      if(remoteVideoRef.current){try{remoteVideoRef.current.pause();remoteVideoRef.current.srcObject=null;}catch{}}
      setStatusTxt("Chủ rạp đã dừng chiếu.");
    });

    setRtStatus("connecting");setRtIssue("");
    ch.subscribe(async (st,err)=>{
      if(chRef.current!==ch)return;
      const isMarvel=lockedTheme==="marvel";
      if(isMarvel){
        if(st==="SUBSCRIBED"){setRtStatus("connecting");setRtIssue("")}
        else if(["CHANNEL_ERROR","TIMED_OUT","CLOSED"].includes(st)){
          const reason=String(err?.message||"");
          const msg=!navigator.onLine?"Thiết bị đang mất mạng.":/RealtimeDisabledForTenant|Realtime was disabled/i.test(reason)?"Dịch vụ Realtime của dự án đang bị tắt.":/unauthorized|forbidden|invalid.*(jwt|key|token)|permission|not authorized/i.test(reason)?"Supabase từ chối quyền kết nối phòng.":st==="TIMED_OUT"?"Quá thời gian kết nối Supabase Realtime (TIMED_OUT).":st==="CLOSED"?"Kết nối phòng chung đã đóng.":"Không mở được kênh Supabase Realtime (CHANNEL_ERROR).";
          setRtStatus("error");setRtIssue(msg+" Thử kết nối lại phòng.");
        }
      }else setRtStatus(st==="SUBSCRIBED"?"live":st==="CHANNEL_ERROR"||st==="TIMED_OUT"?"error":"connecting");
      if(st==="SUBSCRIBED"){
        const currentHost=isMarvel?isHostRef.current:hostFlag;
        let trackResult;
        try{trackResult=await ch.track({name:cleanNick,host:currentHost,seat:seatRef.current,oxy:onOxyRef.current,av:avatarRef.current,of:outfitRef.current})}catch{trackResult="error"}
        if(chRef.current!==ch)return;
        if(isMarvel){if(trackResult!=="ok"){setRtStatus("error");setRtIssue("Kênh đã mở nhưng không đăng ký được người xem. Thử kết nối lại phòng.");return;}setRtStatus("live");setRtIssue("")}
        ch.send({type:"broadcast",event:"wp-iam",payload:stamp({id:peerIdRef.current,name:cleanNick,host:currentHost,seat:seatRef.current,oxy:onOxyRef.current,av:avatarRef.current,of:outfitRef.current})});ch.send({type:"broadcast",event:"wp-who",payload:stamp({from:peerIdRef.current})});
        setStatusTxt(lockedTheme==="marvel"?(hostFlag?"Rạp đã kết nối xem chung.":"Đã vào rạp Marvel."):hostFlag?"Rạp đã sẵn sàng — bấm Chiếu từ Tab phim hoặc dán link YouTube!":"Đã vào ghế "+finalSeat+"! Đang chờ chủ rạp bắt đầu chiếu...");
        // Friends may still be here from before the host reloaded or lost the connection.
        if(isMarvel&&currentHost){
          shareFilm();
          if(localStreamRef.current)ch.send({type:"broadcast",event:"wp-live-ready",payload:stamp({from:peerIdRef.current,returned:!pcsRef.current.size})});
        }
        if(!currentHost){
          ch.send({type:"broadcast",event:"wp-req",payload:stamp({from:peerIdRef.current})});
          setTimeout(()=>{if(chRef.current===ch&&!ytIdRef.current&&!extMediaRef.current&&!remoteStreamRef.current){ch.send({type:"broadcast",event:"wp-req",payload:stamp({from:peerIdRef.current})});}},1300);
          const _n=new Date(),_tm=String(_n.getHours()).padStart(2,"0")+":"+String(_n.getMinutes()).padStart(2,"0");
          const _jm={id:Date.now()+"_join",name:cleanNick,seat:finalSeat,text:lockedTheme==="marvel"?"👋 vừa vào rạp!":"👋 vừa vào rạp ngồi ghế "+finalSeat+"!",time:_tm,host:!1};
          setMsgs(p=>[...p.slice(-80),_jm]);
          ch.send({type:"broadcast",event:"wp-chat",payload:stamp(_jm)});
        }
      }
    });
  };

  ve.useEffect(()=>{
    if(!o||step!=="joining"||directJoinAttempt.current)return;
    const code=_initResolved.room;
    if(_getRoomTheme(code)!=="marvel"){setLobbyErr("Link mời Marvel không hợp lệ.");return;}
    if(!_HOST_ID.test(initH||"")){setLobbyErr("Link này thiếu mã xác nhận chủ rạp, có thể do một bản cũ tạo ra. Hãy xin chủ rạp gửi link mời mới từ bản Marvel Tracker mới nhất.");return;}
    if(!keyReady)return;
    directJoinAttempt.current=true;
    if(!_getWpClient()){setLobbyErr("Chưa kết nối được dịch vụ phòng chung. Hãy mở lại link.");return;}
    enterRoom(code,false,"marvel","");
  },[o,step,_initResolved.room,initH,keyReady]);

  // A dropped Wi-Fi can leave a dead link that never closes. Without this, Supabase notices only after 25-50 s.
  ve.useEffect(()=>{
    if(step!=="room"||themeId!=="marvel")return;
    // Supabase does not reconnect a hidden tab, so there a slow moment must not end the link and a closed one is opened here.
    const beat=setInterval(()=>{const link=_getWpClient()?.realtime;if(document.hidden)link?.connect();else link?.sendHeartbeat()},6000);
    return()=>clearInterval(beat);
  },[step,themeId]);

  // Retry the same room without tearing down the local 3D scene or movie element.
  const reconnectMarvelRoom=async()=>{
    const active=activeRoomRef.current;
    if(roomRetryRef.current||active.theme!=="marvel"||!active.code)return;
    const sb=_getWpClient();if(!sb){setRtIssue("Dịch vụ phòng chung chưa được cấu hình.");setRtStatus("error");return;}
    roomRetryRef.current=true;setRtStatus("connecting");setRtIssue("");
    try{
      const old=chRef.current;chRef.current=null;
      if(old)await sb.removeChannel(old);
      if(activeRoomRef.current!==active)return;
      for(const pc of pcsRef.current.values()){try{pc.close()}catch{}}
      pcsRef.current.clear();pendingIceRef.current.clear();offerTsRef.current.clear();
      if(rtcTimeoutRef.current){clearTimeout(rtcTimeoutRef.current);rtcTimeoutRef.current=null}
      rtcRetryRef.current=0;
      if(!isHostRef.current&&remoteStreamRef.current){remoteStreamRef.current=null;if(remoteVideoRef.current)remoteVideoRef.current.srcObject=null;setRemoteLive(false)}
      remotePoses.current.clear();marvelSceneRef.current?.setPeers([]);setMembers([]);membersRef.current=[];
      enterRoom(active.code,isHostRef.current,"marvel",physicalSeatRef.current,true,active.host);
    }catch{if(activeRoomRef.current===active){setRtStatus("error");setRtIssue("Không thể mở lại phòng. Hãy thử lại sau vài giây.")}}
    finally{roomRetryRef.current=false;}
  };

  const handleChangeSeat=async newSeat=>{
    const takenByOther=Boolean(newSeat)&&membersRef.current.some(m=>m.seat===newSeat&&m.id!==peerIdRef.current);
    if(takenByOther)return;
    setSelectedSeat(newSeat);seatRef.current=newSeat;
    const me={id:peerIdRef.current,name:nickRef.current||"Fan",host:isHostRef.current,seat:newSeat,oxy:onOxyRef.current,av:avatarRef.current,of:outfitRef.current};
    setMembers(prev=>[...prev.filter(m=>m.id!==peerIdRef.current),me]);
    if(chRef.current){
      chRef.current.send({type:"broadcast",event:"wp-iam",payload:_stampWp(me)});
      try{await chRef.current.track({name:me.name,host:me.host,seat:newSeat,oxy:me.oxy,av:avatarRef.current,of:outfitRef.current})}catch{}
    }
  };

  const isInvite=Boolean(initR);
  const myFixedCode=hostCode;
  const handleCreateOrJoin=()=>{
    const rawTrim=roomCode.trim();
    if(rawTrim){
      const typed=_normCode(rawTrim,themeId);
      const typedTheme=_getRoomTheme(typed);
      if(!typedTheme){
        const msg=`Mã phòng "${rawTrim}" không hợp lệ. Định dạng đúng cho ${themeId==="t1"?"T1 Legacy Arena là T1-XXXX":"Marvel Cinema là MCU-XXXX"} (hoặc nhập 3–6 chữ số).`;
        setLobbyErr(msg);_showKbToast("⚠️ "+msg);
        return;
      }
      if(typedTheme!==themeId){
        const msg=typedTheme==="t1"
          ?`Mã phòng ${typed} thuộc T1 Legacy Arena. Vui lòng chuyển sang sảnh T1 Esports ở phía trên để tham gia phòng này.`
          :`Mã phòng ${typed} thuộc Marvel Cinema. Vui lòng chuyển sang sảnh Marvel ở phía trên để tham gia phòng này.`;
        setLobbyErr(msg);_showKbToast("⚠️ "+msg);
        return;
      }
      setLobbyErr("");
      enterRoom(typed,typed===myFixedCode,themeId,selectedSeat);
    }else{
      const pf=themeId==="t1"?"T1":"MCU";
      const createCode=myFixedCode.startsWith(pf+"-")?myFixedCode:(pf+"-"+Math.floor(1000+Math.random()*9000));
      setLobbyErr("");
      enterRoom(createCode,!0,themeId,selectedSeat);
    }
  };

  const handleStartScreenShare=async()=>{
    if(shareBusyRef.current||themeId==="marvel"&&!isHostRef.current)return;
    if(!navigator.mediaDevices||!navigator.mediaDevices.getDisplayMedia){
      const msg="Trình duyệt không hỗ trợ chia sẻ màn hình (getDisplayMedia). Hãy dùng Chrome trên PC hoặc dán link video!";
      setStatusTxt(msg);pushCinemaErr("NO_DISPLAY_MEDIA",msg);_showKbToast("⚠️ "+msg);
      return;
    }
    if(solo)setCinemaErrors([]);
    shareBusyRef.current=!0;
    const session=captureSession.current;
    try{
      const preset=_streamPreset(themeId,streamQualityRef.current);
      const _vidCfg={width:{ideal:preset.w,max:preset.w},height:{ideal:preset.h,max:preset.h},frameRate:{ideal:preset.fps,max:preset.fps},cursor:"never"};
      let _ctrl=null;
      if(typeof window.CaptureController==="function"){try{_ctrl=new window.CaptureController()}catch{}}
      const stream=await navigator.mediaDevices.getDisplayMedia({
        ...(_ctrl?{controller:_ctrl}:{}),
        video:_vidCfg,
        audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1},
        preferCurrentTab:!1,
        selfBrowserSurface:"exclude",
        surfaceSwitching:"include",
        systemAudio:"include"
      });
      if(themeId==="marvel"&&session!==captureSession.current){stream.getTracks().forEach(t=>t.stop());return}
      if(_ctrl&&typeof _ctrl.setFocusBehavior==="function"){try{_ctrl.setFocusBehavior("no-focus-change")}catch{}}
      if(localStreamRef.current){
        try{localStreamRef.current.getTracks().forEach(t=>t.stop())}catch{}
      }
      for(const pc of pcsRef.current.values()){try{pc.close()}catch{}}
      pcsRef.current.clear();pendingIceRef.current.clear();
      localStreamRef.current=stream;
      const vTrack=stream.getVideoTracks()[0];
      const aTracks=stream.getAudioTracks();
      const hasAud=aTracks.length>0;
      setShareAudioOk(hasAud);
      if(vTrack){
        try{vTrack.contentHint="motion"}catch{}
        vTrack.onended=()=>stopScreenShare();
        vTrack.onmute=()=>{
          setStatusTxt("⚠️ Hình đang bị tạm dừng do cửa sổ/tab phim bị che khuất hoặc thu nhỏ. Hãy chọn mục 'Thẻ Chrome' hoặc giữ cửa sổ phim hiển thị!");
        };
        vTrack.onunmute=()=>{
          if(localVideoRef.current)localVideoRef.current.play().catch(()=>{});
          setStatusTxt("✅ Hình ảnh Live Tab đã chạy lại bình thường!");
        };
      }
      aTracks.forEach(at=>{
        at.onended=()=>{
          setShareAudioOk(!1);
          pushCinemaErr("AUDIO_TRACK_ENDED","Luồng âm thanh từ tab nguồn đã bị ngắt.");
          _showKbToast("⚠️ Âm thanh chia sẻ đã bị ngắt!");
        };
      });
      const surf=vTrack&&vTrack.getSettings?vTrack.getSettings().displaySurface:"";
      setShareSurface(surf||"");
      setStreaming(!0);setIsPaused(!1);setYtId(null);setExtMedia(null);setMediaErr("");setLinkStatus({state:"idle",msg:"",suggestLiveTab:!1});setIsHost(!0);isHostRef.current=!0;setRtcState("connected");
      if(surf==="monitor"){
        const w="⚠️ Bạn đang chọn Toàn màn hình (dễ bị lặp/đơ). Nên chọn mục 'Thẻ Chrome' để mượt nhất!";
        setStatusTxt(hasAud?w:w+" · 🔇 Chưa có âm thanh!");
        pushCinemaErr("ENTIRE_SCREEN",w);
      }else if(!hasAud){
        const w="⚠️ Đang chiếu hình nhưng KHÔNG CÓ ÂM THANH — bạn quên bật 'Chia sẻ âm thanh thẻ' (Share tab audio)!";
        setStatusTxt(w);pushCinemaErr("NO_TAB_AUDIO",w);_showKbToast("🔇 Chưa bật Share tab audio!");
      }else if(surf==="window"){
        setStatusTxt("💡 Đang chiếu Cửa sổ có âm thanh — đừng thu nhỏ cửa sổ phim đó.");
      }else{
        setStatusTxt(`✅ Đang chiếu Thẻ Chrome (${preset.label}) có âm thanh lên rạp 3D!`);
      }
      setTimeout(()=>{
        if(solo&&(localStreamRef.current!==stream||isPausedRef.current))return;
        if(localVideoRef.current&&localVideoRef.current.srcObject!==stream){
          localVideoRef.current.srcObject=stream;
          localVideoRef.current.muted=!0;
        }
        if(localVideoRef.current)localVideoRef.current.play().catch(()=>{});
      },80);
      if(chRef.current){
        await chRef.current.track({name:nickRef.current||"Chủ rạp",host:!0,seat:seatRef.current,oxy:onOxyRef.current,av:avatarRef.current,of:outfitRef.current});
        chRef.current.send({type:"broadcast",event:"wp-yt",payload:_stampWp({from:peerIdRef.current,ytId:null,extMedia:null})});
        const st=chRef.current.presenceState();
        const allPids=new Set([...Object.keys(st),...membersRef.current.map(m=>m.id)]);
        const pidList=[...allPids].filter(pid=>pid&&pid!==peerIdRef.current&&!pid.startsWith("preview_"));
        pidList.forEach((pid,idx)=>setTimeout(()=>{if(localStreamRef.current)createHostOfferFor(pid)},idx*(themeId==="marvel"?50:250)));
        setTimeout(()=>{if(localStreamRef.current&&chRef.current)chRef.current.send({type:"broadcast",event:"wp-live-ready",payload:_stampWp({from:peerIdRef.current})});},2200);
      }
    }catch(e){
      if(themeId==="marvel"&&session!==captureSession.current)return;
      if(e&&e.name==="NotAllowedError"){
        setStatusTxt("Bạn đã hủy hoặc từ chối quyền chia sẻ màn hình.");
        pushCinemaErr("SHARE_DENIED","Người dùng đã hủy hoặc từ chối quyền chia sẻ.");
      }else{
        const m="Không thể bắt đầu chia sẻ màn hình: "+(e?.message||"Hãy thử chọn mục 'Thẻ Chrome'");
        setStatusTxt(m);pushCinemaErr("SHARE_ERROR",m);
      }
    }finally{
      if(themeId!=="marvel"||session===captureSession.current)shareBusyRef.current=!1;
    }
  };

  const stopScreenShare=()=>{
    if(localStreamRef.current){
      localStreamRef.current.getTracks().forEach(t=>{try{t.onended=null;t.stop()}catch{}});
      localStreamRef.current=null;
    }
    for(const pc of pcsRef.current.values()){try{pc.close()}catch{}}
    pcsRef.current.clear();pendingIceRef.current.clear();
    setStreaming(!1);setShareAudioOk(!0);setShareSurface("");setRtcState("idle");setRtcStats(null);
    if(localVideoRef.current)localVideoRef.current.srcObject=null;
    if(chRef.current){
      const chStop=chRef.current;
      const stopPayload=_stampWp({from:peerIdRef.current});
      chStop.send({type:"broadcast",event:"wp-stop",payload:stopPayload});
      setTimeout(()=>{if(!localStreamRef.current&&chRef.current===chStop)chStop.send({type:"broadcast",event:"wp-stop",payload:stopPayload});},350);
    }
    setStatusTxt("Đã dừng chiếu.");
  };

  const applyLocalPauseState=paused=>{
    isPausedRef.current=paused;setIsPaused(paused);
    if(ytFrameRef.current&&ytFrameRef.current.contentWindow){
      ytFrameRef.current.contentWindow.postMessage(JSON.stringify({event:"command",func:paused?"pauseVideo":"playVideo",args:[]}),"*");
    }
    if(remoteVideoRef.current){
      if(paused)remoteVideoRef.current.pause();
      else remoteVideoRef.current.play().catch(()=>{});
    }
    if(localVideoRef.current){
      if(paused)localVideoRef.current.pause();
      else localVideoRef.current.play().catch(()=>{});
    }
    if(extVideoRef.current){
      if(paused)extVideoRef.current.pause();
      else {
        const v=extVideoRef.current;
        v.play().catch(e=>{
          if(e?.name!=="NotAllowedError"||v!==extVideoRef.current||isPausedRef.current)return;
          v.muted=true;setRemoteMuted(true);v.play().catch(()=>{});
        });
      }
    }
  };
  
  const [_kbToast,_setKbToast]=ve.useState("");
  const _kbToastTimerRef=ve.useRef(null);
  const _ytMutedRef=ve.useRef(!1);
  const _showKbToast=(msg,ms=1400)=>{
    _setKbToast(msg);
    if(_kbToastTimerRef.current)clearTimeout(_kbToastTimerRef.current);
    _kbToastTimerRef.current=setTimeout(()=>_setKbToast(""),ms);
  };
  // Guests cannot start or stop the film, so say when nobody is holding it.
  const hostHere=members.some(m=>m.host),hostAway=themeId==="marvel"&&step==="room"&&!isHost&&rtStatus==="live"&&!hostHere;
  const hostSeen=ve.useRef(!1),hostClosed=ve.useRef(!1),stoppedFilm=ve.useRef(!1);
  ve.useEffect(()=>{
    if(step!=="room")hostSeen.current=!1;
    else if(hostHere){hostSeen.current=!0;hostClosed.current=!1}
    else if(hostAway&&hostSeen.current){
      // A host who reconnects is missing for a moment only.
      const t=setTimeout(()=>{hostSeen.current=!1;_showKbToast(hostClosed.current?"Chủ rạp đã đóng phòng. Muốn xem chung tiếp, hãy xin chủ rạp link mời mới.":"Chủ rạp bị mất kết nối. Bạn cứ ở lại, khi chủ rạp mở lại phòng thì xem tiếp được ngay.",6000)},3000);
      return()=>clearTimeout(t);
    }
  },[step,hostHere,hostAway]);
  const _kbStateRef=ve.useRef({});
  ve.useEffect(()=>{
    if(!o||(!solo&&step!=="room"))return;
    const onKey=e=>{
      const t=e.target;
      if(t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.tagName==="SELECT"||t.isContentEditable))return;
      if(e.ctrlKey||e.metaKey||e.altKey)return;
      const st=_kbStateRef.current;
      const k=e.key;
      const isSyncVid=Boolean(st.ytId||(st.extMedia&&(st.extMedia.kind==="video"||st.extMedia.kind==="hls")));
    if(st.themeId==="marvel"&&isSyncVid){
      if(t?.closest?.(".mh-watch button")&&(k===" "||k==="Enter"))return;
      const ctl=transportRef.current;
      if(k==="c"||k==="C"){
        e.preventDefault();
        if(e.repeat)return;
        if(ctl)ctl.captions();
        else if(st.ytId){ytFrameRef.current?.focus();_showKbToast("Bấm CC trên YouTube để bật hoặc tắt phụ đề")}
        return;
      }
      if((k==="m"||k==="M")&&ctl){e.preventDefault();if(!e.repeat)ctl.volume();return}
      if(k==="ArrowUp"||k==="ArrowDown"){
        e.preventDefault();
        const d=k==="ArrowUp"?5:-5;
        if(ctl&&extVideoRef.current)ctl.volume((extVideoRef.current.muted?0:extVideoRef.current.volume)+d/100);
        else if(st.ytId){
          ytVolume.current=Math.min(100,Math.max(0,ytVolume.current+d));
          ytFrameRef.current?.contentWindow?.postMessage(JSON.stringify({event:"command",func:"setVolume",args:[ytVolume.current]}),"https://www.youtube.com");
        }
        return;
      }
    }
      if(k===" "){
        if(st.isHost&&(isSyncVid||st.streaming)){
          e.preventDefault();
          st.handleHostTogglePause();
          _showKbToast(st.isPaused?"▶ Phát tiếp cả rạp":"⏸ Tạm dừng cả rạp");
        }else if(st.extMedia&&st.extMedia.kind==="iframe"){
          e.preventDefault();
          _showKbToast("ℹ️ Web ngoài không cho Space điều khiển — hãy bấm trong khung phim hoặc dùng 📺 Live Tab!");
        }
      }else if(k==="ArrowLeft"||k==="ArrowRight"){
        if(st.isHost&&isSyncVid){
          e.preventDefault();
          const d=(k==="ArrowLeft"?-1:1)*(st.themeId==="marvel"?5:10);
          st.handleHostSeek(d,!1);
        _showKbToast((d<0?"⏪ Lùi ":"⏩ Tua ")+Math.abs(d)+"s cả rạp");
        }
      }else if(st.themeId==="marvel"?e.code==="KeyV":(k==="f"||k==="F")){
        e.preventDefault();
        if(!e.repeat)st.toggleTrueFullscreen();
      }else if(k==="o"||k==="O"){
        if(st.themeId==="t1"){
          e.preventDefault();
          st.handleToggleOxygen();
          _showKbToast(st.onOxygen?"😌 Rời trạm oxy":"🫁 Ra thở oxy khẩn cấp!");
        }
      }else if(k==="Escape"&&themeRef.current==="marvel"){setActiveFx(null);}else if(k==="Escape"&&themeRef.current==="t1"){setActiveFx(null);setT1IntroOpen(!1);setT1Showcase(s=>({...s,open:!1}));}else if(k==="l"||k==="L"){
        e.preventDefault();
        st.setLightsOff(v=>{_showKbToast(!v?"🌑 Đã tắt đèn rạp":"💡 Đã bật đèn rạp");return !v});
      }else if(k==="m"||k==="M"){
        e.preventDefault();
        if(remoteVideoRef.current){
          const nm=!remoteVideoRef.current.muted;
          remoteVideoRef.current.muted=nm;
          setRemoteMuted(nm);
          if(!nm)remoteVideoRef.current.play().catch(()=>{});
          _showKbToast(nm?"🔇 Đã tắt tiếng":"🔊 Đã bật tiếng");
        }else if(extVideoRef.current){
          const nm=!extVideoRef.current.muted;
          extVideoRef.current.muted=nm;
          setRemoteMuted(nm);
          _showKbToast(nm?"🔇 Đã tắt tiếng":"🔊 Đã bật tiếng");
        }else if(ytFrameRef.current&&ytFrameRef.current.contentWindow){
          const nm=!_ytMutedRef.current;
          _ytMutedRef.current=nm;
          setRemoteMuted(nm);
          ytFrameRef.current.contentWindow.postMessage(JSON.stringify({event:"command",func:nm?"mute":"unMute",args:[]}),"*");
          _showKbToast(nm?"🔇 Đã tắt tiếng":"🔊 Đã bật tiếng");
        }
      }else if(k==="c"||k==="C"||k==="/"){
        const inp=document.querySelector('input[placeholder="Nhắn cho cả rạp..."]');
        if(inp){e.preventDefault();inp.focus();}
      }
    };
    window.addEventListener("keydown",onKey);
    return()=>window.removeEventListener("keydown",onKey);
  },[o,step]);
const handleHostTogglePause=()=>{
    if(!isHostRef.current)return;
    const next=themeId==="marvel"&&extVideoRef.current?!extVideoRef.current.paused:!isPaused;
    if(themeId==="marvel"&&filmClock.current?.command(next))return;
    applyLocalPauseState(next);
    if(chRef.current)chRef.current.send({type:"broadcast",event:"wp-pause",payload:_stampWp({from:peerIdRef.current,paused:next})});
  };
  const applyLocalSeek=sec=>{
    const s=Math.max(0,themeId==="marvel"?sec||0:Math.floor(sec||0));
    ytPosRef.current=s;
    if(ytFrameRef.current&&ytFrameRef.current.contentWindow){
      ytFrameRef.current.contentWindow.postMessage(JSON.stringify({event:"command",func:"seekTo",args:[s,!0]}),"*");
    }
    if(extVideoRef.current){
      try{extVideoRef.current.currentTime=s}catch{}
    }
  };
  const handleHostSeek=(val,isAbs)=>{
    if(!isHostRef.current)return;
    const current=themeId==="marvel"&&extVideoRef.current?extVideoRef.current.currentTime:ytPosRef.current;
    const target=isAbs?Math.max(0,val):Math.max(0,current+val);
    if(themeId==="marvel"&&filmClock.current?.command(null,target))return;
    applyLocalSeek(target);
    if(chRef.current)chRef.current.send({type:"broadcast",event:"wp-seek",payload:_stampWp({from:peerIdRef.current,sec:target})});
  };
  const handleStopMedia=()=>{
    if(!isHostRef.current)return;
    if(localStreamRef.current||streaming)stopScreenShare();
    if(extVideoRef.current){try{extVideoRef.current.pause();extVideoRef.current.removeAttribute("src");extVideoRef.current.load();}catch{}}
    setYtId(null);setExtMedia(null);setIsPaused(!1);setMediaErr("");setMediaLoading(!1);ytPosRef.current=0;
    if(solo)setLinkStatus({state:"idle",msg:"",suggestLiveTab:false});
    setStatusTxt("Đã dừng phát video.");
    if(chRef.current){stoppedFilm.current=!0;chRef.current.send({type:"broadcast",event:"wp-yt",payload:_stampWp({from:peerIdRef.current,ytId:null,extMedia:null})})}
  };
  const handlePlayYt=(e,directUrl)=>{
    e&&e.preventDefault();
    if(!isHostRef.current)return;
    const raw=typeof directUrl==="string"?directUrl:ytInput;
    setLinkStatus({state:"checking",msg:"Đang kiểm tra link...",suggestLiveTab:!1});
    const chk=_validateMediaUrl(raw);
    if(!chk.ok){
      setLinkStatus({state:chk.state,msg:chk.msg,suggestLiveTab:Boolean(chk.suggestLiveTab)});
      setStatusTxt(chk.msg);pushCinemaErr(chk.state.toUpperCase(),chk.msg);_showKbToast("⚠️ "+chk.msg);
      return;
    }
    const parsed=chk.parsed;
    if(solo)setCinemaErrors([]);
    if(streaming)stopScreenShare();
    ytPosRef.current=0;_ytMutedRef.current=!1;setRemoteMuted(!1);setIsPaused(!1);setMediaErr("");setDriftWarn("");
    if(typeof directUrl!=="string")setYtInput("");
    try{document.activeElement&&document.activeElement.blur()}catch{}
    setLinkStatus({state:"valid",msg:chk.warn||`Link hợp lệ (${parsed.label}) — đang tải video...`,suggestLiveTab:parsed.kind==="iframe"});
    addLinkHistory(parsed.url,parsed.label);
    if(parsed.kind==="youtube"){
      setYtId(parsed.id);setExtMedia(null);
      setStatusTxt("Đang phát YouTube đồng bộ cho cả rạp!");
      if(chRef.current)chRef.current.send({type:"broadcast",event:"wp-yt",payload:_stampWp({from:peerIdRef.current,ytId:parsed.id,extMedia:null})});
    }else{
      const film=themeId==="marvel"&&parsed.kind==="video"&&step==="room"&&rtStatus==="live"&&membersRef.current.some(m=>m.id!==peerIdRef.current)
        ?{...parsed,groupStart:true}:parsed;
      setYtId(null);setExtMedia(film);
      setStatusTxt(parsed.kind==="iframe"?("Đang mở "+parsed.label+" trên màn chiếu! (Nếu web chặn nhúng, bấm 📺 Live Tab)"):("Đang phát "+parsed.label+" đồng bộ cho cả rạp!"));
      if(chRef.current)chRef.current.send({type:"broadcast",event:"wp-yt",payload:_stampWp({from:peerIdRef.current,ytId:null,extMedia:film})});
    }
  };
  const handleViewerReconnect=()=>{
    if(!chRef.current)return;
    setStatusTxt("Đang kết nối lại màn chiếu từ chủ rạp...");
    const ch=chRef.current;
    ch.send({type:"broadcast",event:"wp-req",payload:_stampWp({from:peerIdRef.current})});
    setTimeout(()=>{
      if(chRef.current===ch&&!isHostRef.current&&!remoteStreamRef.current&&!ytIdRef.current&&!extMediaRef.current){
        ch.send({type:"broadcast",event:"wp-req",payload:_stampWp({from:peerIdRef.current})});
      }
    },1200);
  };
  const handleReportPlaybackIssue=issueLabel=>{
    const now=new Date(),tm=String(now.getHours()).padStart(2,"0")+":"+String(now.getMinutes()).padStart(2,"0");
    const msg={id:Date.now()+"_rep",name:nickRef.current||"Khán giả",seat:seatRef.current,text:`🚨 Báo lỗi phát: ${issueLabel}`,time:tm,host:isHostRef.current,isFx:!0};
    setMsgs(p=>[...p.slice(-80),msg]);
    if(chRef.current)chRef.current.send({type:"broadcast",event:"wp-chat",payload:_stampWp(msg)});
    _showKbToast("Đã gửi báo lỗi: "+issueLabel);
  };

  const handleTransferHost=async target=>{
    if(!isHostRef.current||!target||target.id===peerIdRef.current)return;
    if(streaming)stopScreenShare();
    setIsHost(!1);isHostRef.current=!1;
    setMembers(prev=>prev.map(m=>({...m,host:m.id===target.id})));
    if(chRef.current){
      chRef.current.send({type:"broadcast",event:"wp-transfer-host",payload:_stampWp({from:peerIdRef.current,to:target.id,toName:target.name})});
      try{await chRef.current.track({name:nickRef.current||"Fan",host:!1,seat:seatRef.current,oxy:onOxyRef.current,av:avatarRef.current,of:outfitRef.current})}catch{}
      const now=new Date(),tm=String(now.getHours()).padStart(2,"0")+":"+String(now.getMinutes()).padStart(2,"0");
      const msg={id:Date.now()+"_host",name:nickRef.current||"Chủ rạp",seat:seatRef.current,text:`👑 đã nhường quyền Chủ rạp cho ${target.name}!`,time:tm,host:!1,isFx:!0};
      setMsgs(p=>[...p.slice(-80),msg]);
      chRef.current.send({type:"broadcast",event:"wp-chat",payload:_stampWp(msg)});
    }
  };
  const handleCycleOutfit=async()=>{
    const idx=_CHIBI_OUTFITS.findIndex(x=>x.id===outfitRef.current);
    const next=_CHIBI_OUTFITS[(idx+1)%_CHIBI_OUTFITS.length];
    setOutfitId(next.id);outfitRef.current=next.id;
    const me={id:peerIdRef.current,name:nickRef.current||"Fan",host:isHostRef.current,seat:seatRef.current,oxy:onOxyRef.current,av:avatarRef.current,of:next.id};
    setMembers(prev=>[...prev.filter(m=>m.id!==peerIdRef.current),me]);
    showSeatBubble(seatRef.current,"👕 Đã đổi "+next.label);
    if(chRef.current){
      chRef.current.send({type:"broadcast",event:"wp-iam",payload:_stampWp(me)});
      try{await chRef.current.track({name:me.name,host:me.host,seat:me.seat,oxy:me.oxy,av:me.av,of:next.id})}catch{}
    }
  };
  const handleSeatEmote=act=>{
    triggerSeatAction(peerIdRef.current,act);
    showSeatBubble(seatRef.current,act==="cheer"?"🙌 CỐ LÊN!!":"👋 Chào cả rạp!");
    if(chRef.current)chRef.current.send({type:"broadcast",event:"wp-action",payload:_stampWp({id:peerIdRef.current,seat:seatRef.current,act})});
  };

  const handleToggleOxygen=async()=>{
    if(themeRef.current!=="t1")return;
    const next=!onOxygen;
    setOnOxygen(next);onOxyRef.current=next;
    const curBpm=152+Math.floor(Math.random()*34);
    setBpm(curBpm);
    if(chRef.current){
      try{await chRef.current.track({name:nickRef.current||"Fan",host:isHostRef.current,seat:seatRef.current,oxy:next,av:avatarRef.current,of:outfitRef.current})}catch{}
      const now=new Date();
      const tm=String(now.getHours()).padStart(2,"0")+":"+String(now.getMinutes()).padStart(2,"0");
      const msg={
        id:Date.now()+"_oxy",name:nickRef.current||"Fan",seat:seatRef.current,
        text:next?`🚑 vừa phải móc bình OXY ra thở gấp!! (Nhịp tim ${curBpm} BPM)`:"😮‍💨 đã tháo bình oxy, tạm thời qua cơn nguy kịch!",
        time:tm,host:isHostRef.current,isOxy:!0
      };
      setMsgs(p=>[...p.slice(-80),msg]);
      chRef.current.send({type:"broadcast",event:"wp-chat",payload:_stampWp(msg)});
      if(next){handleReact("🫁");spawnCrawler(nickRef.current||"Fan T1",seatRef.current);chRef.current.send({type:"broadcast",event:"wp-oxy-crawl",payload:_stampWp({who:nickRef.current||"Fan T1",seat:seatRef.current})});}
    }
  };
  const handleTriggerFx=fx=>{
    const payload={fx,sender:nickRef.current||"Fan",seat:seatRef.current};
    triggerFxDisplay(payload);
    setFxModalOpen(!1);
    if(chRef.current)chRef.current.send({type:"broadcast",event:"wp-fx",payload:_stampWp(payload)});
    // Also announce in chat
    const now=new Date();
    const tm=String(now.getHours()).padStart(2,"0")+":"+String(now.getMinutes()).padStart(2,"0");
    const sysMsg={id:Date.now()+"_fx",name:payload.sender,seat:payload.seat,text:`đã kích hoạt hiệu ứng ${fx.icon} ${fx.name}!`,time:tm,host:isHostRef.current,isFx:!0};
    setMsgs(p=>[...p.slice(-80),sysMsg]);
    if(chRef.current)chRef.current.send({type:"broadcast",event:"wp-chat",payload:_stampWp(sysMsg)});
  };

  const handleSendChat=e=>{
    e&&e.preventDefault();
    const t=chatTxt.trim();
    if(!t)return;
    const now=new Date();
    const tm=String(now.getHours()).padStart(2,"0")+":"+String(now.getMinutes()).padStart(2,"0");
    const msg={id:Date.now()+"_"+Math.random(),name:nickRef.current||"Fan",seat:seatRef.current,text:t,time:tm,host:isHostRef.current};
    setMsgs(p=>[...p.slice(-80),msg]);showSeatBubble(seatRef.current,t);
    setChatTxt("");
    if(chRef.current)chRef.current.send({type:"broadcast",event:"wp-chat",payload:_stampWp(msg)});
  };

  const handleReact=emoji=>{
    spawnFloat(emoji);
    showSeatBubble(seatRef.current,emoji==="__T1LOGO__"?"🔥 T1 WIN!":emoji==="__MVLOGO__"?"🔥 MARVEL!":emoji);
    if(chRef.current)chRef.current.send({type:"broadcast",event:"wp-react",payload:_stampWp({emoji,seat:seatRef.current})});
  };

  const copyInviteFor=async(code,tid)=>{
    const base="https://khoa560560.github.io/marvel-tracker/";
    const effTheme=_getRoomTheme(code)||tid;
    const link=`${base}?room=${encodeURIComponent(code)}&theme=${effTheme}${effTheme==="marvel"?"&host="+activeRoomRef.current.host+"&latest=1":""}`;
    try{
      if(!navigator.clipboard?.writeText)throw Error("clipboard unavailable");
      await navigator.clipboard.writeText(link);
      setCopied(!0);setTimeout(()=>setCopied(!1),2200);
    }catch{window.prompt("Sao chép liên kết mời bạn:",link)}
  };

  const handleCopyInvite=()=>copyInviteFor(roomCode,themeId);
  const clearMarvelInvite=()=>{
    try{const u=new URL(window.location.href);if(u.searchParams.has("room")&&_resolveInviteParams(u.searchParams.get("room"),u.searchParams.get("theme")).theme==="marvel"){for(const k of ["room","theme","host","latest"])u.searchParams.delete(k);history.replaceState(history.state,"",u)}}catch{}
  };
  const leaveMarvelShared=close=>{
    // Leaving on purpose closes the room for good: the next invitation is a new link.
    if(isHostRef.current&&_ownsRoom)_roomStore("readwrite",s=>s.delete("room")).catch(()=>{}).then(()=>{_ownsRoom=!1;_claim=null;_unclaim()});
    cleanupRoom();clearMarvelInvite();setRoomCode("");setParty(false);setLobbyErr("");
    if(close){setIsHost(false);isHostRef.current=false;setStep("lobby");cl()}else enterSolo();
  };
  _kbStateRef.current={isHost,ytId,extMedia,streaming,isPaused,themeId,onOxygen,handleHostTogglePause,handleHostSeek,toggleTrueFullscreen,handleToggleOxygen,setLightsOff};if(!o)return null;
  const th=_WP_THEMES[themeId]||_WP_THEMES.marvel;
  const lobbySeatMap=new Map();for(const lm of lobbyMembers){lobbySeatMap.set(lm.seat,lm)}const seatOccupants=new Map();
  for(const mb of members){seatOccupants.set(mb.seat,mb)}const oxyCount=members.filter(m=>m.oxy).length||(onOxygen?1:0);

  const renderPlaybackMeta=()=>C.jsxs("div",{className:"mt-1.5 flex flex-wrap items-center gap-1.5 text-[10px]",children:[
    isHost&&C.jsxs("select",{
      value:streamQuality,onChange:e=>setStreamQuality(e.target.value),"aria-label":"Chất lượng Live Tab",
      style:{background:"#0b0c12",border:"1px solid rgba(255,255,255,0.16)",color:"#e4e4e7"},
      className:"rounded-md px-1.5 py-0.5 text-[10px] font-bold outline-none",
      children:Object.entries(_STREAM_PRESETS).map(([k,v])=>C.jsx("option",{value:k,children:"Live: "+v.label},k))
    }),
    (streaming||remoteLive)&&C.jsx("span",{
      style:{border:"1px solid "+(shareAudioOk?"rgba(16,185,129,0.45)":"rgba(239,68,68,0.6)"),background:shareAudioOk?"rgba(16,185,129,0.12)":"rgba(239,68,68,0.18)",color:shareAudioOk?"#6ee7b7":"#fca5a5"},
      className:"rounded-md px-2 py-0.5 font-bold",
      children:shareAudioOk?"🔊 Có audio track":"🔇 Không có âm thanh (bật Share tab audio)"
    }),
    shareSurface==="monitor"&&streaming&&C.jsx("span",{className:"rounded-md border border-amber-400/50 bg-amber-500/15 px-2 py-0.5 font-bold text-amber-200",children:"⚠️ Đang chia sẻ Toàn màn hình"}),
    streaming&&C.jsx("span",{className:"rounded-md border border-zinc-500/40 bg-white/5 px-2 py-0.5 font-medium text-zinc-300",title:"Nếu khung phim bị trắng/đen khi Live Tab: vào chrome://settings/system (hoặc coccoc://settings/system) → tắt 'Sử dụng tăng tốc đồ họa khi khả dụng' → khởi động lại trình duyệt.",children:"💡 Bị màn trắng/đen? Tắt 'Tăng tốc đồ họa' trong Cài đặt Chrome/Cốc Cốc"}),
    (streaming||remoteLive)&&rtcState!=="idle"&&C.jsxs("span",{className:"rounded-md border border-white/15 bg-white/5 px-2 py-0.5 font-bold text-zinc-300",children:[
      "WebRTC: ",rtcState,
      rtcStats&&rtcStats.w>0?` · ${rtcStats.w}×${rtcStats.h}${rtcStats.fps?` @${rtcStats.fps}fps`:""} · ${rtcStats.kbps}kbps${rtcStats.rttMs!=null?` · ${rtcStats.rttMs}ms`:""}${rtcStats.lost>0?` · loss:${rtcStats.lost}`:""}`:""
    ]}),
    driftWarn&&C.jsx("span",{className:"rounded-md border border-amber-400/45 bg-amber-500/15 px-2 py-0.5 font-bold text-amber-200",children:"⏱ "+driftWarn}),
    linkStatus.msg&&!streaming&&!remoteLive&&C.jsxs("span",{
      style:{border:"1px solid "+(linkStatus.state==="auth_required"||linkStatus.state==="invalid"?"rgba(239,68,68,0.5)":"rgba(56,189,248,0.35)"),background:"rgba(255,255,255,0.05)"},
      className:"inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 font-semibold text-zinc-200",
      children:[
        C.jsx("span",{children:linkStatus.msg}),
        isHost&&linkStatus.suggestLiveTab&&C.jsx("button",{type:"button",onClick:handleStartScreenShare,style:{background:th.accent},className:"rounded px-1.5 py-0.5 text-[9px] font-black text-white",children:"📺 Dùng Live Tab"})
      ]
    }),
    isHost&&C.jsx("button",{
      type:"button",onClick:()=>{setQueueTab("queue");setQueueModalOpen(!0)},
      className:"rounded-md border border-white/15 bg-white/5 px-2 py-0.5 font-bold text-zinc-200 hover:bg-white/15",
      children:`📋 Hàng đợi (${watchQueue.length}) · Lịch sử`
    }),
    cinemaErrors.length>0&&C.jsx("button",{
      type:"button",onClick:()=>{setQueueTab("errors");setQueueModalOpen(!0)},
      className:"rounded-md border border-red-500/45 bg-red-500/15 px-2 py-0.5 font-bold text-red-300 hover:bg-red-500 hover:text-white",
      children:`⚠️ Lỗi (${cinemaErrors.length})`
    }),
    !isHost&&(remoteLive||ytId||extMedia)&&C.jsxs("div",{className:"ml-auto flex items-center gap-1",children:[
      C.jsx("button",{type:"button",onClick:()=>handleReportPlaybackIssue("Không có âm thanh"),className:"rounded-md border border-white/15 bg-white/5 px-2 py-0.5 font-bold text-zinc-300 hover:bg-red-500/25 hover:text-white",children:"🚨 Báo mất tiếng"}),
      C.jsx("button",{type:"button",onClick:()=>handleReportPlaybackIssue("Mất hình / đứng video"),className:"rounded-md border border-white/15 bg-white/5 px-2 py-0.5 font-bold text-zinc-300 hover:bg-red-500/25 hover:text-white",children:"🚨 Báo mất hình"})
    ]})
  ]});

  // Keep the real playback subtree mounted across view and camera changes.
  const player=(solo||step==="room")&&C.jsxs("div",{
    ...(themeId==="marvel"?{className:"mh-player"}:{
      style:{
        position:"relative",width:"100%",height:viewMode==="focus"?"100%":"auto",
        maxWidth:viewMode==="focus"?"100%":"820px",
        maxHeight:viewMode==="focus"?"100vh":"46vh",
        aspectRatio:viewMode==="focus"?"auto":"16/9",background:"#000",borderRadius:viewMode==="focus"?"0":"0.55rem",overflow:"hidden",
        boxShadow:viewMode==="focus"?"none":(themeId==="t1"?undefined:`0 0 60px ${th.accent}44, 0 18px 40px rgba(0,0,0,0.85)`),
        border:viewMode==="focus"?"none":(themeId==="t1"?"1.5px solid rgba(212,175,55,0.45)":"2px solid rgba(245,197,24,0.52)")
      },className:viewMode==="cinema3d"?(themeId==="t1"?`t1-screen-frame ${(streaming||remoteLive||ytId||extMedia)&&!isPaused?"t1-screen-playing":""}`:""):"",
    }),
    children:[
      themeId==="t1"&&t1BootUid>0&&C.jsx("div",{key:"boot_"+t1BootUid,className:"t1-screen-boot"}),
      streaming&&C.jsx("video",{ref:el=>{localVideoRef.current=el;if(el&&localStreamRef.current&&el.srcObject!==localStreamRef.current){el.srcObject=localStreamRef.current;el.muted=!0;el.play().catch(()=>{})}},onLoadedMetadata:e=>{e.currentTarget.muted=!0;e.currentTarget.play().catch(()=>{})},autoPlay:!0,playsInline:!0,muted:!0,controls:!1,style:{width:"100%",height:"100%",objectFit:"contain",pointerEvents:"none",transform:"translateZ(0)"}}),
      !streaming&&remoteLive&&C.jsx("video",{ref:remoteVideoRef,autoPlay:!0,playsInline:!0,controls:!1,disablePictureInPicture:!0,onContextMenu:e=>e.preventDefault(),style:{width:"100%",height:"100%",objectFit:"contain",pointerEvents:"none"}}),
      !streaming&&!remoteLive&&ytId&&C.jsxs("div",{style:{position:"relative",width:"100%",height:"100%"},children:[C.jsx("iframe",{
        title:"YouTube",ref:ytFrameRef,src:`https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0&enablejsapi=1&controls=${themeId==="marvel"?1:0}&origin=${encodeURIComponent(window.location.origin)}`,onLoad:()=>{try{ytFrameRef.current&&ytFrameRef.current.contentWindow&&ytFrameRef.current.contentWindow.postMessage(JSON.stringify({event:"listening",id:1}),"https://www.youtube.com");if(themeId==="marvel")for(const name of ["onStateChange","onPlaybackRateChange"])ytFrameRef.current?.contentWindow?.postMessage(JSON.stringify({event:"command",func:"addEventListener",args:[name]}),"https://www.youtube.com")}catch{}},
        allow:"autoplay; fullscreen; encrypted-media",allowFullScreen:!0,
        style:{width:"100%",height:"100%",border:0,pointerEvents:themeId==="marvel"?"auto":"none"}
      }),themeId!=="marvel"&&C.jsx("div",{onClick:()=>{if(isHost){handleHostTogglePause();_showKbToast(isPaused?"▶ Phát tiếp cả rạp":"⏸ Tạm dừng cả rạp")}},onContextMenu:e=>e.preventDefault(),title:solo?"Phát hoặc tạm dừng (Space)":isHost?"Bấm màn hình hoặc phím Space để Phát / Tạm dừng cả rạp":"",style:{position:"absolute",inset:0,zIndex:5,background:"transparent",cursor:isHost?"pointer":"default"}})]}),
        !streaming&&!remoteLive&&!ytId&&extMedia&&(extMedia.kind==="video"||extMedia.kind==="hls")&&C.jsxs("div",{style:{position:"relative",width:"100%",height:"100%"},children:[
          C.jsx("video",{ref:extVideoRef,autoPlay:!extMedia?.groupStart,playsInline:!0,controls:!1,disablePictureInPicture:!0,onContextMenu:e=>e.preventDefault(),onTimeUpdate:e=>{if(isHost)ytPosRef.current=Math.floor(e.currentTarget.currentTime||0)},onEnded:()=>{if(isHost&&watchQueue.length>0){const [nxt,...rest]=watchQueue;setWatchQueue(rest);handlePlayYt(null,nxt.url);}},style:{width:"100%",height:"100%",objectFit:"contain",background:"#000",pointerEvents:"none"}}),
          themeId==="marvel"?C.jsx(_MarvelTransport,{video:extVideoRef,controls:transportRef,host:isHost,
            toggle:handleHostTogglePause,seek:handleHostSeek,focus:viewMode==="focus",expand:toggleTrueFullscreen,
            lights:lightsOff,light:setLightsOff,muted:setRemoteMuted,notify:_showKbToast},extMedia.url):C.jsx("div",{onClick:()=>{if(isHost){handleHostTogglePause();_showKbToast(isPaused?"▶ Phát tiếp cả rạp":"⏸ Tạm dừng cả rạp")}},onContextMenu:e=>e.preventDefault(),title:solo?"Phát hoặc tạm dừng (Space)":isHost?"Bấm màn hình hoặc phím Space để Phát / Tạm dừng cả rạp":"",style:{position:"absolute",inset:0,zIndex:5,background:"transparent",cursor:isHost?"pointer":"default"}}),
          mediaLoading&&!mediaErr&&C.jsx("div",{style:{pointerEvents:"none",position:"absolute",inset:0,zIndex:10,display:"flex",alignItems:"center",justifyContent:"center",background:"rgba(0,0,0,0.45)"},children:C.jsx("span",{className:"rounded-xl border border-white/15 bg-black/80 px-4 py-2 text-xs font-bold text-zinc-200",children:"⏳ Đang tải nguồn video..."})}),
          mediaErr&&C.jsxs("div",{style:{position:"absolute",inset:0,zIndex:14,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"1.25rem",textAlign:"center",background:"rgba(8,8,12,0.92)"},children:[
            C.jsx("p",{className:"text-sm font-black text-red-400",children:"⚠️ Không thể phát video"}),
            C.jsx("p",{className:"mt-1.5 max-w-md text-xs text-zinc-300",children:mediaErr}),
            C.jsxs("div",{className:"mt-3 flex flex-wrap items-center justify-center gap-2",children:[
              C.jsx("button",{type:"button",onClick:()=>{setMediaErr("");setExtMedia(m=>m?{...m,_retry:Date.now()}:m)},className:"rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/20",children:"🔄 Thử tải lại"}),
              isHost&&C.jsx("button",{type:"button",onClick:handleStopMedia,className:"rounded-lg border border-red-500/45 bg-red-500/20 px-3 py-1.5 text-xs font-bold text-red-200 hover:bg-red-500 hover:text-white",children:"⏹ Dừng phát"})
            ]})
          ]})
        ]}),
      !streaming&&!remoteLive&&!ytId&&extMedia&&extMedia.kind==="iframe"&&C.jsx("iframe",{
        src:extMedia.url,allow:"autoplay; fullscreen; encrypted-media; picture-in-picture",allowFullScreen:!0,referrerPolicy:"no-referrer-when-downgrade",
        style:{width:"100%",height:"100%",border:0,background:"#000"}
      }),
      !streaming&&!remoteLive&&!ytId&&!extMedia&&(themeId==="marvel"
        ? C.jsxs("div",{className:"mh-idle",children:[
            C.jsx("img",{src:"./assets/marvel-logo.svg",alt:"Marvel",draggable:false}),
            C.jsx("span",{children:"FAN CINEMA"}),
            C.jsx("strong",{children:"Chờ phát phim"}),
            !isHost&&C.jsx("p",{children:hostAway?"Chủ rạp đang vắng mặt":"Chủ phòng sẽ bắt đầu buổi chiếu"})
          ]})
        : C.jsxs("div",{
        style:{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"1.25rem",textAlign:"center",background:themeId==="t1"?"radial-gradient(ellipse at 50% 40%, rgba(228,0,43,0.12), #080809 70%)":"radial-gradient(circle, rgba(255,255,255,0.04), #050507)"},
        children:[
          C.jsx("div",{style:{filter:`drop-shadow(0 0 18px ${th.accent})`},children:C.jsx(_CinemaLogo,{id:th.id,size:"lg"})}),
          themeId==="t1"&&C.jsx("p",{style:{color:"#D4AF37",fontSize:"10px",letterSpacing:"0.3em"},className:"mt-2 font-black uppercase",children:"T1 LEGACY ARENA · CHAMPIONSHIP VIP CINEMA"}),
          C.jsx("p",{className:"mt-2 text-sm font-bold text-white",children:statusTxt||"Màn chiếu đang chờ phát"}),
          themeId==="t1"&&isHost&&C.jsxs("div",{className:"mt-3.5 flex flex-wrap items-center justify-center gap-2.5",children:[
            C.jsx("button",{type:"button",onClick:focusT1LinkInput,style:{border:"1px solid rgba(212,175,55,0.5)",background:"rgba(34,35,40,0.9)"},className:"rounded-xl px-4 py-2 text-xs font-black text-white transition hover:border-[#D4AF37] hover:bg-[#2a2b32]",children:"🔗 Dán link phim"}),
            C.jsx("button",{type:"button",onClick:handleStartScreenShare,style:{background:"#E4002B"},className:"rounded-xl px-4 py-2 text-xs font-black text-white shadow transition hover:bg-[#ff1744]",children:"📺 Chiếu từ tab"})
          ]}),
          C.jsx("p",{className:"mt-2.5 max-w-md text-[11px] text-zinc-400",children:themeId==="t1"?"Chủ rạp dán link YouTube/MP4/HLS hoặc bấm Chiếu từ tab Chrome (nhớ bật Chia sẻ âm thanh thẻ).":"Bấm 📺 Chiếu từ Tab phim bên dưới (nhớ tích Chia sẻ âm thanh) hoặc dán link YouTube để chiếu lên rạp 3D!"})
        ]
      })),
      themeId!=="marvel"&&viewMode==="focus"&&C.jsx("button",{type:"button",onClick:toggleTrueFullscreen,style:{position:"absolute",top:"0.85rem",left:"0.85rem",zIndex:30,background:"rgba(0,0,0,0.55)",border:"1px solid rgba(255,255,255,0.22)",opacity:0.75},className:"rounded-lg px-3 py-1.5 text-xs font-bold text-white backdrop-blur-sm transition hover:opacity-100 hover:bg-[#e62429]",children:"✕ Thoát toàn màn hình (ESC)"}),isPaused&&(remoteLive||ytId&&themeId!=="marvel"||streaming)&&C.jsx("div",{style:{pointerEvents:"none",position:"absolute",inset:0,zIndex:12,background:"rgba(0,0,0,0.45)",display:"flex",alignItems:"center",justifyContent:"center"},children:C.jsx("div",{style:{background:"rgba(15,16,20,0.9)",border:"1px solid rgba(255,255,255,0.2)"},className:"rounded-2xl px-5 py-2.5 text-sm font-black text-white shadow-xl",children:solo?"Tạm dừng":"⏸ Chủ rạp đang tạm dừng"})}),(remoteLive||themeId!=="marvel"&&(extMedia&&(extMedia.kind==="video"||extMedia.kind==="hls")))&&remoteMuted&&C.jsx("button",{
        type:"button",
        onClick:()=>{const vid=remoteVideoRef.current||extVideoRef.current;if(vid){vid.muted=!1;vid.play().catch(()=>{});setRemoteMuted(!1)}},
        style:{position:"absolute",top:"0.75rem",right:"0.75rem",zIndex:20,background:th.accent},
        className:"rounded-lg px-3 py-1.5 text-xs font-bold text-white shadow-lg",
        children:"🔊 Bật âm thanh"
      }),

      // === ROOM-WIDE 3D CHEERING EFFECT OVERLAY ===
      activeFx?.fx&&themeId==="marvel"&&C.jsx("div",{className:"mh-reaction",style:{borderColor:activeFx.fx.color},children:activeFx.sender+" · "+activeFx.fx.name}),
      activeFx&&themeId==="t1"&&C.jsx(_T1FxOverlay,{activeFx,onClear:()=>setActiveFx(null)}),
      activeFx&&themeId!=="marvel"&&themeId!=="t1"&&C.jsxs("div",{
        key:activeFx.uid,
        style:{pointerEvents:"none",position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",overflow:"hidden",background:`radial-gradient(circle, ${activeFx.fx.color}33, transparent 70%)`},
        children:[
          // Confetti / Sparks / Official T1 Logo Rain for Legendary T1 effects
          Array.from({length:18}).map((_,i)=>{
            const isT1Legend=themeId==="t1"&&/HUYỀN THOẠI/i.test(activeFx.fx.rarity||"");
            return isT1Legend
              ? C.jsx("img",{
                  src:"./assets/t1-logo.svg",
                  alt:"T1",
                  className:"fc-confetti",
                  style:{
                    position:"absolute",top:"-24px",left:(3+i*5.3)+"%",
                    width:i%2===0?"34px":"24px",height:"auto",
                    animationDelay:(i%6)*0.24+"s",
                    filter:"drop-shadow(0 0 10px rgba(228,0,43,0.9))"
                  }
                },i)
              : C.jsx("span",{
                  className:"fc-confetti",
                  style:{
                    position:"absolute",top:"-10px",left:(4+i*5.3)+"%",
                    animationDelay:(i%6)*0.22+"s",
                    fontSize:i%2===0?"1.2rem":"0.9rem"
                  },
                  children:i%3===0?activeFx.fx.icon:i%2===0?"✨":"🔴"
                },i);
          }),
          // Central Glowing 3D Emblem
          C.jsx("div",{
            className:activeFx.fx.id==="portal"||activeFx.fx.id==="galaxy"?"fc-spin":"fc-glow",
            style:{
              fontSize:"5rem",lineHeight:1,
              filter:`drop-shadow(0 0 28px ${activeFx.fx.color})`
            },
            children:activeFx.fx.icon
          }),
          // Announcement Banner
          C.jsxs("div",{
            className:"fc-banner mt-3 rounded-2xl px-5 py-2 text-center backdrop-blur-md",
            style:{background:"rgba(10,6,10,0.82)",border:"1.5px solid "+activeFx.fx.color,boxShadow:`0 0 24px ${activeFx.fx.color}66`},
            children:[
              C.jsx("p",{style:{color:activeFx.fx.color},className:"text-xs font-black uppercase tracking-widest",children:activeFx.fx.name}),
              C.jsxs("p",{className:"text-[11px] text-zinc-200",children:[C.jsx("strong",{className:"text-white",children:activeFx.sender})," (Ghế ",activeFx.seat,") tiếp lửa cho cả rạp!" ]})
            ]
          })
        ]
      }),


      // Floating Reactions
      C.jsx("div",{
        style:{pointerEvents:"none",position:"absolute",inset:0,overflow:"hidden"},
        children:floats.map(f=>(f.emoji==="__T1LOGO__"||f.emoji==="__MVLOGO__")
          ? C.jsx("img",{
              src:f.emoji==="__T1LOGO__"?"./assets/t1-logo.svg":"./assets/marvel-logo.svg",
              alt:"Logo",className:"fc-float",
              style:{position:"absolute",bottom:"14px",left:f.left+"%",height:"34px",width:"auto",filter:"drop-shadow(0 0 12px rgba(228,0,43,0.95))"}
            },f.id)
          : C.jsx("span",{
              className:"fc-float",
              style:f.emoji.length>3?{position:"absolute",bottom:"14px",left:f.left+"%",fontSize:"0.95rem",fontWeight:900,color:"#fff",background:"rgba(228,0,43,0.88)",border:"1px solid #f5c518",borderRadius:"999px",padding:"4px 12px",whiteSpace:"nowrap",boxShadow:"0 4px 16px rgba(228,0,43,0.6)"}:{position:"absolute",bottom:"14px",left:f.left+"%",fontSize:"1.9rem",fontWeight:900,color:"#f5c518",textShadow:"0 2px 12px rgba(228,0,43,0.9)"},
              children:f.emoji
            },f.id))
      })
    ]
  });
  if(step==="joining")return C.jsx("div",{className:"mh-choose",role:"dialog","aria-modal":"true","aria-label":"Vào rạp Marvel",children:C.jsxs("section",{children:[C.jsx("h2",{children:lobbyErr?"Không vào được rạp":"Đang vào rạp Marvel…"}),C.jsx("p",{role:"status",children:lobbyErr||"Đang kết nối với phòng xem chung."}),C.jsx("button",{type:"button",className:"mh-party-link",onClick:()=>leaveMarvelShared(true),children:"Đóng"})]})});
  if(themeId==="marvel"&&(solo||step==="room"))return C.jsx(_SoloCinema,{
    children:player,focus:viewMode==="focus",fullscreen:toggleTrueFullscreen,exit:solo?leaveSolo:()=>leaveMarvelShared(true),invite:inviteFromSolo,
    scene:marvelSceneRef,shared:step==="room",host:isHost,copied,connection:rtStatus,connectionIssue:rtIssue,reconnectRoom:reconnectMarvelRoom,memberCount:Math.max(1,members.length),hostAway,
    onPhysicalSeat:id=>{physicalSeatRef.current=id;if(chRef.current)void handleChangeSeat(id)},
    canSeat:id=>!membersRef.current.some(m=>m.id!==peerIdRef.current&&m.seat===id),reservedSeat:solo?undefined:selectedSeat,reconnect:handleViewerReconnect,
    media:extMedia||ytId,playingLive:streaming||remoteLive,paused:isPaused,pause:handleHostTogglePause,
    stop:handleStopMedia,share:handleStartScreenShare,shareAudio:shareAudioOk,
    play:handlePlayYt,url:ytInput,setUrl:setYtInput,favorites:favSources,ytFrame:ytFrameRef,
    toast:_kbToast,lights:lightsOff,setLights:setLightsOff,
    error:mediaErr||(!["valid","idle"].includes(linkStatus.state)?linkStatus.msg:""),
    warning:extMedia?.kind==="iframe"?linkStatus.msg:!streaming&&cinemaErrors[0]?.msg
  });
  if(step==="lobby"&&themeId==="marvel"&&!party)return C.jsx("div",{
    className:"mh-choose",role:"dialog","aria-modal":"true","aria-label":"Chọn rạp",children:
    C.jsxs("section",{children:[
      C.jsx("button",{className:"mh-close",type:"button","aria-label":"Đóng",onClick:cl,children:"×"}),
      C.jsx("h2",{children:"Chọn rạp 3D"}),
      C.jsx("div",{className:"mh-venues",children:Object.values(_WP_THEMES).map(t=>C.jsxs("button",{
        type:"button","aria-label":t.name,onClick:t.id==="marvel"?enterSolo:()=>setThemeId("t1"),onPointerEnter:t.id==="marvel"?_prepareHall:void 0,
        children:[C.jsx(_CinemaLogo,{id:t.id,size:"lg"}),C.jsx("strong",{children:t.name}),
          C.jsx("span",{children:t.id==="marvel"?"Vào rạp ngay":"Xem cùng bạn bè"})]
      },t.id))}),
      C.jsx("button",{type:"button",className:"mh-party-link",onClick:inviteFromSolo,children:"Tạo phòng xem chung"})
    ]})
  });
  // FULLSCREEN OVERLAY
  return C.jsx("div",{
    style:{position:"fixed",inset:0,zIndex:60,background:th.bg,display:"flex",flexDirection:"column",overflow:"hidden"},
    role:"dialog","aria-modal":"true",
    children:step==="lobby"
      ? // =================== ENTRY & SEAT PICKER MODAL ===================
        C.jsx("div",{
          style:{flex:1,display:"flex",alignItems:"center",justifyContent:"center",padding:"1rem",overflowY:"auto",position:"relative"},
          children:[
            C.jsx("button",{
              key:"close-lb",type:"button",onClick:cl,style:{display:isInvite?"none":"block",position:"absolute",top:"1rem",right:"1rem",background:"rgba(255,255,255,0.08)"},
              className:"rounded-full p-2 text-zinc-300 hover:bg-white/20 hover:text-white",
              children:C.jsx(dy,{className:"h-5 w-5"})
            }),
            C.jsxs("div",{
              key:"seat-card",
              style:{width:"100%",maxWidth:"34rem",background:"rgba(18,11,16,0.92)",border:"1px solid "+th.cardBorder,boxShadow:"0 24px 80px rgba(0,0,0,0.75)"},
              className:"rounded-2xl p-5 backdrop-blur-md sm:p-6",
              children:[
                C.jsx("p",{style:{color:th.accent,letterSpacing:"0.2em"},className:"text-center text-[10px] font-black uppercase",children:"YOUR SEAT · YOUR CINEMA"}),
                C.jsx("h2",{className:"mt-1 text-center text-2xl font-black text-white",children:"Một chỗ ngồi đang chờ bạn."}),
                C.jsx("p",{className:"mt-1 text-center text-xs text-zinc-400",children:"Chọn rạp chủ đề, nhập tên và chọn ghế trống để vào xem cùng cả rạp."}),

                // 2 Independent Cinema Lobbies
                C.jsx("div",{className:"mt-4 grid grid-cols-2 gap-3",children:Object.values(_WP_THEMES).map(t=>{
                  const act=themeId===t.id;
                  return C.jsxs("button",{
                    key:t.id,type:"button",onClick:()=>{if(t.id==="marvel"){enterSolo();return}setThemeId(t.id);setLobbyErr("")},
                    style:{
                      border:act?"2px solid "+t.gold:"1px solid rgba(255,255,255,0.1)",
                      background:act?"rgba(228,0,43,0.18)":"rgba(255,255,255,0.03)"
                    },
                    className:"flex flex-col items-center gap-1 rounded-xl py-2.5 px-2 transition hover:border-white/30",
                    children:[
                      C.jsx(_CinemaLogo,{id:t.id,size:"md"}),
                      C.jsx("span",{className:"text-xs font-bold text-white",children:t.name})
                    ]
                  });
                })}),

                // Display Name + Optional Room Code
                C.jsxs("div",{className:"mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2",children:[
                  C.jsxs("div",{children:[
                    C.jsx("label",{className:"mb-1 block text-[11px] font-bold text-zinc-400",children:"Tên hiển thị"}),
                    C.jsx("input",{
                      type:"text",value:nick,onChange:e=>setNick(e.target.value),
                      placeholder:themeId==="t1"?"Fan T1 / Faker...":"Fan Marvel / Tony...",
                      className:"w-full rounded-xl border border-white/15 bg-[#0b070a] px-3 py-2 text-sm text-white placeholder-zinc-600 outline-none focus:border-[#e4002b]"
                    })
                  ]}),
                  C.jsxs("div",{children:[
                    C.jsx("label",{className:"mb-1 block text-[11px] font-bold text-zinc-400",children:themeId==="t1"?"Mã phòng T1 (trống = tạo mới)":"Mã phòng Marvel (trống = tạo mới)"}),
                    C.jsx("input",{
                      type:"text",value:roomCode,
                      onChange:e=>{
                        const v=e.target.value.toUpperCase();
                        setRoomCode(v);
                        setLobbyErr("");
                      },
                      placeholder:themeId==="t1"?"VD: T1-4821 hoặc 4821":"VD: MCU-5678 hoặc 5678",
                      className:"w-full rounded-xl border border-white/15 bg-[#0b070a] px-3 py-2 text-sm font-semibold uppercase text-white placeholder-zinc-600 outline-none focus:border-[#e4002b]"
                    })
                  ]})
                ]}),
                (()=>{
                  const rawT=roomCode.trim();
                  const normT=rawT?_normCode(rawT,themeId):"";
                  const thT=normT?_getRoomTheme(normT):null;
                  const mismatch=Boolean(rawT&&thT&&thT!==themeId);
                  const errTxt=lobbyErr||(mismatch?(thT==="t1"?`Mã phòng ${normT} thuộc T1 Legacy Arena. Vui lòng chuyển sang sảnh T1 Esports để tham gia phòng này.`:`Mã phòng ${normT} thuộc Marvel Cinema. Vui lòng chuyển sang sảnh Marvel để tham gia phòng này.`):"");
                  if(!errTxt)return null;
                  return C.jsxs("div",{
                    role:"alert",
                    style:{border:"1px solid rgba(239,68,68,0.5)",background:"rgba(239,68,68,0.12)"},
                    className:"mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl px-3 py-2 text-[11px] font-semibold text-red-200",
                    children:[
                      C.jsx("span",{children:"⚠️ "+errTxt}),
                      mismatch&&C.jsx("button",{
                        type:"button",onClick:()=>{setThemeId(thT);setLobbyErr("")},
                        style:{background:_WP_THEMES[thT].accent},
                        className:"rounded-lg px-2.5 py-1 text-[10px] font-black text-white hover:opacity-90",
                        children:thT==="t1"?"Sang sảnh T1 Esports →":"Sang sảnh Marvel →"
                      })
                    ]
                  });
                })(),

                // Avatar / Standee Picker
                C.jsxs("div",{className:"mt-3",children:[
                  C.jsx("label",{className:"mb-1.5 block text-[11px] font-bold text-zinc-400",children:themeId==="marvel"?"Biểu tượng trong danh sách khán giả":"Chọn Standee / Avatar gắn lên ghế 3D"}),
                  C.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(8, minmax(0, 1fr))",gap:"5px"},children:(_WP_AVATARS[themeId]||_WP_AVATARS.marvel).map(av=>C.jsx("button",{
                    type:"button",onClick:()=>setAvatar(av),
                    style:{
                      border:avatar===av?"1.5px solid "+th.gold:"1px solid rgba(255,255,255,0.1)",
                      background:avatar===av?"rgba(228,0,43,0.28)":"rgba(255,255,255,0.04)",
                      height:"32px"
                    },
                    className:"flex items-center justify-center rounded-lg text-base transition hover:scale-110",
                    children:av
                  },av))})
                ]}),
                // Curved Screen Arc
                C.jsxs("div",{className:"mt-5 flex flex-col items-center",children:[
                  C.jsx("div",{style:{width:"82%",height:"6px",borderRadius:"9999px",background:`linear-gradient(90deg,transparent,${th.accent},${th.gold},${th.accent},transparent)`,boxShadow:`0 6px 20px ${th.accent}`}}),
                  C.jsx("span",{className:"mt-1.5 text-[10px] font-bold tracking-[0.25em] text-zinc-500",children:"MÀN CHIẾU"})
                ]}),

                // 60-Seat Interactive Map (Rows A-F x 10 cols with center aisle)
                C.jsx("div",{className:"mt-3 space-y-1.5",children:_SEAT_ROWS.map(row=>C.jsxs("div",{
                  className:"flex items-center justify-center gap-1.5",
                  children:[
                    C.jsx("span",{className:"w-4 text-center text-[10px] font-bold text-zinc-500",children:row}),
                    C.jsx("div",{className:"flex gap-1",children:_SEAT_COLS.slice(0,5).map(col=>{
                      const sid=_fmtSeat(row,col),taken=lobbySeatMap.get(sid),sel=selectedSeat===sid;
                      return C.jsx("button",{
                        type:"button",disabled:Boolean(taken),onClick:()=>!taken&&setSelectedSeat(sid),
                        title:taken?`Ghế ${sid} — ${taken.name} đang ngồi`:"Ghế "+sid,
                        style:{
                          width:"26px",height:"22px",borderRadius:"6px 6px 3px 3px",
                          background:taken?"#3f3f46":sel?th.accent:th.seatBase,
                          border:taken?"1px solid rgba(255,255,255,0.2)":sel?"1.5px solid "+th.gold:"1px solid rgba(255,255,255,0.08)",
                          boxShadow:sel?"0 0 12px "+th.accent:"none",
                          opacity:taken?0.65:1,cursor:taken?"not-allowed":"pointer"
                        },
                        className:"text-[9px] font-bold text-white/85 transition hover:scale-110",
                        children:taken?taken.name.slice(0,2).toUpperCase():sel?sid:""
                      },sid);
                    })}),
                    C.jsx("div",{style:{width:"18px"}}),
                    C.jsx("div",{className:"flex gap-1",children:_SEAT_COLS.slice(5,10).map(col=>{
                      const sid=_fmtSeat(row,col),taken=lobbySeatMap.get(sid),sel=selectedSeat===sid;
                      return C.jsx("button",{
                        type:"button",disabled:Boolean(taken),onClick:()=>!taken&&setSelectedSeat(sid),
                        title:taken?`Ghế ${sid} — ${taken.name} đang ngồi`:"Ghế "+sid,
                        style:{
                          width:"26px",height:"22px",borderRadius:"6px 6px 3px 3px",
                          background:taken?"#3f3f46":sel?th.accent:th.seatBase,
                          border:taken?"1px solid rgba(255,255,255,0.2)":sel?"1.5px solid "+th.gold:"1px solid rgba(255,255,255,0.08)",
                          boxShadow:sel?"0 0 12px "+th.accent:"none",
                          opacity:taken?0.65:1,cursor:taken?"not-allowed":"pointer"
                        },
                        className:"text-[9px] font-bold text-white/85 transition hover:scale-110",
                        children:taken?taken.name.slice(0,2).toUpperCase():sel?sid:""
                      },sid);
                    })}),
                    C.jsx("span",{className:"w-4 text-center text-[10px] font-bold text-zinc-500",children:row})
                  ]
                },row))}),

                // Legend
                C.jsxs("div",{className:"mt-3 flex items-center justify-center gap-4 text-[11px] text-zinc-400",children:[
                  C.jsxs("span",{className:"inline-flex items-center gap-1.5",children:[C.jsx("span",{style:{width:"12px",height:"12px",borderRadius:"3px",background:th.seatBase,display:"inline-block"}}),"Trống"]}),
                  C.jsxs("span",{className:"inline-flex items-center gap-1.5",children:[C.jsx("span",{style:{width:"12px",height:"12px",borderRadius:"3px",background:th.accent,boxShadow:"0 0 8px "+th.accent,display:"inline-block"}}),"Ghế bạn chọn: ",C.jsx("strong",{className:"text-white",children:selectedSeat})]})
                ]}),

                // Enter Cinema CTA
                C.jsxs("div",{className:"mt-4 flex gap-2",children:[C.jsx("button",{
                  type:"button",onClick:handleCreateOrJoin,
                  style:{background:`linear-gradient(135deg,${th.accent},${th.accent2})`,boxShadow:`0 8px 24px ${th.accent}55`},
                  className:"flex-1 rounded-xl py-3 text-sm font-black text-white transition hover:opacity-95 active:scale-[0.99]",
                  children:roomCode.trim()?`🍿 Vào xem phòng ${_normCode(roomCode,themeId)} (Khán giả · Ghế ${selectedSeat})`:`🎬 Tạo phòng ${myFixedCode} (Chủ rạp · Ghế ${selectedSeat})`
                }),!isInvite&&!roomCode.trim()&&C.jsx("button",{type:"button",onClick:()=>regenCode(themeId),title:"Tạo mã phòng ngẫu nhiên mới",className:"rounded-xl border border-white/15 bg-white/5 px-3.5 py-3 text-xs font-bold text-zinc-200 transition hover:bg-white/15 active:scale-95",children:"🎲 Mã mới"})]}),
                C.jsx("p",{className:"mt-2 text-center text-[11px] font-medium text-zinc-400",children:(()=>{
                  if(!roomCode.trim())return`● ${lobbyMembers.length} người đang trong rạp (${myFixedCode}) · ${Math.max(0,50-lobbyMembers.length)} / 50 ghế trống`;
                  const nc=_normCode(roomCode,themeId),nt=_getRoomTheme(nc);
                  if(!nt)return`⚠️ Định dạng mã phòng không hợp lệ (cần ${themeId==="t1"?"T1-XXXX":"MCU-XXXX"})`;
                  if(nt!==themeId)return`🚫 Không thể vào phòng ${nc} từ sảnh ${themeId==="t1"?"T1 Esports":"Marvel"} — hãy chuyển sảnh phía trên`;
                  return lobbyMembers.length>0?`✅ Tìm thấy phòng ${nc} · ${lobbyMembers.length} người đang xem · ${Math.max(0,50-lobbyMembers.length)} ghế trống`:`⏳ Phòng ${nc} hiện chưa có ai — kiểm tra lại mã phòng`;
                })()})
              ]
            })
          ]
        })
      : // =================== FULLSCREEN 3D FAN CINEMA ROOM ===================
        C.jsxs("div",{
          className:themeId==="marvel"?"mh-room":"",
          style:{flex:1,minHeight:0,display:"flex",flexDirection:"column"},
          children:[
            // Top Cinema Bar
            viewMode!=="focus"&&C.jsxs("div",{
              style:{flexShrink:0,borderBottom:"1px solid rgba(255,255,255,0.08)",background:"rgba(11,7,10,0.88)"},
              className:"flex flex-wrap items-center justify-between gap-2 px-4 py-2.5",
              children:[
                C.jsxs("div",{className:"flex items-center gap-2.5",children:[
                  C.jsx(_CinemaLogo,{id:th.id,size:"md"}),
                  C.jsxs("div",{children:[
                    C.jsx("h2",{className:"text-sm font-black tracking-wide text-white",children:th.title}),
                    C.jsx("p",{style:{color:th.gold},className:"text-[11px] font-semibold",children:`${rtStatus==="live"?"🟢":rtStatus==="error"?"🔴":"🟡"} ${themeId==="marvel"?"Xem chung":"Phòng "+roomCode} · Ghế ${selectedSeat} · ${members.length||1} khán giả${themeId==="t1"&&oxyCount>0?` · 🫁 ${oxyCount} đang thở oxy!`:""}`})
                  ]})
                ]}),
                C.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[
                  themeId==="t1"&&C.jsx("button",{
                    type:"button",onClick:()=>{navigator.clipboard?.writeText(roomCode).catch(()=>{});setCopiedCode(!0);setTimeout(()=>setCopiedCode(!1),2000)},
                    style:{border:"1px solid "+th.cardBorder,background:copiedCode?"#10b981":"rgba(255,255,255,0.08)"},
                    className:"rounded-xl px-3 py-1.5 text-xs font-black text-white transition active:scale-95",
                    children:copiedCode?"✓ Đã copy mã!":"📋 Mã: "+roomCode
                  }),
                  C.jsx("button",{
                    type:"button",onClick:handleCopyInvite,
                    style:{background:copied?"#10b981":th.accent},
                    className:"rounded-xl px-3.5 py-1.5 text-xs font-bold text-white shadow transition active:scale-95",
                    children:themeId==="marvel"?(copied?"Đã sao chép link":"Mời bạn"):(copied?"✓ Đã copy link mời!":"🔗 Copy link mời bạn bè")
                  }),
                  C.jsx("button",{
                    type:"button",onClick:()=>{if(themeId==="marvel"){leaveMarvelShared(false);return}cleanupRoom();setRoomCode("");setLobbyErr("");setStep("lobby")},
                    className:"rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-zinc-300 hover:text-white",
                    children:themeId==="marvel"?"Về rạp riêng":"Rời phòng / Đổi rạp"
                  }),
                  C.jsx("button",{
                    type:"button","aria-label":themeId==="marvel"?"Thoát rạp":undefined,onClick:()=>{if(themeId==="marvel"){leaveMarvelShared(true);return}cleanupRoom();setRoomCode("");setLobbyErr("");setStep("lobby");cl()},
                    className:"rounded-xl p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white",
                    children:C.jsx(dy,{className:"h-5 w-5"})
                  })
                ]})
              ]
            }),

            // Full-width Marvel auditorium. Only T1 has a sidebar.
            C.jsxs("div",{
              className:themeId==="marvel"?"mh-layout":"",
              style:{flex:1,minHeight:0,display:"flex",flexDirection:"row",flexWrap:"wrap",overflowY:"auto",overflowX:"hidden"},
              children:[
                // LEFT: 3D Cinema Auditorium + Bottom Controls
                C.jsxs("div",{
                  style:{flex:"1 1 640px",minWidth:0,minHeight:0,display:"flex",flexDirection:"column",overflow:"hidden",position:"relative"},
                  className:themeId==="marvel"&&viewMode!=="focus"?"mh-main":"",
                  children:[
                    // 3D AUDITORIUM STAGE
                    themeId==="marvel"?C.jsx(_MarvelHall,{
                      focus:viewMode==="focus",countdown:mvCountdown,
                      playing:Boolean(streaming||remoteLive||ytId||extMedia),
                      onSeat:id=>{if(id)handleChangeSeat(id)},reservedSeat:selectedSeat,
                      canSeat:id=>!membersRef.current.some(m=>m.seat===id&&m.id!==peerIdRef.current),
                      dim:lightsOff ? .5 : (streaming||remoteLive||ytId||extMedia)&&!isPaused ? .74 : 1,
                      children:player
                    }):C.jsxs("div",{
                      className:themeId==="t1"?`t1-auditorium${(streaming||remoteLive||ytId||extMedia)&&!isPaused?" t1-is-playing":""}`:"",
                      style:{
                        position:"relative",flex:1,minHeight:0,overflow:"hidden",
                        "--t1-glow":themeId==="t1"?(_T1_LIGHT_MODES[lightsOff?"focus":t1Light]?.glow||"rgba(228,0,43,0.34)"):undefined,
                        "--t1-spot-color":themeId==="t1"?(_T1_LIGHT_MODES[lightsOff?"focus":t1Light]?.spot||"rgba(228,0,43,0.22)"):undefined,
                        background:themeId==="t1"
                            ? (_T1_LIGHT_MODES[lightsOff?"focus":t1Light]?.bg(ambientDim)||"#080809")
                            : (lightsOff?"#020203":`radial-gradient(ellipse at 50% 28%, ${th.accent}${Math.round(ambientDim*0.48).toString(16).padStart(2,"0")}, #09060a 58%, #040305 100%)`),
                        boxShadow:"inset 0 36px 72px rgba(0,0,0,0.88), inset 0 -46px 84px rgba(0,0,0,0.92)",
                        display:"flex",flexDirection:"column",justifyContent:"space-between",padding:viewMode==="focus"?"0":"0.55rem 1rem 0.45rem"
                      },
                      children:[
                        
                        themeId==="t1"&&t1IntroOpen&&C.jsx(_T1OpeningOverlay,{onDone:()=>setT1IntroOpen(!1)}),
                        themeId==="t1"&&viewMode==="cinema3d"&&C.jsx("div",{className:"t1-carbon-floor"}),
                        themeId==="t1"&&viewMode==="cinema3d"&&!lightsOff&&C.jsx("div",{className:"t1-ceiling-arch"}),
                        themeId==="t1"&&viewMode==="cinema3d"&&!lightsOff&&C.jsx("div",{className:"t1-ceiling-rail-l"}),
                        themeId==="t1"&&viewMode==="cinema3d"&&!lightsOff&&C.jsx("div",{className:"t1-ceiling-rail-r"}),
                        themeId==="t1"&&viewMode==="cinema3d"&&!lightsOff&&[22,50,78].map(pos=>C.jsx("div",{className:"t1-stage-spot",style:{left:`calc(${pos}% - 60px)`}},pos)),
                        themeId==="t1"&&viewMode==="cinema3d"&&!lightsOff&&C.jsx("div",{className:"t1-wall-panel-l"}),
                        themeId==="t1"&&viewMode==="cinema3d"&&!lightsOff&&C.jsx("div",{className:"t1-wall-panel-r"}),
                        themeId==="t1"&&viewMode==="cinema3d"&&!lightsOff&&C.jsx("div",{className:"t1-wall-led-l"}),
                        themeId==="t1"&&viewMode==="cinema3d"&&!lightsOff&&C.jsx("div",{className:"t1-wall-led-r"}),
                        themeId==="t1"&&viewMode==="cinema3d"&&!lightsOff&&C.jsx("div",{className:"t1-floor-reflect"}),
// Marquee Neon Title above screen
                        viewMode==="cinema3d"&&C.jsxs("div",{
                          style:{position:"relative",zIndex:4},
                          className:"mb-1.5 flex items-center justify-center gap-2 text-center",
                          children:[
                                C.jsx("span",{style:{color:"#D4AF37",fontSize:"10px",letterSpacing:"0.28em"},className:"font-black",children:"★ ★ ★ ★ ★ ★"}),
                                C.jsx("span",{style:{color:"#F4F4F5",letterSpacing:"0.26em",fontSize:"13px",textShadow:"0 0 16px rgba(228,0,43,0.65)"},className:"font-black uppercase",children:"T1 LEGACY ARENA"})
                              ]
                        }),

                        // MIDDLE ROW: Left Wall Posters + GIANT SCREEN + Right Wall Posters
                        C.jsxs("div",{
                          style:{display:"flex",alignItems:"center",justifyContent:"center",gap:"1.1rem",flex:viewMode==="focus"?1:"0 0 auto",minHeight:0},
                          children:[
                            // Left side-wall glowing frames (3D perspective)
                            viewMode==="cinema3d"&&C.jsx("div",{
                              style:{width:themeId==="t1"?"144px":"136px",flexShrink:0,display:"flex",flexDirection:"column",gap:"0.55rem",transform:"perspective(760px) rotateY(22deg)",opacity:lightsOff?0.08:0.96,zIndex:3},
                              className:`hidden lg:flex ${themeId==="t1"?"t1-hof-wall-box":""}`,
                              children:[
                                    C.jsx("p",{key:"lbl-l",style:{fontSize:"8px",letterSpacing:"0.18em",color:"#D4AF37",textAlign:"center",fontWeight:900,marginBottom:"1px"},children:"SK TELECOM T1 ERA"}),
                                    ..._T1_WORLDS_HISTORY.slice(0,3).map(w=>C.jsxs("button",{
                                      type:"button",onClick:()=>setT1Showcase({open:!0,tab:"hof",year:w.year}),
                                      title:`${w.title} · ${w.finals} — Bấm xem Hall of Fame`,
                                      style:{aspectRatio:"16/10",width:"100%"},
                                      className:"t1-hof-recess flex items-center justify-center text-center",
                                      children:[
                                        C.jsx("img",{src:w.poster,alt:w.title,loading:"lazy",className:"h-full w-full object-cover"}),
                                        C.jsxs("div",{style:{position:"absolute",bottom:0,left:0,right:0,background:"linear-gradient(transparent,rgba(8,8,9,0.94))",padding:"10px 4px 3px",display:"flex",alignItems:"center",justifyContent:"space-between"},children:[
                                          C.jsx("span",{style:{color:"#D4AF37",fontSize:"9px",lineHeight:1.1,fontWeight:900,letterSpacing:"0.04em"},children:"🏆 "+w.year}),
                                          C.jsx("span",{style:{color:"#F4F4F5",fontSize:"8px",lineHeight:1.1,fontWeight:700,opacity:0.85},children:w.venue.split(",")[0]})
                                        ]})
                                      ]
                                    },w.year))
                                  ]
                            }),

                            // GIANT GLOWING CINEMA SCREEN
                            player,

                            // Right side-wall glowing frames (3D perspective)
                            viewMode==="cinema3d"&&C.jsx("div",{
                              style:{width:themeId==="t1"?"144px":"136px",flexShrink:0,display:"flex",flexDirection:"column",gap:"0.55rem",transform:"perspective(760px) rotateY(-22deg)",opacity:lightsOff?0.08:0.96,zIndex:3},
                              className:`hidden lg:flex ${themeId==="t1"?"t1-hof-wall-box":""}`,
                              children:[
                                    C.jsx("p",{key:"lbl-r",style:{fontSize:"8px",letterSpacing:"0.18em",color:"#D4AF37",textAlign:"center",fontWeight:900,marginBottom:"1px"},children:"T1 DYNASTY · 3-PEAT"}),
                                    ..._T1_WORLDS_HISTORY.slice(3,6).map(w=>C.jsxs("button",{
                                      type:"button",onClick:()=>setT1Showcase({open:!0,tab:"hof",year:w.year}),
                                      title:`${w.title} · ${w.finals} — Bấm xem Hall of Fame`,
                                      style:{aspectRatio:"16/10",width:"100%"},
                                      className:"t1-hof-recess flex items-center justify-center text-center",
                                      children:[
                                        C.jsx("img",{src:w.poster,alt:w.title,loading:"lazy",className:"h-full w-full object-cover"}),
                                        C.jsxs("div",{style:{position:"absolute",bottom:0,left:0,right:0,background:"linear-gradient(transparent,rgba(8,8,9,0.94))",padding:"10px 4px 3px",display:"flex",alignItems:"center",justifyContent:"space-between"},children:[
                                          C.jsx("span",{style:{color:"#D4AF37",fontSize:"9px",lineHeight:1.1,fontWeight:900,letterSpacing:"0.04em"},children:"🏆 "+w.year}),
                                          C.jsx("span",{style:{color:"#F4F4F5",fontSize:"8px",lineHeight:1.1,fontWeight:700,opacity:0.85},children:w.venue.split(",")[0]})
                                        ]})
                                      ]
                                    },w.year))
                                  ]
                            })
                          ]
                        }),
                        viewMode==="cinema3d"&&themeId==="t1"&&C.jsx("div",{className:"t1-stage-deck"}),

                        // GLOWING LED ARENA BANNER RIBBON
                        viewMode==="cinema3d"&&!lightsOff&&th.ribbon&&C.jsx("div",{style:{margin:"0.5rem auto 0.2rem",width:"92%",maxWidth:"840px",borderRadius:"999px",overflow:"hidden",border:"1px solid "+th.cardBorder,background:`linear-gradient(90deg, rgba(12,6,10,0.95), ${th.accent}28, rgba(12,6,10,0.95))`,boxShadow:`0 0 18px ${th.accent}33`,padding:"0.28rem 0"},children:C.jsx("span",{style:{color:th.gold,letterSpacing:"0.14em",textShadow:`0 0 10px ${th.accent}`},className:"led-marquee-track text-[10px] font-black uppercase sm:text-[11px]",children:th.ribbon+"     ·     "+th.ribbon})}),
                        // TIERED 3D CINEMA SEATS (interactive: click any seat to move!)
                        viewMode==="cinema3d"&&themeId==="t1"&&C.jsxs("div",{
                          className:"t1-tiered-wrap",
                          style:{marginTop:"0.2rem",paddingTop:"0.15rem",flexShrink:0},
                          children:[
                            C.jsx("div",{className:"t1-aisle-stairs",style:{opacity:lightsOff?0.35:0.92}}),
                            C.jsx("div",{className:"space-y-1.5",children:_SEAT_ROWS.slice(0,5).map((row,rIdx)=>C.jsxs("div",{
                              style:{transform:`scale(${0.88+rIdx*0.055})`},
                              className:"t1-tier-row mx-auto flex w-fit items-center justify-center gap-1.5",
                              children:[
                                C.jsx("span",{style:{width:"14px",fontSize:"9px",fontWeight:900,color:"#E4002B",textAlign:"right",marginRight:"2px"},children:row}),
                                ...[0,5].map((offset,gIdx)=>C.jsxs(C.Fragment,{children:[
                                  gIdx===1&&C.jsx("div",{style:{width:"34px",display:"flex",alignItems:"center",justifyContent:"center",position:"relative",zIndex:2},children:C.jsx("span",{style:{fontSize:"8px",fontWeight:900,color:"rgba(244,244,245,0.6)",letterSpacing:"0.08em"},children:row})}),
                                  C.jsx("div",{className:"flex gap-1.5",children:_SEAT_COLS.slice(offset,offset+5).map(col=>{
                                    const sid=_fmtSeat(row,col),occ=seatOccupants.get(sid),isMe=selectedSeat===sid,isOxy=Boolean(occ?.oxy||(isMe&&onOxygen)),isThrone=sid==="C05";
                                    const occName=isMe?(nick||"Bạn"):(occ?.name||"");
                                    return C.jsxs("button",{
                                      type:"button",onClick:()=>handleChangeSeat(sid),
                                      disabled:Boolean(occ&&!isMe),
                                      title:occ&&!isMe?`Ghế ${sid} — ${occ.name} đang ngồi (không khả dụng)`:isMe?`Ghế của bạn (${sid})`:`Chọn ghế VIP ${sid}${isThrone?" · Faker Throne":""}`,
                                      className:`t1-vip-seat${isMe?" t1-seat-me":occ?" t1-seat-occ":""}${isOxy?" t1-seat-oxy":""}${isThrone?" t1-throne":""}`,
                                      style:{cursor:occ&&!isMe?"not-allowed":"pointer"},
                                      children:[
                                        seatBubbles[sid]&&C.jsx("div",{key:seatBubbles[sid].id,className:"seat-bubble",style:{background:"rgba(8,8,9,0.95)",border:"1px solid #D4AF37",borderRadius:"8px",padding:"2px 7px",whiteSpace:"nowrap",maxWidth:"145px",overflow:"hidden",textOverflow:"ellipsis",fontSize:"9px",fontWeight:800,color:"#fff"},children:seatBubbles[sid].text}),
                                        C.jsx("span",{className:"t1-seat-head",children:isThrone&&!(isMe||occ)&&C.jsx("span",{style:{fontSize:"7px",lineHeight:"8px",display:"block",textAlign:"center",color:"#D4AF37"},children:"👑"})}),
                                        C.jsx("span",{className:"t1-seat-back",children:!(isMe||occ)&&C.jsx("span",{style:{fontSize:"7px",fontWeight:800,color:"rgba(244,244,245,0.45)",letterSpacing:"0.02em",pointerEvents:"none"},children:sid})}),
                                        C.jsx("span",{className:"t1-seat-cushion"}),
                                        C.jsx("span",{className:"t1-seat-arm-l"}),
                                        C.jsx("span",{className:"t1-seat-arm-r"}),
                                        C.jsx("span",{className:"t1-seat-base"}),
                                        (isMe||occ)&&C.jsx("div",{style:{position:"relative",zIndex:5},children:C.jsx(_ChibiSeatAvatar,{key:"ch",outfitId:isMe?outfitId:(occ?.of||"t1red"),action:seatActions[isMe?peerIdRef.current:occ?.id],oxy:isOxy,lightstick:lightstickOn})}),
                                        (isMe||occ)&&occName&&C.jsx("span",{style:{position:"absolute",bottom:"-9px",left:"50%",transform:"translateX(-50%)",background:"rgba(8,8,9,0.94)",border:"1px solid "+(isMe?"#D4AF37":"rgba(228,0,43,0.65)"),borderRadius:"4px",padding:"0 4px",fontSize:"7px",lineHeight:"11px",fontWeight:900,color:isMe?"#D4AF37":"#F4F4F5",whiteSpace:"nowrap",maxWidth:"54px",overflow:"hidden",textOverflow:"ellipsis",pointerEvents:"none",zIndex:8},children:occName})
                                      ]
                                    },sid);
                                  })})
                                ]},gIdx)),
                                C.jsx("span",{style:{width:"14px",fontSize:"9px",fontWeight:900,color:"#E4002B",textAlign:"left",marginLeft:"2px"},children:row})
                              ]
                            },row))})
                          ]
                        }),
                        // FLOATING VERTICAL ACTION TOOLBAR (T1WIN STYLE)
                        viewMode==="cinema3d"&&C.jsxs("div",{
                          style:{position:"absolute",right:"10px",bottom:"14px",zIndex:28,display:"flex",flexDirection:"column",gap:"6px",background:"rgba(12,8,12,0.82)",border:"1px solid rgba(255,255,255,0.12)",borderRadius:"16px",padding:"6px"},
                          className:"backdrop-blur-md shadow-xl",
                          children:[
                            C.jsx("button",{type:"button",onClick:handleCycleOutfit,title:"Đổi áo đấu Chibi",className:"flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-base transition hover:scale-110 hover:bg-white/15 active:scale-95",children:"👕"}),
                            C.jsx("button",{type:"button",onClick:()=>handleSeatEmote("cheer"),title:"Nhảy cổ vũ trên ghế!",className:"flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-base transition hover:scale-110 hover:bg-white/15 active:scale-95",children:"🙌"}),
                            C.jsx("button",{type:"button",onClick:()=>handleSeatEmote("wave"),title:"Vẫy tay chào rạp",className:"flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-base transition hover:scale-110 hover:bg-white/15 active:scale-95",children:"👋"}),
                            C.jsx("button",{type:"button",onClick:()=>setLightstickOn(v=>!v),title:lightstickOn?"Tắt Lightstick":"Bật Lightstick cổ vũ",style:{background:lightstickOn?"rgba(228,0,43,0.45)":"rgba(255,255,255,0.05)",border:lightstickOn?"1px solid #f5c518":"1px solid transparent"},className:"flex h-9 w-9 items-center justify-center rounded-xl text-base transition hover:scale-110 active:scale-95",children:"🏮"}),
                            C.jsx("button",{type:"button",onClick:()=>setFxModalOpen(!0),title:"Hiệu ứng 3D cổ vũ cả rạp",style:{background:"rgba(228,0,43,0.22)"},className:"flex h-9 w-9 items-center justify-center rounded-xl text-base transition hover:scale-110 hover:bg-[#e4002b] active:scale-95",children:"✨"})
                          ]
                        }),
                        // DEDICATED BOTTOM-LEFT OXYGEN CORNER (OUTSIDE VIDEO SCREEN!)
                        themeId==="t1"&&(oxyCrawlers.length>0||onOxygen)&&C.jsxs("div",{
                          style:{pointerEvents:"none",position:"absolute",inset:0,zIndex:25,overflow:"hidden"},
                          className:onOxygen?"fc-oxy-mask":"",
                          children:[
                            // Compact Oxygen BPM status badge at bottom-left above tank
                            onOxygen&&C.jsxs("div",{
                              style:{position:"absolute",bottom:"102px",left:"14px",background:"rgba(8,24,38,0.88)",border:"1.5px solid #38bdf8",boxShadow:"0 0 18px rgba(56,189,248,0.45)"},
                              className:"flex items-center gap-2 rounded-xl px-3 py-1.5 backdrop-blur-md",
                              children:[
                                C.jsx("span",{className:"fc-oxy-heart text-sm",children:"❤️"}),
                                C.jsxs("div",{children:[
                                  C.jsxs("p",{className:"text-[11px] font-black text-sky-300",children:["🫁 ",bpm," BPM"]}),
                                  C.jsx("p",{className:"text-[9px] font-semibold text-sky-200/80",children:oxyCount>=2?`🚨 ${oxyCount} người đang thở oxy!`:"💨 Hít sâu... Thở đều..."})
                                ]})
                              ]
                            }),
                            // Glowing Blue O2 Tank Station at bottom-left of auditorium
                            C.jsxs("div",{
                              style:{position:"absolute",bottom:"12px",left:"14px",display:"flex",flexDirection:"column",alignItems:"center"},
                              className:"t1-tank-glow",
                              children:[
                                C.jsx("span",{className:"t1-bubble",style:{left:"6px",bottom:"52px",fontSize:"0.9rem",animationDelay:"0s"},children:"🫧"}),
                                C.jsx("span",{className:"t1-bubble",style:{left:"22px",bottom:"58px",fontSize:"0.75rem",animationDelay:"0.6s"},children:"🫧"}),
                                C.jsx("span",{className:"t1-bubble",style:{left:"14px",bottom:"48px",fontSize:"0.85rem",animationDelay:"1.2s"},children:"💨"}),
                                C.jsx("svg",{
                                  viewBox:"0 0 56 76",style:{width:"44px",height:"58px"},
                                  children:[
                                    C.jsx("rect",{key:"v1",x:"22",y:"4",width:"12",height:"6",rx:"2",fill:"#94a3b8"}),
                                    C.jsx("rect",{key:"v2",x:"25",y:"10",width:"6",height:"6",fill:"#cbd5e1"}),
                                    C.jsx("rect",{key:"tk",x:"12",y:"16",width:"32",height:"54",rx:"14",fill:"#0284c7",stroke:"#7dd3fc",strokeWidth:"2.5"}),
                                    C.jsx("rect",{key:"hl",x:"17",y:"22",width:"5",height:"38",rx:"2.5",fill:"rgba(255,255,255,0.28)"}),
                                    C.jsx("text",{key:"o2",x:"28",y:"47",textAnchor:"middle",fill:"#ffffff",style:{fontWeight:900,fontSize:"13px",fontFamily:"sans-serif"},children:"O₂"}),
                                    C.jsx("text",{key:"t1m",x:"28",y:"60",textAnchor:"middle",fill:"#fde047",style:{fontWeight:900,fontSize:"8px",fontFamily:"sans-serif"},children:"T1"})
                                  ]
                                }),
                                C.jsx("span",{style:{background:"rgba(2,132,199,0.9)",border:"1px solid #7dd3fc"},className:"mt-0.5 rounded px-1.5 py-0.5 text-[9px] font-black text-white",children:"TRẠM OXY T1"})
                              ]
                            }),
                            // Crawling Fan Characters along the bottom floor toward the bottom-left O2 tank
                            oxyCrawlers.map((cr,idx)=>C.jsxs("div",{
                              className:"t1-crawler",
                              style:{bottom:(14+idx*16)+"px"},
                              children:[
                                C.jsx("div",{
                                  style:{background:"rgba(10,14,22,0.92)",border:"1px solid #38bdf8",whiteSpace:"nowrap",marginBottom:"3px"},
                                  className:"rounded-full px-2.5 py-0.5 text-[10px] font-black text-sky-200 shadow-lg",
                                  children:cr.phase==="breathe"?`😮‍💨 ${cr.who}: Khò... khò... hít O₂...`: `💦 ${cr.who} (${cr.seat}): Cứu... T1 đau tim quá!!`
                                }),
                                C.jsx("div",{
                                  className:"t1-crawler-body",
                                  children:C.jsx("svg",{
                                    viewBox:"0 0 90 48",style:{width:"72px",height:"38px",filter:"drop-shadow(0 3px 6px rgba(0,0,0,0.85))"},
                                    children:[
                                      C.jsx("circle",{key:"hd",cx:"18",cy:"19",r:"9",fill:"#fde68a",stroke:"#1e293b",strokeWidth:"2"}),
                                      cr.phase==="breathe"&&C.jsx("circle",{key:"mk",cx:"11",cy:"21",r:"5",fill:"#38bdf8",opacity:"0.85"}),
                                      cr.phase==="crawl"&&C.jsx("circle",{key:"sw",cx:"24",cy:"11",r:"2.5",fill:"#38bdf8"}),
                                      C.jsx("rect",{key:"tr",x:"25",y:"17",width:"30",height:"13",rx:"6",fill:"#e4002b",stroke:"#fff",strokeWidth:"1.2"}),
                                      C.jsx("text",{key:"tj",x:"40",y:"26",textAnchor:"middle",fill:"#fff",style:{fontSize:"8px",fontWeight:900,fontFamily:"sans-serif"},children:"T1"}),
                                      C.jsx("path",{key:"a1",d:"M28 28 L16 38 L8 38",stroke:"#fde68a",strokeWidth:"4",strokeLinecap:"round",strokeLinejoin:"round",fill:"none"}),
                                      C.jsx("path",{key:"l1",d:"M53 26 L68 34 L82 32",stroke:"#1e293b",strokeWidth:"4.5",strokeLinecap:"round",strokeLinejoin:"round",fill:"none"}),
                                      C.jsx("path",{key:"l2",d:"M52 29 L62 40 L76 41",stroke:"#0f172a",strokeWidth:"4.5",strokeLinecap:"round",strokeLinejoin:"round",fill:"none"})
                                    ]
                                  })
                                })
                              ]
                            },cr.id))
                          ]
                        })
                      ]
                    }),

                    // BOTTOM CINEMA CONTROLS BAR
                    viewMode!=="focus"&&themeId==="marvel"&&C.jsxs("div",{
                      className:"mh-panel px-3.5 py-2",
                      children:[
                        // Marvel playback and audience controls
                        C.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[
                          C.jsxs("div",{className:"flex flex-wrap items-center gap-1",children:[
                            [
                              {id:"playback",label:"PHÁT PHIM"},
                              {id:"audience",label:"KHÁN GIẢ"},
                              {id:"effects",label:"CỔ VŨ"}
                            ].map(t=>C.jsx("button",{
                              type:"button",
                              onClick:()=>{setMvTab(t.id);setMvPanelOpen(!0)},
                              className:`mh-tab ${mvPanelOpen&&mvTab===t.id?"active":""}`,
                              children:t.label
                            },t.id))
                          ]}),
                          C.jsxs("div",{className:"flex items-center gap-2",children:[
                            C.jsxs("span",{className:"hidden text-[10px] font-bold text-sky-300/80 sm:inline",children:[
                              isPaused?"● TẠM DỪNG":mediaErr?"● LỖI TẢI VIDEO":streaming?"● ĐANG LIVE MÀN HÌNH":remoteLive?"● ĐANG XEM LIVE":ytId?"● ĐANG PHÁT YOUTUBE":extMedia?("● "+extMedia.label.toUpperCase()):"● SẴN SÀNG"
                            ]}),
                            C.jsx("button",{
                              type:"button",
                              onClick:toggleTrueFullscreen,
                              style:{border:"1px solid rgba(56,189,248,0.35)",background:"rgba(56,189,248,0.12)"},
                              className:"rounded-md px-2.5 py-0.5 text-[10px] font-bold text-sky-200 hover:bg-sky-500/25 hover:text-white",
                              title:"Phóng to toàn màn chiếu (Phím tắt: F)",
                              children:viewMode==="cinema3d"?"⛶ Phóng to":"🎭 Rạp 3D"
                            }),
                            C.jsx("button",{
                              type:"button",
                              onClick:()=>setMvPanelOpen(v=>!v),
                              style:{border:"1px solid rgba(56,189,248,0.28)",background:"rgba(56,189,248,0.08)"},
                              className:"rounded-md px-2 py-0.5 text-[10px] font-bold text-sky-300 hover:bg-sky-500/20",
                              children:mvPanelOpen?"Thu gọn ▾":"Mở bảng ▴"
                            })
                          ]})
                        ]}),

                        // Panel Body
                        mvPanelOpen&&C.jsx("div",{className:"mh-controls mt-2 pt-2 border-t border-white/10",children:
                          mvTab==="effects"
                            ? C.jsxs("div",{className:"space-y-2",children:[
                                C.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[
                                  th.effects.map(fx=>C.jsxs("button",{
                                    type:"button",
                                    onClick:()=>handleTriggerFx(fx),
                                    style:{border:"1px solid "+fx.color+"66",background:activeFx?.fx?.id===fx.id?fx.color+"38":"rgba(255,255,255,0.04)"},
                                    className:"inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-bold text-white transition hover:scale-[1.02]",
                                    title:fx.desc,
                                    children:[C.jsx("span",{style:{color:fx.color,fontWeight:900},children:fx.icon}),C.jsx("span",{children:fx.name})]
                                  },fx.id)),
                                  activeFx&&C.jsx("button",{type:"button",onClick:()=>setActiveFx(null),className:"rounded-lg border border-red-500/40 bg-red-500/15 px-2.5 py-1 text-[11px] font-bold text-red-300 hover:bg-red-500 hover:text-white",children:"✕ Tắt hiệu ứng"})
                                ]}),
                                C.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[
                                  C.jsx("span",{className:"text-[10px] font-bold uppercase tracking-wider text-zinc-400 mr-1",children:"Đá Vô Cực:"}),
                                  _MV_STONES.map(st=>C.jsxs("button",{
                                    type:"button",
                                    onClick:()=>handleMvStoneReact(st),
                                    style:{border:"1px solid "+st.color+"77",background:st.color+"22"},
                                    className:"inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold text-white transition hover:scale-105",
                                    children:[C.jsx("span",{style:{width:"7px",height:"7px",borderRadius:"999px",background:st.color,boxShadow:"0 0 8px "+st.color}}),C.jsx("span",{children:st.vi})]
                                  },st.id))
                                ]})
                              ]})
                          : mvTab==="audience"
                            ? C.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[
                                C.jsx("div",{className:"mh-guests","aria-label":"Danh sách khán giả",children:members.map(mb=>C.jsxs("div",{children:[
                                  C.jsxs("span",{children:[mb.seat," · ",mb.name,mb.host?" 👑":""]}),
                                  isHost&&mb.id!==peerIdRef.current&&C.jsx("button",{type:"button",onClick:()=>handleTransferHost(mb),title:"Nhường quyền Chủ rạp cho "+mb.name,children:"Nhường quyền"})
                                ]},mb.id))}),
                                C.jsx("button",{type:"button",onClick:()=>handleSeatEmote("cheer"),className:"rounded-lg border border-amber-400/35 bg-amber-500/15 px-2.5 py-1 text-[11px] font-bold text-amber-200 hover:bg-amber-500/25",children:"🙌 Cổ vũ Avengers"}),
                                C.jsx("button",{type:"button",onClick:()=>handleSeatEmote("wave"),className:"rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-bold text-zinc-200 hover:bg-white/15",children:"👋 Chào cả rạp"}),
                                C.jsxs("label",{className:"text-xs text-zinc-300",children:["Ghế của bạn ",C.jsx("select",{value:selectedSeat,"aria-label":"Đổi ghế",className:"rounded bg-zinc-900 p-1",onChange:e=>handleChangeSeat(e.target.value),children:_SEAT_ROWS.flatMap(r=>_SEAT_COLS.map(c=>{
                                  const id=_fmtSeat(r,c),occ=seatOccupants.get(id);
                                  return C.jsx("option",{value:id,disabled:!!occ&&id!==selectedSeat,children:id+(occ?" · "+occ.name:"")},id)
                                }))})]})
                              ]})
                            : C.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[
                                C.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[
                                  isHost
                                    ? (!streaming
                                        ? C.jsx("button",{type:"button",onClick:handleStartScreenShare,style:{background:"#e62429"},className:"rounded-lg px-3 py-1.5 text-[11px] font-bold text-white shadow hover:opacity-90",children:"📺 Live Tab / Màn hình"})
                                        : C.jsx("button",{type:"button",onClick:stopScreenShare,className:"rounded-lg border border-red-500/40 bg-red-500/20 px-3 py-1.5 text-[11px] font-bold text-red-300 hover:bg-red-500 hover:text-white",children:"⏹ Dừng chiếu"}))
                                    : C.jsx("button",{type:"button",onClick:handleViewerReconnect,className:"rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-bold text-zinc-100 hover:bg-white/15",children:"🔄 Kết nối lại"}),
                                  !isHost&&(remoteLive||extMedia?.kind==="video"||extMedia?.kind==="hls")&&C.jsxs("div",{className:"inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2 py-1",children:[
                                    C.jsx("button",{type:"button",onClick:()=>{const vid=remoteVideoRef.current||extVideoRef.current;if(vid){const nm=!vid.muted;vid.muted=nm;setRemoteMuted(nm);if(!nm)vid.play().catch(()=>{})}},className:"text-xs",children:remoteMuted||viewerVol===0?"🔇":"🔊"}),
                                    C.jsx("input",{type:"range",min:0,max:100,value:remoteMuted?0:viewerVol,onChange:e=>{const v=Number(e.target.value);setViewerVol(v);const vid=remoteVideoRef.current||extVideoRef.current;if(vid){vid.volume=v/100;vid.muted=v===0;setRemoteMuted(v===0);if(v>0)vid.play().catch(()=>{})}},style:{width:"66px",accentColor:"#e62429"}})
                                  ]}),
                                  isHost&&(streaming||ytId||extMedia?.kind==="video"||extMedia?.kind==="hls")&&C.jsx("button",{type:"button",onClick:handleHostTogglePause,style:{background:isPaused?"#10b981":"rgba(255,255,255,0.12)",border:"1px solid rgba(255,255,255,0.22)"},className:"rounded-lg px-3 py-1.5 text-[11px] font-bold text-white",children:isPaused?"▶ Phát tiếp":"⏸ Tạm dừng"}),
                                  isHost&&(ytId||extMedia?.kind==="video"||extMedia?.kind==="hls")&&C.jsxs("div",{className:"flex items-center gap-1",children:[
                                    C.jsx("button",{type:"button",onClick:()=>handleHostSeek(0,!0),className:"rounded-lg border border-white/15 bg-white/5 px-2 py-1 text-[11px] font-bold text-zinc-200 hover:bg-white/15",children:"⏮"}),
                                    C.jsx("button",{type:"button",onClick:()=>handleHostSeek(-10,!1),className:"rounded-lg border border-white/15 bg-white/5 px-2 py-1 text-[11px] font-bold text-zinc-200 hover:bg-white/15",children:"-10s"}),
                                    C.jsx("button",{type:"button",onClick:()=>handleHostSeek(10,!1),className:"rounded-lg border border-white/15 bg-white/5 px-2 py-1 text-[11px] font-bold text-zinc-200 hover:bg-white/15",children:"+10s"})
                                  ]}),
                                  isHost&&(ytId||extMedia)&&C.jsx("button",{type:"button",onClick:handleStopMedia,className:"rounded-lg border border-red-500/45 bg-red-500/15 px-2.5 py-1.5 text-[11px] font-bold text-red-300 hover:bg-[#E4002B] hover:text-white",children:"⏹ Dừng phát"}),
                                  isHost&&C.jsx("button",{type:"button",onClick:handleTriggerCountdown,style:{border:"1px solid rgba(245,197,24,0.4)",background:"rgba(245,197,24,0.12)"},className:"rounded-lg px-2.5 py-1.5 text-[11px] font-bold text-amber-300 hover:bg-amber-500/25",children:"⏱ Đếm ngược"})
                                ]}),
                                isHost&&C.jsxs("form",{onSubmit:handlePlayYt,className:"flex flex-1 items-center gap-1.5",style:{minWidth:"210px",maxWidth:"340px"},children:[
                                  C.jsx("input",{type:"text",value:ytInput,onChange:e=>setYtInput(e.target.value),placeholder:"Dán link YouTube, .mp4, .m3u8, Drive, Twitch, web...",className:"flex-1 rounded-lg border border-white/15 bg-[#070a12] px-2.5 py-1.5 text-[11px] text-white placeholder-zinc-500 outline-none focus:border-sky-400"}),
                                  C.jsx("button",{type:"submit",disabled:!ytInput.trim(),className:"rounded-lg border border-sky-400/35 bg-sky-500/20 px-2.5 py-1.5 text-[11px] font-bold text-sky-200 hover:bg-sky-500 hover:text-white disabled:opacity-40",children:"Phát"})
                                ]}),
                                C.jsx("p",{role:"status",className:"text-[11px] text-zinc-300",children:rtStatus==="error"?"Mất kết nối phòng · "+(streaming||remoteLive||ytId||extMedia?"Chưa thể đồng bộ": "Hãy kiểm tra mạng"):statusTxt}),
                                C.jsx("div",{className:"w-full",children:renderPlaybackMeta()})
                              ]})
                        }),
                        _kbToast&&C.jsx("div",{style:{position:"fixed",top:"4.5rem",left:"50%",transform:"translateX(-50%)",zIndex:120,background:"rgba(15,18,26,0.92)",border:"1px solid rgba(56,189,248,0.4)",pointerEvents:"none"},className:"rounded-full px-4 py-1.5 text-xs font-black text-white shadow-2xl",children:_kbToast})
                      ]
                    }),
                    viewMode!=="focus"&&themeId==="t1"&&C.jsxs("div",{
                      className:"t1-cmd-panel px-3.5 py-2",
                      children:[
                        // T1 Command Center Header Bar (Vietnamese + Direct Link/Tab Shortcuts)
                        C.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[
                          C.jsxs("div",{className:"flex flex-wrap items-center gap-1",children:[
                            [
                              {id:"playback",label:"PHÁT PHIM"},
                              {id:"audience",label:"KHÁN GIẢ"},
                              {id:"effects",label:"HIỆU ỨNG T1"}
                            ].map(t=>C.jsx("button",{
                              type:"button",
                              onClick:()=>{setT1Tab(t.id);setT1PanelOpen(!0)},
                              className:`t1-cmd-tab ${t1PanelOpen&&t1Tab===t.id?"active":""}`,
                              children:t.label
                            },t.id))
                          ]}),
                          C.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[
                            isHost&&C.jsx("button",{type:"button",onClick:focusT1LinkInput,style:{border:"1px solid rgba(212,175,55,0.45)",background:"rgba(34,35,40,0.85)",color:"#F4F4F5"},className:"rounded-md px-2 py-1 text-[10px] font-black transition hover:border-[#D4AF37]",children:"🔗 Dán link"}),
                            isHost&&(!streaming
                              ? C.jsx("button",{type:"button",onClick:handleStartScreenShare,style:{background:"#E4002B"},className:"rounded-md px-2 py-1 text-[10px] font-black text-white transition hover:bg-[#ff1744]",children:"📺 Chiếu từ tab"})
                              : C.jsx("button",{type:"button",onClick:stopScreenShare,className:"rounded-md border border-red-500/50 bg-red-500/20 px-2 py-1 text-[10px] font-black text-red-200 hover:bg-[#E4002B] hover:text-white",children:"⏹ Dừng chiếu"})),
                            C.jsx("button",{
                              type:"button",
                              onClick:()=>setT1Showcase({open:!0,tab:"hof",year:2025}),
                              style:{border:"1px solid rgba(212,175,55,0.4)",background:"rgba(212,175,55,0.1)",color:"#D4AF37"},
                              className:"rounded-md px-2 py-1 text-[10px] font-black transition hover:bg-[#D4AF37] hover:text-black",
                              children:"🏆 Hall of Fame 6★"
                            }),
                            C.jsx("button",{
                              type:"button",
                              onClick:()=>setT1SidebarOpen(v=>!v),
                              style:{border:"1px solid rgba(255,255,255,0.15)",background:"rgba(255,255,255,0.05)"},
                              className:"rounded-md px-2 py-1 text-[10px] font-bold text-zinc-300 hover:bg-white/15 hover:text-white",
                              children:t1SidebarOpen?"💬 Ẩn chat":"💬 Hiện chat"
                            }),
                            C.jsx("button",{
                              type:"button",
                              onClick:toggleTrueFullscreen,
                              style:{border:"1px solid rgba(255,255,255,0.2)",background:"rgba(255,255,255,0.08)"},
                              className:"rounded-md px-2 py-1 text-[10px] font-bold text-white hover:bg-white/20",
                              title:"Phóng to toàn màn chiếu (Phím tắt: F)",
                              children:viewMode==="cinema3d"?"⛶ Phóng to":"🏟️ Rạp 3D"
                            }),
                            C.jsx("button",{
                              type:"button",
                              onClick:()=>setT1PanelOpen(v=>!v),
                              style:{border:"1px solid rgba(255,255,255,0.15)",background:"rgba(255,255,255,0.05)"},
                              className:"rounded-md px-2 py-1 text-[10px] font-bold text-zinc-300 hover:bg-white/15 hover:text-white",
                              children:t1PanelOpen?"Thu gọn ▾":"Mở bảng ▴"
                            })
                          ]})
                        ]}),

                        // Command Center Body
                        t1PanelOpen&&C.jsx("div",{className:"mt-2 border-t border-white/10 pt-2",children:
                          t1Tab==="effects"
                            ? C.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[
                                th.effects.slice(0,6).map(fx=>C.jsxs("button",{
                                  type:"button",
                                  onClick:()=>handleTriggerFx(fx),
                                  style:{border:"1px solid "+fx.color+"66",background:activeFx?.fx?.id===fx.id?fx.color+"38":"rgba(255,255,255,0.04)"},
                                  className:"inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-bold text-white transition hover:scale-[1.02]",
                                  title:fx.desc,
                                  children:[C.jsx("span",{style:{color:fx.color},children:fx.icon}),C.jsx("span",{children:fx.name})]
                                },fx.id)),
                                C.jsx("button",{
                                  type:"button",onClick:handleToggleOxygen,
                                  style:{background:onOxygen?"linear-gradient(135deg,#0284c7,#38bdf8)":"rgba(56,189,248,0.12)",border:"1px solid rgba(56,189,248,0.45)"},
                                  className:"rounded-lg px-2.5 py-1 text-[11px] font-black text-sky-100 hover:bg-sky-500 hover:text-white",
                                  children:onOxygen?`🫁 Oxy (${bpm} BPM)`:"🫁 Trạm Oxy T1"
                                }),
                                C.jsx("button",{type:"button",onClick:()=>setT1Showcase({open:!0,tab:"legends",year:2025}),style:{border:"1px solid rgba(212,175,55,0.4)",background:"rgba(212,175,55,0.1)",color:"#D4AF37"},className:"rounded-lg px-2.5 py-1 text-[11px] font-bold hover:bg-[#D4AF37] hover:text-black",children:"⭐ Vinh danh Tuyển thủ"}),
                                activeFx&&C.jsx("button",{type:"button",onClick:()=>setActiveFx(null),className:"rounded-lg border border-red-500/45 bg-red-500/15 px-2.5 py-1 text-[11px] font-bold text-red-300 hover:bg-[#E4002B] hover:text-white",children:"✕ Tắt hiệu ứng"})
                              ]})
                          : t1Tab==="audience"
                            ? C.jsxs("div",{className:"space-y-2",children:[
                                C.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[
                                  C.jsx("button",{type:"button",onClick:()=>{setSideTab("chat");setT1SidebarOpen(!0)},className:`rounded-lg border px-2.5 py-1 text-[11px] font-bold ${sideTab==="chat"?"border-[#E4002B] bg-[#E4002B]/20 text-white":"border-white/10 bg-white/5 text-zinc-300"}`,children:"💬 Trò chuyện"}),
                                  C.jsxs("button",{type:"button",onClick:()=>{setSideTab("audience");setT1SidebarOpen(!0)},className:`rounded-lg border px-2.5 py-1 text-[11px] font-bold ${sideTab==="audience"?"border-[#E4002B] bg-[#E4002B]/20 text-white":"border-white/10 bg-white/5 text-zinc-300"}`,children:["👥 Danh sách khán giả (",members.length||1,")"]}),
                                  C.jsx("button",{type:"button",onClick:()=>handleSeatEmote("cheer"),className:"rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-2.5 py-1 text-[11px] font-bold text-[#f5df8e] hover:bg-[#D4AF37]/25",children:"🙌 Cổ vũ T1"}),
                                  C.jsx("button",{type:"button",onClick:handleCycleOutfit,className:"rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-bold text-zinc-200 hover:bg-white/15",children:"👕 Đổi áo đấu"}),
                                  C.jsx("button",{type:"button",onClick:()=>setLightstickOn(v=>!v),style:{border:"1px solid "+(lightstickOn?"#E4002B":"rgba(255,255,255,0.15)"),background:lightstickOn?"rgba(228,0,43,0.28)":"rgba(255,255,255,0.05)"},className:"rounded-lg px-2.5 py-1 text-[11px] font-bold text-white",children:lightstickOn?"🏮 Lightstick Bật":"🏮 Lightstick"}),
                                  C.jsxs("span",{className:"ml-auto text-[11px] font-bold text-zinc-400",children:["Ghế của bạn: ",C.jsx("span",{style:{color:"#D4AF37"},children:selectedSeat})," (bấm ghế VIP để đổi)"]})
                                ]}),
                                C.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[
                                  C.jsx("span",{className:"text-[10px] font-black uppercase tracking-wider text-zinc-400 mr-1",children:"Reaction:"}),
                                  _T1_REACTIONS.map(rc=>C.jsx("button",{
                                    type:"button",onClick:()=>handleReact(rc),
                                    style:{border:"1px solid rgba(228,0,43,0.45)",background:"rgba(228,0,43,0.14)"},
                                    className:"rounded-full px-2.5 py-0.5 text-[10px] font-black text-white transition hover:bg-[#E4002B] active:scale-95",
                                    children:rc
                                  },rc))
                                ]})
                              ]})
                            : C.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[
                                C.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[
                                  isHost
                                    ? (!streaming
                                        ? C.jsx("button",{type:"button",onClick:handleStartScreenShare,style:{background:"#E4002B"},className:"rounded-lg px-3 py-1.5 text-[11px] font-bold text-white shadow hover:bg-[#FF1744]",children:"📺 Chiếu từ tab"})
                                        : C.jsx("button",{type:"button",onClick:stopScreenShare,className:"rounded-lg border border-red-500/45 bg-red-500/20 px-3 py-1.5 text-[11px] font-bold text-red-300 hover:bg-[#E4002B] hover:text-white",children:"⏹ Dừng chiếu"}))
                                    : C.jsx("button",{type:"button",onClick:handleViewerReconnect,className:"rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-bold text-zinc-100 hover:bg-white/15",children:"🔄 Kết nối lại"}),
                                  !isHost&&(remoteLive||extMedia?.kind==="video"||extMedia?.kind==="hls")&&C.jsxs("div",{className:"inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2 py-1",children:[
                                    C.jsx("button",{type:"button",onClick:()=>{const vid=remoteVideoRef.current||extVideoRef.current;if(vid){const nm=!vid.muted;vid.muted=nm;setRemoteMuted(nm);if(!nm)vid.play().catch(()=>{})}},className:"text-xs",children:remoteMuted||viewerVol===0?"🔇":"🔊"}),
                                    C.jsx("input",{type:"range",min:0,max:100,value:remoteMuted?0:viewerVol,onChange:e=>{const v=Number(e.target.value);setViewerVol(v);const vid=remoteVideoRef.current||extVideoRef.current;if(vid){vid.volume=v/100;vid.muted=v===0;setRemoteMuted(v===0);if(v>0)vid.play().catch(()=>{})}},style:{width:"66px",accentColor:"#E4002B"}})
                                  ]}),
                                  isHost&&(ytId||extMedia?.kind==="video"||extMedia?.kind==="hls")&&C.jsx("button",{type:"button",onClick:handleHostTogglePause,style:{background:isPaused?"#10b981":"rgba(255,255,255,0.12)",border:"1px solid rgba(255,255,255,0.22)"},className:"rounded-lg px-3 py-1.5 text-[11px] font-bold text-white",children:isPaused?"▶ Phát tiếp":"⏸ Tạm dừng"}),
                                  isHost&&(ytId||extMedia?.kind==="video"||extMedia?.kind==="hls")&&C.jsxs("div",{className:"flex items-center gap-1",children:[
                                    C.jsx("button",{type:"button",onClick:()=>handleHostSeek(0,!0),className:"rounded-lg border border-white/15 bg-white/5 px-2 py-1 text-[11px] font-bold text-zinc-200 hover:bg-white/15",children:"⏮"}),
                                    C.jsx("button",{type:"button",onClick:()=>handleHostSeek(-10,!1),className:"rounded-lg border border-white/15 bg-white/5 px-2 py-1 text-[11px] font-bold text-zinc-200 hover:bg-white/15",children:"-10s"}),
                                    C.jsx("button",{type:"button",onClick:()=>handleHostSeek(10,!1),className:"rounded-lg border border-white/15 bg-white/5 px-2 py-1 text-[11px] font-bold text-zinc-200 hover:bg-white/15",children:"+10s"})
                                  ]}),
                                  isHost&&(ytId||extMedia)&&C.jsx("button",{type:"button",onClick:handleStopMedia,className:"rounded-lg border border-red-500/45 bg-red-500/15 px-2.5 py-1.5 text-[11px] font-bold text-red-300 hover:bg-[#E4002B] hover:text-white",children:"⏹ Dừng phát"})
                                ]}),
                                isHost&&C.jsxs("form",{onSubmit:handlePlayYt,className:"flex flex-1 items-center gap-1.5",style:{minWidth:"210px",maxWidth:"340px"},children:[
                                  C.jsx("input",{type:"text",value:ytInput,onChange:e=>setYtInput(e.target.value),placeholder:"Dán link YouTube, .mp4, .m3u8, Drive, Twitch, web...",className:"flex-1 rounded-lg border border-white/15 bg-[#08080a] px-2.5 py-1.5 text-[11px] text-white placeholder-zinc-500 outline-none focus:border-[#E4002B]"}),
                                  C.jsx("button",{type:"submit",disabled:!ytInput.trim(),className:"rounded-lg border border-[#E4002B]/55 bg-[#E4002B]/25 px-2.5 py-1.5 text-[11px] font-bold text-white hover:bg-[#E4002B] disabled:opacity-40",children:"Phát"})
                                ]}),
                                C.jsx("div",{className:"w-full",children:renderPlaybackMeta()})
                              ]})
                        }),
                        _kbToast&&C.jsx("div",{style:{position:"fixed",top:"4.5rem",left:"50%",transform:"translateX(-50%)",zIndex:120,background:"rgba(12,10,12,0.94)",border:"1px solid rgba(228,0,43,0.55)",pointerEvents:"none"},className:"rounded-full px-4 py-1.5 text-xs font-black text-white shadow-2xl",children:_kbToast})
                      ]
                    }),
                    viewMode!=="focus"&&themeId!=="marvel"&&themeId!=="t1"&&C.jsxs("div",{style:{flexShrink:0,borderTop:"1px solid rgba(255,255,255,0.08)",background:"rgba(10,6,9,0.94)"},className:"flex flex-wrap items-center justify-between gap-2 px-4 py-2.5",children:[
                      C.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[
                        isHost
                          ?(!streaming
                              ?C.jsx("button",{
                                  type:"button",onClick:handleStartScreenShare,
                                  style:{background:th.accent},
                                  className:"rounded-xl px-3.5 py-2 text-xs font-bold text-white shadow transition hover:opacity-90 active:scale-95",
                                  children:"📺 Live Tab / Màn hình"
                                })
                              :C.jsx("button",{
                                  type:"button",onClick:stopScreenShare,
                                  className:"rounded-xl border border-red-500/40 bg-red-500/20 px-3.5 py-2 text-xs font-bold text-red-300 hover:bg-red-500 hover:text-white",
                                  children:"⏹ Dừng chiếu"
                                }))
                          :C.jsx("button",{
                              type:"button",
                              onClick:()=>{if(chRef.current){setStatusTxt("Đang kết nối lại màn chiếu từ chủ rạp...");chRef.current.send({type:"broadcast",event:"wp-req",payload:{from:peerIdRef.current}})}},
                              style:{border:"1px solid rgba(255,255,255,0.18)",background:"rgba(255,255,255,0.07)"},
                              className:"rounded-xl px-3.5 py-2 text-xs font-bold text-zinc-100 transition hover:bg-white/15 active:scale-95",
                              children:"🔄 Kết nối lại màn chiếu"
                            }),!isHost&&(remoteLive||extMedia?.kind==="video"||extMedia?.kind==="hls")&&C.jsxs("div",{className:"inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-2.5 py-1.5",children:[C.jsx("button",{type:"button",onClick:()=>{const vid=remoteVideoRef.current||extVideoRef.current;if(vid){const nm=!vid.muted;vid.muted=nm;setRemoteMuted(nm);if(!nm)vid.play().catch(()=>{})}},className:"text-xs font-bold text-white",title:remoteMuted?"Bật âm thanh":"Tắt âm thanh",children:remoteMuted||viewerVol===0?"🔇":"🔊"}),C.jsx("input",{type:"range",min:0,max:100,value:remoteMuted?0:viewerVol,onChange:e=>{const v=Number(e.target.value);setViewerVol(v);const vid=remoteVideoRef.current||extVideoRef.current;if(vid){vid.volume=v/100;vid.muted=v===0;setRemoteMuted(v===0);if(v>0)vid.play().catch(()=>{})}},style:{width:"74px",accentColor:th.accent},title:"Âm lượng rạp"}),C.jsxs("span",{className:"w-7 text-right text-[10px] font-bold text-zinc-300",children:[remoteMuted?0:viewerVol,"%"]})]}),isHost&&(ytId||extMedia?.kind==="video"||extMedia?.kind==="hls")&&C.jsx("button",{type:"button",onClick:handleHostTogglePause,style:{background:isPaused?"#10b981":"rgba(255,255,255,0.12)",border:"1px solid rgba(255,255,255,0.22)"},className:"rounded-xl px-3.5 py-2 text-xs font-bold text-white transition active:scale-95",children:isPaused?"▶ Phát tiếp cả rạp":"⏸ Tạm dừng cả rạp"}),isHost&&(ytId||extMedia?.kind==="video"||extMedia?.kind==="hls")&&C.jsxs("div",{className:"flex items-center gap-1",children:[C.jsx("button",{type:"button",onClick:()=>handleHostSeek(0,!0),title:"Về đầu video cho cả rạp",className:"rounded-lg border border-white/15 bg-white/5 px-2.5 py-2 text-xs font-bold text-zinc-200 hover:bg-white/15",children:"⏮"}),C.jsx("button",{type:"button",onClick:()=>handleHostSeek(-10,!1),title:"Lùi 10 giây cho cả rạp",className:"rounded-lg border border-white/15 bg-white/5 px-2.5 py-2 text-xs font-bold text-zinc-200 hover:bg-white/15",children:"⏪ 10s"}),C.jsx("button",{type:"button",onClick:()=>handleHostSeek(10,!1),title:"Tua nhanh 10 giây cho cả rạp",className:"rounded-lg border border-white/15 bg-white/5 px-2.5 py-2 text-xs font-bold text-zinc-200 hover:bg-white/15",children:"10s ⏩"})]}),
                        C.jsx("button",{
                          type:"button",onClick:toggleTrueFullscreen,
                          className:"rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-zinc-200 hover:bg-white/15",
                          children:viewMode==="cinema3d"?"🔍 Phóng to màn chiếu":"🎭 Góc nhìn rạp 3D"
                        }),
                        themeId==="t1"&&C.jsx("button",{type:"button",onClick:handleToggleOxygen,style:{background:onOxygen?"linear-gradient(135deg,#0284c7,#38bdf8)":"rgba(56,189,248,0.14)",border:"1px solid rgba(56,189,248,0.5)",boxShadow:onOxygen?"0 0 18px rgba(56,189,248,0.55)":"none"},className:"rounded-xl px-3.5 py-2 text-xs font-black text-sky-100 transition hover:bg-sky-500 hover:text-white active:scale-95",children:onOxygen?`🫁 Đang thở oxy (${bpm} BPM)`:"🫁 Ra thở oxy!"}),_kbToast&&C.jsx("div",{style:{position:"fixed",top:"4.5rem",left:"50%",transform:"translateX(-50%)",zIndex:120,background:"rgba(15,18,26,0.92)",border:"1px solid rgba(255,255,255,0.22)",pointerEvents:"none"},className:"rounded-full px-4 py-1.5 text-xs font-black text-white shadow-2xl",children:_kbToast}),
                        C.jsx("button",{type:"button",onClick:()=>setLightsOff(v=>!v),style:{border:"1px solid rgba(255,255,255,0.16)",background:lightsOff?"#f5c518":"rgba(255,255,255,0.06)",color:lightsOff?"#000":"#e4e4e7"},className:"rounded-xl px-3 py-2 text-xs font-bold transition active:scale-95",children:lightsOff?"💡 Bật đèn rạp":"🌑 Tắt đèn rạp"}),C.jsxs("label",{className:"hidden items-center gap-1.5 text-[11px] text-zinc-400 md:inline-flex",children:[
                          "💡 Đèn rạp",
                          C.jsx("input",{type:"range",min:10,max:100,value:ambientDim,onChange:e=>setAmbientDim(Number(e.target.value)),style:{width:"64px",accentColor:th.accent}})
                        ]})
                      ]}),
                      isHost&&C.jsxs("form",{onSubmit:handlePlayYt,className:"flex flex-1 items-center gap-1.5",style:{minWidth:"190px",maxWidth:"340px"},children:[
                        C.jsx("input",{
                          type:"text",value:ytInput,onChange:e=>setYtInput(e.target.value),
                          placeholder:"Dán link YouTube, .mp4, .m3u8, Drive, Twitch, Vimeo, web...",
                          className:"flex-1 rounded-xl border border-white/10 bg-[#0b070a] px-3 py-1.5 text-xs text-white placeholder-zinc-500 outline-none focus:border-[#e4002b]"
                        }),
                        C.jsx("button",{type:"submit",disabled:!ytInput.trim(),className:"rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/20 disabled:opacity-40",children:"Phát"})
                      ]})
                    ]})
                  ]
                }),

                // RIGHT SIDEBAR: Live Chat + Audience + Cheering Effects Store CTA
                viewMode!=="focus"&&themeId==="t1"&&t1SidebarOpen&&C.jsxs("div",{
                  className:"",
                  style:{width:"300px",flex:"0 0 300px",maxWidth:"100%",borderLeft:"1px solid rgba(255,255,255,0.08)",background:"rgba(14,9,13,0.92)",display:"flex",flexDirection:"column",minHeight:"320px",maxHeight:"100%"},
                  children:[
                    // Tabs: Trò chuyện | Khán giả
                    C.jsxs("div",{style:{borderBottom:"1px solid rgba(255,255,255,0.08)"},className:"grid grid-cols-2 p-2 gap-1.5",children:[
                      C.jsx("button",{
                        type:"button",onClick:()=>setSideTab("chat"),
                        style:{background:sideTab==="chat"?th.accent:"rgba(255,255,255,0.05)",color:sideTab==="chat"?"#fff":"#a1a1aa"},
                        className:"rounded-lg py-2 text-xs font-bold transition",
                        children:"💬 Trò chuyện"
                      }),
                      C.jsx("button",{
                        type:"button",onClick:()=>setSideTab("audience"),
                        style:{background:sideTab==="audience"?th.accent:"rgba(255,255,255,0.05)",color:sideTab==="audience"?"#fff":"#a1a1aa"},
                        className:"rounded-lg py-2 text-xs font-bold transition",
                        children:`👥 Khán giả (${members.length||1})`
                      })
                    ]}),

                    // Tab Body
                    sideTab==="chat"
                      ? C.jsxs("div",{style:{flex:1,minHeight:0,overflowY:"auto"},className:"space-y-2 p-3",children:[
                          C.jsx("div",{style:{border:"1px solid "+th.cardBorder,background:"rgba(228,0,43,0.08)"},className:"rounded-xl px-3 py-2 text-[11px] text-zinc-300",children:`Chào mừng đến với ${th.title}! Bấm ghế bất kỳ trên rạp 3D để đổi chỗ ngồi.`}),
                          msgs.map(ms=>C.jsxs("div",{
                            style:ms.isOxy?{border:"1px solid rgba(56,189,248,0.55)",background:"rgba(14,165,233,0.14)"}:ms.isFx?{border:"1px solid "+th.gold+"55",background:"rgba(245,197,24,0.08)"}:{},
                            className:"rounded-xl bg-white/5 px-3 py-2 text-xs",
                            children:[
                              C.jsxs("div",{className:"flex items-center justify-between gap-2",children:[
                                C.jsxs("div",{className:"flex items-center gap-1.5",children:[
                                  ms.seat&&C.jsx("span",{style:{background:th.accent},className:"rounded px-1.5 py-0.5 text-[9px] font-black text-white",children:ms.seat}),
                                  C.jsxs("span",{style:{color:ms.host?th.gold:"#fff"},className:"font-bold",children:[ms.name,ms.host?" 👑":""]})
                                ]}),
                                C.jsx("span",{className:"text-[10px] text-zinc-500",children:ms.time})
                              ]}),
                              C.jsx("p",{className:"mt-1 break-words text-zinc-200",children:ms.text})
                            ]
                          },ms.id)),
                          C.jsx("div",{ref:chatEndRef})
                        ]})
                      : C.jsx("div",{style:{flex:1,minHeight:0,overflowY:"auto"},className:"space-y-2 p-3",children:members.map(mb=>C.jsxs("div",{
                          className:"flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs",
                          children:[
                            C.jsxs("div",{className:"flex items-center gap-2",children:[
                              C.jsx("span",{className:"text-sm",children:mb.av||"👤"}),
                              C.jsxs("span",{className:"font-bold text-white",children:[mb.name,mb.host?" 👑":"",mb.oxy?" 🫁":""]})
                            ]}),
                            C.jsxs("div",{className:"flex items-center gap-1.5",children:[
                              isHost&&mb.id!==peerIdRef.current&&C.jsx("button",{
                                type:"button",onClick:()=>handleTransferHost(mb),
                                title:"Nhường quyền Chủ rạp cho "+mb.name,
                                style:{border:"1px solid rgba(245,197,24,0.45)",background:"rgba(245,197,24,0.14)",color:"#f5c518"},
                                className:"rounded-md px-2 py-0.5 text-[10px] font-bold transition hover:bg-[#f5c518] hover:text-black",
                                children:"👑 Nhường"
                              }),
                              C.jsx("span",{style:{background:th.accent},className:"rounded-md px-2 py-0.5 text-[10px] font-black text-white",children:"Ghế "+mb.seat})
                            ]})
                          ]
                        },mb.id))}),

                    // Quick Emoji Bar + Chat Input + Cheering Effects CTA
                    C.jsxs("div",{style:{borderTop:"1px solid rgba(255,255,255,0.08)"},className:"space-y-2 p-3",children:[
                      C.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, minmax(0, 1fr))",gap:"5px"},children:th.emojis.map(em=>C.jsx("button",{
                        type:"button",onClick:()=>handleReact(em),
                        style:{border:"1px solid "+th.cardBorder,background:"rgba(228,0,43,0.1)",minHeight:"30px",padding:"4px 2px"},
                        className:"flex items-center justify-center rounded-lg text-[10px] font-black text-white transition hover:scale-105 hover:bg-white/15 active:scale-95",
                        children:em==="__T1LOGO__"?C.jsx("img",{src:"./assets/t1-logo.svg",alt:"T1",style:{height:"13px",width:"auto"}}):em==="__MVLOGO__"?C.jsx("img",{src:"./assets/marvel-logo.svg",alt:"Marvel",style:{height:"14px",width:"auto"}}):em
                      },em))}),
                      C.jsxs("form",{onSubmit:handleSendChat,className:"flex gap-1.5",children:[
                        C.jsx("input",{
                          type:"text",value:chatTxt,onChange:e=>setChatTxt(e.target.value),
                          placeholder:"Nhắn cho cả rạp...",
                          className:"flex-1 rounded-xl border border-white/10 bg-[#0b070a] px-3 py-2 text-xs text-white placeholder-zinc-500 outline-none focus:border-[#e4002b]"
                        }),
                        C.jsx("button",{type:"submit",disabled:!chatTxt.trim(),style:{background:th.accent},className:"rounded-xl px-3.5 py-2 text-xs font-bold text-white disabled:opacity-40",children:"Gửi"})
                      ]}),
                      C.jsx("button",{
                        type:"button",onClick:()=>setFxModalOpen(!0),
                        style:{background:`linear-gradient(135deg,${th.accent},${th.accent2})`,boxShadow:`0 6px 20px ${th.accent}44`},
                        className:"w-full rounded-xl py-2.5 text-xs font-black text-white transition hover:opacity-95 active:scale-[0.98]",
                        children:themeId==="marvel"?"Gửi lời cổ vũ":"🔥 Tiếp lửa · Hiệu ứng cổ vũ 3D (Miễn phí)"
                      })
                    ]})
                  ]
                })
              ]
            }),

            // CHEERING EFFECTS MODAL ("Tiếp lửa cho cả rạp.")
            fxModalOpen&&C.jsx("div",{
              style:{position:"fixed",inset:0,zIndex:70,background:"rgba(0,0,0,0.78)",display:"flex",alignItems:"center",justifyContent:"center",padding:"1rem"},
              onClick:()=>setFxModalOpen(!1),
              children:C.jsxs("div",{
                onClick:e=>e.stopPropagation(),
                style:{width:"100%",maxWidth:"34rem",maxHeight:"80vh",display:"flex",flexDirection:"column",background:"#140c12",border:"1px solid "+th.cardBorder},
                className:"overflow-hidden rounded-2xl shadow-2xl",
                children:[
                  C.jsxs("div",{style:{borderBottom:"1px solid rgba(255,255,255,0.08)"},className:"flex items-center justify-between px-5 py-4",children:[
                    C.jsxs("div",{children:[
                      C.jsx("p",{style:{color:th.accent},className:"text-[10px] font-black uppercase tracking-widest",children:"CHEERING EFFECTS · MIỄN PHÍ 100%"}),
                      C.jsx("h3",{className:"text-lg font-black text-white",children:"Tiếp lửa cho cả rạp."})
                    ]}),
                    C.jsx("button",{type:"button",onClick:()=>setFxModalOpen(!1),className:"rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white",children:C.jsx(dy,{className:"h-5 w-5"})})
                  ]}),
                  C.jsx("div",{style:{flex:1,overflowY:"auto"},className:"grid grid-cols-1 gap-2.5 p-4 sm:grid-cols-2",children:th.effects.map(fx=>C.jsxs("button",{
                    type:"button",onClick:()=>handleTriggerFx(fx),
                    style:{border:"1px solid rgba(255,255,255,0.1)",background:"rgba(255,255,255,0.03)"},
                    className:"flex flex-col items-start gap-2 rounded-xl p-3.5 text-left transition hover:border-white/30 hover:bg-white/10 active:scale-[0.98]",
                    children:[
                      C.jsxs("div",{className:"flex w-full items-center justify-between",children:[
                        C.jsx("span",{style:{fontSize:"1.75rem",filter:`drop-shadow(0 0 10px ${fx.color})`},children:fx.icon}),
                        C.jsx("span",{style:{color:fx.color,border:"1px solid "+fx.color+"55"},className:"rounded-md px-2 py-0.5 text-[9px] font-black uppercase",children:fx.rarity})
                      ]}),
                      C.jsx("p",{className:"text-sm font-bold text-white",children:fx.name}),
                      C.jsx("p",{className:"text-[11px] leading-snug text-zinc-400",children:fx.desc})
                    ]
                  },fx.id))})
                ]
              })
            }),
            themeId==="t1"&&C.jsx(_T1ShowcaseModal,{open:t1Showcase.open,initialTab:t1Showcase.tab,focusYear:t1Showcase.year,onClose:()=>setT1Showcase(s=>({...s,open:!1}))}),
            queueModalOpen&&C.jsx("div",{
              style:{position:"fixed",inset:0,zIndex:76,background:"rgba(0,0,0,0.8)",display:"flex",alignItems:"center",justifyContent:"center",padding:"1rem"},
              onClick:()=>setQueueModalOpen(!1),
              role:"dialog","aria-modal":"true","aria-label":"Hàng đợi, Lịch sử & Trung tâm lỗi",
              children:C.jsxs("div",{
                onClick:e=>e.stopPropagation(),
                style:{width:"100%",maxWidth:"36rem",maxHeight:"80vh",display:"flex",flexDirection:"column",background:"#11131a",border:"1px solid "+th.cardBorder},
                className:"overflow-hidden rounded-2xl shadow-2xl",
                children:[
                  C.jsxs("div",{style:{borderBottom:"1px solid rgba(255,255,255,0.08)"},className:"flex flex-wrap items-center justify-between gap-2 px-4 py-3",children:[
                    C.jsxs("div",{className:"flex items-center gap-1.5",children:[
                      [{id:"queue",l:`📋 Hàng đợi (${watchQueue.length})`},{id:"history",l:`🕒 Lịch sử (${linkHistory.length})`},{id:"fav",l:`⭐ Yêu thích (${favSources.length})`},{id:"errors",l:`⚠️ Lỗi (${cinemaErrors.length})`}].map(t=>C.jsx("button",{
                        type:"button",onClick:()=>setQueueTab(t.id),
                        style:{background:queueTab===t.id?th.accent:"rgba(255,255,255,0.06)",color:queueTab===t.id?"#fff":"#a1a1aa"},
                        className:"rounded-lg px-2.5 py-1 text-[11px] font-bold transition hover:text-white",
                        children:t.l
                      },t.id))
                    ]}),
                    C.jsx("button",{type:"button",onClick:()=>setQueueModalOpen(!1),className:"rounded-lg p-1 text-zinc-400 hover:bg-white/10 hover:text-white",children:C.jsx(dy,{className:"h-4 w-4"})})
                  ]}),
                  C.jsx("div",{style:{flex:1,overflowY:"auto"},className:"space-y-2 p-4 text-xs",children:
                    queueTab==="queue"
                      ? C.jsxs("div",{className:"space-y-2.5",children:[
                          isHost&&C.jsxs("div",{className:"flex gap-1.5",children:[
                            C.jsx("input",{type:"text",value:ytInput,onChange:e=>setYtInput(e.target.value),placeholder:"Dán link video để thêm vào hàng đợi...",className:"flex-1 rounded-lg border border-white/15 bg-black/50 px-3 py-1.5 text-xs text-white outline-none"}),
                            C.jsx("button",{type:"button",onClick:()=>{if(ytInput.trim()){addToQueue(ytInput);setYtInput("")}},style:{background:th.accent},className:"rounded-lg px-3 py-1.5 text-xs font-bold text-white",children:"+ Thêm"})
                          ]}),
                          watchQueue.length===0&&C.jsx("p",{className:"py-6 text-center text-zinc-500",children:"Hàng đợi trống. Thêm link để tự động chiếu nối tiếp."}),
                          watchQueue.map((q,idx)=>C.jsxs("div",{className:"flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2",children:[
                            C.jsxs("div",{className:"min-w-0 flex-1",children:[
                              C.jsxs("p",{className:"font-bold text-white",children:["#",idx+1," · ",q.label]}),
                              C.jsx("p",{className:"truncate text-[10px] text-zinc-400",children:q.url})
                            ]}),
                            isHost&&C.jsxs("div",{className:"flex items-center gap-1",children:[
                              C.jsx("button",{type:"button",onClick:()=>{setWatchQueue(p=>p.filter(x=>x.id!==q.id));handlePlayYt(null,q.url);setQueueModalOpen(!1)},className:"rounded-md bg-emerald-600 px-2 py-1 text-[10px] font-bold text-white",children:"▶ Phát"}),
                              C.jsx("button",{type:"button",onClick:()=>setWatchQueue(p=>p.filter(x=>x.id!==q.id)),className:"rounded-md bg-white/10 px-2 py-1 text-[10px] font-bold text-zinc-300",children:"✕"})
                            ]})
                          ]},q.id))
                        ]})
                    : queueTab==="history"
                      ? C.jsxs("div",{className:"space-y-2",children:[
                          linkHistory.length===0&&C.jsx("p",{className:"py-6 text-center text-zinc-500",children:"Chưa có lịch sử link nào."}),
                          linkHistory.map(h=>C.jsxs("div",{className:"flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2",children:[
                            C.jsxs("div",{className:"min-w-0 flex-1",children:[
                              C.jsxs("p",{className:"font-bold text-white",children:[h.label," · ",C.jsx("span",{className:"text-zinc-400",children:h.ts})]}),
                              C.jsx("p",{className:"truncate text-[10px] text-zinc-400",children:h.url})
                            ]}),
                            C.jsxs("div",{className:"flex items-center gap-1",children:[
                              C.jsx("button",{type:"button",onClick:()=>toggleFavSource(h.url,h.label),className:"rounded-md bg-white/10 px-2 py-1 text-[10px] font-bold text-amber-300",children:favSources.some(f=>f.url===h.url)?"★":"☆"}),
                              isHost&&C.jsx("button",{type:"button",onClick:()=>{handlePlayYt(null,h.url);setQueueModalOpen(!1)},className:"rounded-md bg-emerald-600 px-2 py-1 text-[10px] font-bold text-white",children:"▶"})
                            ]})
                          ]},h.url))
                        ]})
                    : queueTab==="fav"
                      ? C.jsxs("div",{className:"space-y-2",children:[
                          favSources.length===0&&C.jsx("p",{className:"py-6 text-center text-zinc-500",children:"Chưa có nguồn yêu thích. Bấm ☆ trong Lịch sử để lưu."}),
                          favSources.map(f=>C.jsxs("div",{className:"flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2",children:[
                            C.jsxs("div",{className:"min-w-0 flex-1",children:[
                              C.jsx("p",{className:"font-bold text-white",children:f.label}),
                              C.jsx("p",{className:"truncate text-[10px] text-zinc-400",children:f.url})
                            ]}),
                            C.jsxs("div",{className:"flex items-center gap-1",children:[
                              isHost&&C.jsx("button",{type:"button",onClick:()=>{handlePlayYt(null,f.url);setQueueModalOpen(!1)},className:"rounded-md bg-emerald-600 px-2 py-1 text-[10px] font-bold text-white",children:"▶ Phát"}),
                              C.jsx("button",{type:"button",onClick:()=>toggleFavSource(f.url,f.label),className:"rounded-md bg-white/10 px-2 py-1 text-[10px] font-bold text-zinc-300",children:"✕"})
                            ]})
                          ]},f.url))
                        ]})
                    : C.jsxs("div",{className:"space-y-2",children:[
                        cinemaErrors.length===0&&C.jsx("p",{className:"py-6 text-center text-emerald-400",children:"Không có lỗi phát nào được ghi nhận."}),
                        cinemaErrors.map(er=>C.jsxs("div",{className:"rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2",children:[
                          C.jsxs("div",{className:"flex items-center justify-between text-[10px] font-black text-red-300",children:[C.jsx("span",{children:er.code}),C.jsx("span",{children:er.time})]}),
                          C.jsx("p",{className:"mt-0.5 text-zinc-200",children:er.msg})
                        ]},er.id))
                      ]})
                  })
                ]
              })
            })
          ]
        })
  });
}

function _readCurrentAcc(){try{return JSON.parse(localStorage.getItem("mt_current_acc_v1")||"null")}catch{return null}}



function _ShortcutsModal({open:o,onClose:cl}){
  if(!o)return null;
  const row=(k,d)=>C.jsxs("div",{className:"flex items-center justify-between gap-3 rounded-lg bg-white/5 px-3 py-2",children:[
    C.jsx("span",{className:"text-xs text-zinc-200",children:d}),
    C.jsx("kbd",{style:{background:"#1e222d",border:"1px solid rgba(255,255,255,0.2)",minWidth:"2rem",textAlign:"center"},className:"rounded-md px-2 py-0.5 text-[11px] font-black text-amber-300 shadow-sm",children:k})
  ]});
  return C.jsx("div",{
    style:{position:"fixed",inset:0,zIndex:90,background:"rgba(0,0,0,0.8)",display:"flex",alignItems:"center",justifyContent:"center",padding:"1rem"},
    onClick:cl,
    children:C.jsxs("div",{
      onClick:e=>e.stopPropagation(),
      style:{width:"100%",maxWidth:"34rem",background:"#14171f",border:"1px solid rgba(255,255,255,0.14)"},
      className:"rounded-2xl p-5 shadow-2xl",
      children:[
        C.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-white/10",children:[
          C.jsx("h3",{className:"text-base font-black text-white",children:"⌨️ Phím tắt nhanh Desktop"}),
          C.jsx("button",{type:"button",onClick:cl,className:"rounded-lg p-1 text-zinc-400 hover:bg-white/10 hover:text-white",children:C.jsx(dy,{className:"h-5 w-5"})})
        ]}),
        C.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(210px,1fr))",gap:"1rem"},className:"mt-4",children:[
          C.jsxs("div",{className:"space-y-1.5",children:[
            C.jsx("p",{className:"text-[11px] font-extrabold uppercase tracking-wider text-red-400 mb-2",children:"🎬 Kho phim & Điều hướng"}),
            row("/ hoặc Ctrl+K","Tìm kiếm phim nhanh"),
            row("1","Mở Kho phim Marvel"),
            row("2","Mở Rạp 3D Watch Party"),
            row("F","Bật / Tắt toàn màn hình"),
            row("?","Mở / Đóng bảng phím tắt")
          ]}),
          C.jsxs("div",{className:"space-y-1.5",children:[
            C.jsx("p",{className:"text-[11px] font-extrabold uppercase tracking-wider text-sky-400 mb-2",children:"🎭 Trong phòng Rạp 3D"}),
            row("Space","Phát / Tạm dừng (Chủ phòng)"),
            row("← / →","Lùi / Tua 10s (Chủ phòng)"),
            row("F","Full màn chiếu / Góc rạp 3D"),
            row("O","🫁 Ra thở oxy! (Rạp T1)"),
            row("L","🌑 Tắt / 💡 Bật đèn rạp"),
            row("M","🔇 Tắt / 🔊 Bật âm thanh"),
            row("C hoặc /","Nhảy nhanh vào ô chat")
          ]})
        ]}),
        C.jsx("p",{className:"mt-4 text-center text-[11px] text-zinc-500",children:"Phím tắt tự động tạm nghỉ khi bạn đang gõ chữ trong ô tìm kiếm hoặc khung chat."})
      ]
    })
  });
}
function _GoogleAuthModal({open:o,onClose:cl,user:u,extErr:ee}){
  const [busy,setBusy]=ve.useState(!1);
  const [err,setErr]=ve.useState("");
  if(!o)return null;
  const doGoogle=async()=>{
    if(!_authSb){setErr("Chưa cấu hình Supabase.");return}
    setBusy(!0);setErr("");
    try{
      const redirectTo=window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1"?window.location.origin+"/":"https://khoa560560.github.io/marvel-tracker/";
      const {error}=await _authSb.auth.signInWithOAuth({provider:"google",options:{redirectTo}});
      if(error)setErr(error.message||"Không thể đăng nhập Google. Hãy kiểm tra đã bật Google Provider trên Supabase chưa.");
    }catch(e){
      setErr(e?.message||"Lỗi kết nối đăng nhập Google.");
    }finally{setBusy(!1)}
  };
  const doLogout=async()=>{
    if(!_authSb)return;
    setBusy(!0);
    try{localStorage.removeItem("marvel_tracker_gbackup_v1");await _authSb.auth.signOut();cl()}finally{setBusy(!1)}
  };
  return C.jsx("div",{
    style:{position:"fixed",inset:0,zIndex:80,background:"rgba(0,0,0,0.82)",display:"flex",alignItems:"center",justifyContent:"center",padding:"1rem"},
    onClick:cl,
    children:C.jsxs("div",{
      onClick:e=>e.stopPropagation(),
      style:{width:"100%",maxWidth:"24rem",background:"#14171f",border:"1px solid rgba(255,255,255,0.12)"},
      className:"rounded-2xl p-5 shadow-2xl",
      children:[
        C.jsxs("div",{className:"flex items-center justify-between",children:[
          C.jsx("h3",{className:"text-lg font-black text-white",children:u?"Đã đăng nhập Google":"Đăng nhập bằng Google"}),
          C.jsx("button",{type:"button",onClick:cl,className:"rounded-lg p-1 text-zinc-400 hover:bg-white/10 hover:text-white",children:C.jsx(dy,{className:"h-5 w-5"})})
        ]}),
        C.jsx("p",{className:"mt-1.5 text-xs text-zinc-400",children:u?"Tiến độ phim Marvel của bạn đang được tự động đồng bộ đa thiết bị. Biệt danh & Chibi trong Rạp 3D vẫn giữ riêng tư theo ý bạn.":"Đăng nhập nhanh bằng Google để đồng bộ phim đã xem giữa PC & Điện thoại (không lấy tên thật hay ảnh đại diện Google của bạn)."}),
        u
          ? C.jsxs("div",{className:"mt-4 space-y-3",children:[
              C.jsxs("div",{className:"flex items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-3 text-xs font-semibold text-emerald-300",children:[
                C.jsx("span",{className:"h-2.5 w-2.5 rounded-full bg-emerald-400"}),
                C.jsx("span",{children:"Trạng thái: Đã kết nối & Đồng bộ Cloud"})
              ]}),
              C.jsx("button",{type:"button",disabled:busy,onClick:doLogout,className:"w-full rounded-xl border border-red-500/35 bg-red-500/15 py-2.5 text-xs font-bold text-red-300 hover:bg-red-500 hover:text-white disabled:opacity-50",children:busy?"Đang đăng xuất...":"Đăng xuất Google"})
            ]})
          : C.jsxs("div",{className:"mt-4 space-y-3",children:[
              C.jsxs("button",{
                type:"button",disabled:busy,onClick:doGoogle,
                style:{background:"#ffffff",color:"#111827"},
                className:"flex w-full items-center justify-center gap-2.5 rounded-xl py-3 text-sm font-bold shadow transition hover:bg-zinc-100 active:scale-[0.99] disabled:opacity-50",
                children:[
                  C.jsx("svg",{viewBox:"0 0 24 24",style:{width:"18px",height:"18px"},children:[
                    C.jsx("path",{key:"g1",fill:"#EA4335",d:"M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"}),
                    C.jsx("path",{key:"g2",fill:"#4285F4",d:"M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"}),
                    C.jsx("path",{key:"g3",fill:"#FBBC05",d:"M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"}),
                    C.jsx("path",{key:"g4",fill:"#34A853",d:"M12 23c2.97 0 5.46-.98 7.28-2.66l-3.86-3c-.98.66-2.23 1.06-3.42 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"})
                  ]}),
                  C.jsx("span",{children:busy?"Đang chuyển tới Google...":"Tiếp tục với Google"})
                ]
              }),
              (err||ee)&&C.jsx("p",{className:"rounded-lg border border-red-500/30 bg-red-500/15 px-3 py-2 text-xs font-semibold text-red-300",children:err||ee})
            ]})
      ]
    })
  });
}
function _BackupModal({open:o,onClose:cl}){
  const [msg,setMsg]=ve.useState("");
  const fileRef=ve.useRef(null);
  if(!o)return null;
  const doExport=()=>{
    const payload={
      app:"MarvelTracker",version:1,exportedAt:new Date().toISOString(),
      watched:JSON.parse(localStorage.getItem("marvel_tracker_watched_v1")||"{}"),
      deleted:JSON.parse(localStorage.getItem("marvel_tracker_deleted_v1")||"[]"),
      custom:JSON.parse(localStorage.getItem("marvel_tracker_custom_v1")||"[]"),
      earthOverrides:_loadEarthOverrides(),
      nick:localStorage.getItem("wp_nick_v1")||""
    };
    const blob=new Blob([JSON.stringify(payload,null,2)],{type:"application/json"});
    const url=URL.createObjectURL(blob);
    const a=document.createElement("a");
    const dt=new Date().toISOString().slice(0,10);
    a.href=url;a.download=`marvel-tracker-backup-${dt}.json`;
    document.body.appendChild(a);a.click();a.remove();
    URL.revokeObjectURL(url);
    setMsg("✅ Đã tải xuống file sao lưu thành công!");
  };
  const doImport=e=>{
    const f=e.target.files&&e.target.files[0];
    if(!f)return;
    const reader=new FileReader();
    reader.onload=()=>{
      try{
        const d=JSON.parse(String(reader.result||""));
        if(!d||typeof d!=="object"||d.app!=="MarvelTracker"){
          setMsg("❌ File không hợp lệ. Hãy chọn đúng file sao lưu của Marvel Tracker.");
          return;
        }
        if(d.watched)localStorage.setItem("marvel_tracker_watched_v1",JSON.stringify(d.watched));
        if(Array.isArray(d.deleted))localStorage.setItem("marvel_tracker_deleted_v1",JSON.stringify(d.deleted));
        if(Array.isArray(d.custom))localStorage.setItem("marvel_tracker_custom_v1",JSON.stringify(d.custom));
        if(d.earthOverrides&&typeof d.earthOverrides==="object"&&!Array.isArray(d.earthOverrides))localStorage.setItem(_EARTH_STORAGE_KEY,JSON.stringify(d.earthOverrides));
        if(d.nick)localStorage.setItem("wp_nick_v1",String(d.nick));
        setMsg("✅ Khôi phục dữ liệu thành công! Đang tải lại...");
        setTimeout(()=>window.location.reload(),900);
      }catch{
        setMsg("❌ Không đọc được file JSON. Vui lòng kiểm tra lại.");
      }
    };
    reader.readAsText(f);
  };
  return C.jsx("div",{
    style:{position:"fixed",inset:0,zIndex:80,background:"rgba(0,0,0,0.82)",display:"flex",alignItems:"center",justifyContent:"center",padding:"1rem"},
    onClick:cl,
    children:C.jsxs("div",{
      onClick:e=>e.stopPropagation(),
      style:{width:"100%",maxWidth:"26rem",background:"#14171f",border:"1px solid rgba(255,255,255,0.12)"},
      className:"rounded-2xl p-5 shadow-2xl",
      children:[
        C.jsxs("div",{className:"flex items-center justify-between",children:[
          C.jsxs("div",{children:[
            C.jsx("h3",{className:"text-lg font-black text-white",children:"💾 Sao lưu & Khôi phục"}),
            C.jsx("p",{className:"text-xs text-zinc-400",children:"Lưu toàn bộ phim đã tick, ghi chú & phim đã thêm ra 1 file"})
          ]}),
          C.jsx("button",{type:"button",onClick:cl,className:"rounded-lg p-1 text-zinc-400 hover:bg-white/10 hover:text-white",children:C.jsx(dy,{className:"h-5 w-5"})})
        ]}),
        C.jsxs("div",{className:"mt-5 space-y-3",children:[
          C.jsx("button",{type:"button",onClick:doExport,className:"w-full rounded-xl bg-[#e62429] py-3 text-sm font-black text-white shadow-md transition hover:bg-[#ff2f35] active:scale-[0.99]",children:"⬇️ Xuất file sao lưu (.json)"}),
          C.jsx("input",{ref:fileRef,type:"file",accept:".json,application/json",onChange:doImport,style:{display:"none"}}),
          C.jsx("button",{type:"button",onClick:()=>fileRef.current&&fileRef.current.click(),className:"w-full rounded-xl border border-white/15 bg-white/5 py-3 text-sm font-bold text-zinc-100 transition hover:bg-white/15 active:scale-[0.99]",children:"⬆️ Khôi phục từ file sao lưu (.json)"}),
          msg&&C.jsx("p",{className:"rounded-xl border border-white/10 bg-black/40 px-3.5 py-2.5 text-center text-xs font-semibold text-zinc-200",children:msg})
        ]})
      ]
    })
  });
}
const _JARVIS_TOPICS=[
  {label:"Bàn luận phim",prompt:"Cùng mình bàn luận về phim Marvel gần đây bạn thích nhất đi — bạn thấy phần nào đỉnh nhất và phần nào chưa đã?"},
  {label:"So sánh sức mạnh",prompt:"Theo bạn trong MCU, Scarlet Witch (Wanda) và Thor lúc đỉnh cao ai mạnh hơn? Phân tích kỹ giúp mình với!"},
  {label:"Giả thuyết",prompt:"Bạn có giả thuyết nào hay về Avengers: Doomsday và Doctor Doom trong MCU không?"},
  {label:"Easter Egg",prompt:"Kể cho mình vài Easter Egg ẩn cực tinh tế trong các phim MCU mà fan thường bỏ lỡ đi!"},
  {label:"Comics",prompt:"So sánh sự khác biệt lớn nhất giữa Thanos trong MCU và Thanos trong Marvel Comics giúp mình với!"},
  {label:"Tin tức MCU",prompt:"Cập nhật giúp mình những tin tức chính thức mới nhất về lịch chiếu và dự án MCU sắp tới nhé!"}
];

function _jarvisInlineMd(line){
  const out=[];
  const re=/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|https?:\/\/[^\s)<>]+)/g;
  let last=0,m,k=0;
  while((m=re.exec(line))!==null){
    if(m.index>last)out.push(line.slice(last,m.index));
    const tok=m[0];
    if(tok.startsWith("**")&&tok.endsWith("**")){
      out.push(C.jsx("strong",{className:"font-bold text-white",children:tok.slice(2,-2)},`b${k++}`));
    }else if(tok.startsWith("*")&&tok.endsWith("*")){
      out.push(C.jsx("em",{className:"italic text-zinc-200",children:tok.slice(1,-1)},`i${k++}`));
    }else if(tok.startsWith("`")&&tok.endsWith("`")){
      out.push(C.jsx("code",{style:{background:"rgba(0,0,0,0.45)",border:"1px solid #393940"},className:"rounded px-1.5 py-0.5 text-[11px] font-mono text-red-200",children:tok.slice(1,-1)},`c${k++}`));
    }else if(tok.startsWith("http://")||tok.startsWith("https://")){
      const cleanUrl=tok.replace(/[.,;!?]+$/,"");
      const trail=tok.slice(cleanUrl.length);
      out.push(C.jsx("a",{href:cleanUrl,target:"_blank",rel:"noopener noreferrer",className:"underline decoration-red-400/70 text-red-300 hover:text-red-200 break-all",children:cleanUrl},`a${k++}`));
      if(trail)out.push(trail);
    }
    last=re.lastIndex;
  }
  if(last<line.length)out.push(line.slice(last));
  return out;
}

function _renderJarvisMd(text){
  if(!text)return null;
  const lines=String(text).replace(/\r\n/g,"\n").split("\n");
  const blocks=[];
  let listBuf=[],listType=null,bk=0;
  const flushList=()=>{
    if(!listBuf.length)return;
    blocks.push(C.jsx(listType==="ol"?"ol":"ul",{
      className:listType==="ol"?"my-1.5 ml-4 list-decimal space-y-1":"my-1.5 ml-4 list-disc space-y-1",
      children:listBuf.map((it,idx)=>C.jsx("li",{className:"leading-relaxed",children:_jarvisInlineMd(it)},idx))
    },`l${bk++}`));
    listBuf=[];listType=null;
  };
  for(const raw of lines){
    const t=raw.trim();
    if(!t){flushList();continue;}
    const hMatch=t.match(/^#{1,3}\s+(.+)/);
    if(hMatch){
      flushList();
      blocks.push(C.jsx("p",{className:"mt-2 mb-1 font-extrabold text-white",children:_jarvisInlineMd(hMatch[1])},`h${bk++}`));
      continue;
    }
    const ulMatch=t.match(/^[-*•]\s+(.+)/);
    if(ulMatch){
      if(listType&&listType!=="ul")flushList();
      listType="ul";listBuf.push(ulMatch[1]);continue;
    }
    const olMatch=t.match(/^\d+\.\s+(.+)/);
    if(olMatch){
      if(listType&&listType!=="ol")flushList();
      listType="ol";listBuf.push(olMatch[1]);continue;
    }
    flushList();
    blocks.push(C.jsx("p",{className:"my-1 leading-relaxed",children:_jarvisInlineMd(raw)},`p${bk++}`));
  }
  flushList();
  return blocks;
}

function _findTmdbContext(query,items){
  if(!query||!Array.isArray(items)||!items.length)return "";
  const q=gh(query);
  if(q.length<3)return "";
  const lines=[];
  const seenKeys=new Set();
  const fmtEarth=m=>{
    const ei=m.earthInfo||{primary:null,secondary:[],multiverse:!1,source:"Chưa xác định"};
    const sec=ei.secondary&&ei.secondary.length?` (liên quan: ${ei.secondary.join(", ")})`:"";
    return `${ei.primary||"Chưa xác định"}${sec}${ei.multiverse?" [Đa vũ trụ]":""} · Nguồn: ${ei.source||"Chưa xác định"}`;
  };
  for(const it of items){
    const t1=gh(it.title||""),t2=gh(it.originalTitle||"");
    if((t1.length>=4&&q.includes(t1))||(t2.length>=4&&q.includes(t2))){
      seenKeys.add(it.key);
      lines.push(`- ${it.title} (${it.originalTitle}) | Loại: ${it.mediaType==="tv"?"Series":"Phim lẻ"} | Phát hành: ${it.releaseDate||"Chưa rõ"} | Earth: ${fmtEarth(it)} | Tóm tắt: ${(it.overview||"").slice(0,220)}`);
      if(lines.length>=3)break;
    }
  }
  const earthMatches=[...String(query).matchAll(/earth[\s-]*(\d+[a-z]*)/gi)].map(x=>_normEarthCode("Earth-"+x[1])).filter(Boolean);
  if(earthMatches.length){
    for(const ec of [...new Set(earthMatches)].slice(0,2)){
      const em=items.filter(it=>!seenKeys.has(it.key)&&_getItemEarthCodes(it.earthInfo).includes(ec)).slice(0,6);
      const desc=_EARTH_REALITY_INFO[ec]?.desc||"";
      if(em.length||desc){
        lines.push(`- Dữ liệu thư viện về ${ec}${desc?" ("+desc+")":""}: ${em.length?em.map(x=>x.originalTitle).join(", "):"Không có phim khác"}`);
      }
    }
  }
  return lines.join("\n");
}

function _JarvisChatbox({items,inCinema,disabled,authUser,onRequireAuth}){
  // Strictly RAM-only ephemeral state: zero localStorage, zero IndexedDB, zero Supabase DB writes
  const [mode,setMode]=ve.useState("closed"); // "closed" | "open" | "minimized"
  const [msgs,setMsgs]=ve.useState([]);
  const [input,setInput]=ve.useState("");
  const [streaming,setStreaming]=ve.useState(!1);
  const [svcState,setSvcState]=ve.useState("idle"); // "idle" | "checking" | "ready" | "unconfigured" | "offline"
  const [svcModel,setSvcModel]=ve.useState("");
  const [kbInfo,setKbInfo]=ve.useState({updatedAt:"",count:0,refreshing:!1,cooldownUntil:0,msg:""});
  const [copiedId,setCopiedId]=ve.useState("");
  const abortRef=ve.useRef(null);
  const scrollRef=ve.useRef(null);
  const inputRef=ve.useRef(null);
  const nearBottomRef=ve.useRef(!0);

  const endpoint=Eh?`${Eh.replace(/\/$/,"")}/functions/v1/jarvis-chat`:"";

  const checkHealth=ve.useCallback(async()=>{
    if(!endpoint){setSvcState("offline");return;}
    setSvcState("checking");
    try{
      const r=await fetch(endpoint,{method:"GET",cache:"no-store"});
      if(!r.ok){setSvcState("offline");return;}
      const d=await r.json();
      if(d&&d.configured){
        setSvcState("ready");
        setSvcModel(String(d.model||""));
        if(d.knowledge)setKbInfo(k=>({...k,updatedAt:d.knowledge.updatedAt||"",count:Number(d.knowledge.count||0)}));
      }else{setSvcState("unconfigured");}
    }catch{
      setSvcState("offline");
    }
  },[endpoint]);

  const refreshKnowledge=async()=>{
    if(!endpoint||kbInfo.refreshing)return;
    const now=Date.now();
    if(kbInfo.cooldownUntil>now){
      const sec=Math.ceil((kbInfo.cooldownUntil-now)/1000);
      setKbInfo(k=>({...k,msg:`Chờ ${sec}s`}));
      setTimeout(()=>setKbInfo(k=>({...k,msg:""})),2500);
      return;
    }
    let userJwt="";
    if(_authSb){try{const {data}=await _authSb.auth.getSession();if(data?.session?.access_token)userJwt=data.session.access_token;}catch{}}
    if(!userJwt){onRequireAuth&&onRequireAuth();return;}
    setKbInfo(k=>({...k,refreshing:!0,msg:""}));
    try{
      const r=await fetch(endpoint,{
        method:"POST",
        headers:{"Content-Type":"application/json","Authorization":"Bearer "+userJwt},
        body:JSON.stringify({action:"refresh_knowledge"})
      });
      const d=await r.json().catch(()=>null);
      if(r.ok&&d&&d.ok){
        const cdMs=(d.cooldown&&d.retryAfterSec?d.retryAfterSec:300)*1000;
        setKbInfo(k=>({...k,refreshing:!1,updatedAt:d.updatedAt||k.updatedAt,count:Number(d.count||k.count),cooldownUntil:Date.now()+cdMs,msg:d.cooldown?`Đã mới nhất`:"Đã cập nhật"}));
      }else{
        setKbInfo(k=>({...k,refreshing:!1,msg:"Lỗi cập nhật"}));
      }
    }catch{
      setKbInfo(k=>({...k,refreshing:!1,msg:"Lỗi mạng"}));
    }
    setTimeout(()=>setKbInfo(k=>({...k,msg:""})),3000);
  };

  const openChat=()=>{
    if(disabled)return;
    setMode("open");
    if(svcState==="idle"||svcState==="offline"||svcState==="unconfigured")checkHealth();
    setTimeout(()=>{try{inputRef.current&&inputRef.current.focus()}catch{}},90);
  };

  const minimizeChat=()=>{
    // Preserves current RAM session
    setMode("minimized");
  };

  const stopGeneration=()=>{
    if(abortRef.current){try{abortRef.current.abort()}catch{}abortRef.current=null;}
    setStreaming(!1);
  };

  const resetSession=()=>{
    stopGeneration();
    setMsgs([]);
    setInput("");
    setTimeout(()=>{try{inputRef.current&&inputRef.current.focus()}catch{}},60);
  };

  const closeChat=()=>{
    // Aborts active request AND completely wipes ephemeral RAM session
    stopGeneration();
    setMsgs([]);
    setInput("");
    setMode("closed");
  };

  ve.useEffect(()=>()=>{if(abortRef.current){try{abortRef.current.abort()}catch{}}},[]);
  ve.useEffect(()=>{if(disabled)closeChat()},[disabled]);

  ve.useEffect(()=>{
    if(mode==="open"&&scrollRef.current&&nearBottomRef.current){
      scrollRef.current.scrollTop=scrollRef.current.scrollHeight;
    }
  },[msgs,mode,streaming]);

  const onScrollBox=()=>{
    const el=scrollRef.current;
    if(!el)return;
    nearBottomRef.current=(el.scrollHeight-el.scrollTop-el.clientHeight)<70;
  };

  const sendMessage=async(overrideText,baseHistoryOverride)=>{
    const text=(typeof overrideText==="string"?overrideText:input).trim();
    if(!text||streaming)return;
    if(text.length>1500){
      setMsgs(p=>[...p,{id:"e_"+Date.now(),role:"model",text:"Câu hỏi hơi dài rồi (tối đa 1.500 ký tự), bạn rút gọn chút nhé!",err:!0}]);
      return;
    }
    if(typeof overrideText!=="string")setInput("");

    const priorMsgs=Array.isArray(baseHistoryOverride)?baseHistoryOverride:msgs;
    const historyPayload=priorMsgs
      .filter(m=>!m.err&&m.text)
      .slice(-12)
      .map(m=>({role:m.role,text:m.text}));

    const uId="u_"+Date.now();
    const aId="a_"+(Date.now()+1);
    const nextList=Array.isArray(baseHistoryOverride)
      ?[...baseHistoryOverride,{id:aId,role:"model",text:"",sources:[],meta:""}]
      :[...priorMsgs,{id:uId,role:"user",text},{id:aId,role:"model",text:"",sources:[],meta:""}];

    setMsgs(nextList);
    nearBottomRef.current=!0;
    setStreaming(!0);

    const ctrl=new AbortController();
    abortRef.current=ctrl;

    try{
      if(!endpoint)throw new Error("Chưa cấu hình endpoint Supabase.");
      let userJwt="";
      if(_authSb){
        try{
          const {data}=await _authSb.auth.getSession();
          if(data?.session?.access_token)userJwt=data.session.access_token;
        }catch{}
      }
      if(!userJwt){
        setMsgs(p=>p.map(m=>m.id===aId?{...m,text:"Bạn cần đăng nhập Google trong Marvel Tracker để xác thực tài khoản và trò chuyện với J.A.R.V.I.S. nhé!",err:!0,needAuth:!0}:m));
        return;
      }
      const tmdbContext=_findTmdbContext(text,items);
      const resp=await fetch(endpoint,{
        method:"POST",
        headers:{
          "Content-Type":"application/json",
          "Authorization":"Bearer "+userJwt
        },
        body:JSON.stringify({message:text,history:historyPayload,tmdbContext,useSearch:!1}),
        signal:ctrl.signal
      });

      if(!resp.ok){
        let errMsg=`Không thể kết nối J.A.R.V.I.S. (HTTP ${resp.status}).`;
        try{const j=await resp.json();if(j&&j.message)errMsg=j.message;}catch{}
        if(resp.status===503)setSvcState("unconfigured");
        setMsgs(p=>p.map(m=>m.id===aId?{...m,text:errMsg,err:!0}:m));
        return;
      }

      setSvcState("ready");
      if(!resp.body){
        setMsgs(p=>p.map(m=>m.id===aId?{...m,text:"Phản hồi rỗng từ máy chủ.",err:!0}:m));
        return;
      }

      const reader=resp.body.getReader();
      const decoder=new TextDecoder();
      let buf="",accText="",accSources=[],accMeta="";

      while(true){
        const {done,value}=await reader.read();
        if(done)break;
        buf+=decoder.decode(value,{stream:!0});
        const lines=buf.split(/\r?\n/);
        buf=lines.pop()||"";
        for(const line of lines){
          if(!line.startsWith("data:"))continue;
          const raw=line.slice(5).trim();
          if(!raw)continue;
          try{
            const evt=JSON.parse(raw);
            if(evt.meta&&evt.meta.knowledgeUpdatedAt){
              setKbInfo(k=>({...k,updatedAt:evt.meta.knowledgeUpdatedAt}));
            }
            if(evt.meta&&evt.meta.searchFallbackReason){
              accMeta=evt.meta.searchFallbackReason;
              setMsgs(p=>p.map(m=>m.id===aId?{...m,meta:accMeta}:m));
            }
            if(evt.usage&&evt.usage.totalTokens){
              setMsgs(p=>p.map(m=>m.id===aId?{...m,usage:evt.usage}:m));
            }
            if(typeof evt.text==="string"&&evt.text){
              accText+=evt.text;
              setMsgs(p=>p.map(m=>m.id===aId?{...m,text:accText}:m));
            }
            if(Array.isArray(evt.sources)&&evt.sources.length){
              accSources=evt.sources;
              setMsgs(p=>p.map(m=>m.id===aId?{...m,sources:accSources}:m));
            }
            if(evt.error){
              const em=evt.message||"Luồng phản hồi bị gián đoạn.";
              setMsgs(p=>p.map(m=>m.id===aId?{...m,text:accText?accText+"\n\n⚠️ "+em:em,err:!accText}:m));
            }
          }catch{}
        }
      }
      if(!accText){
        setMsgs(p=>p.map(m=>m.id===aId&&!m.text?{...m,text:"Mình chưa nhận được nội dung phản hồi. Bạn thử bấm Tạo lại nhé!",err:!0}:m));
      }
    }catch(e){
      if(e&&e.name==="AbortError"){
        setMsgs(p=>p.map(m=>m.id===aId?{...m,text:m.text?m.text+" *(đã dừng)*":"Đã dừng tạo câu trả lời."}:m));
      }else{
        const offlineMsg=navigator.onLine===!1?"Bạn đang mất kết nối Internet. Kiểm tra mạng rồi thử lại nhé!":"Không thể kết nối tới J.A.R.V.I.S. (Edge Function chưa triển khai hoặc lỗi mạng).";
        setSvcState("offline");
        setMsgs(p=>p.map(m=>m.id===aId?{...m,text:offlineMsg,err:!0}:m));
      }
    }finally{
      abortRef.current=null;
      setStreaming(!1);
    }
  };

  const regenerateLast=()=>{
    if(streaming||msgs.length<2)return;
    let lastUserIdx=-1;
    for(let i=msgs.length-1;i>=0;i--){if(msgs[i].role==="user"){lastUserIdx=i;break;}}
    if(lastUserIdx<0)return;
    const base=msgs.slice(0,lastUserIdx+1);
    sendMessage(msgs[lastUserIdx].text,base);
  };

  const copyMsg=(id,text)=>{
    try{navigator.clipboard.writeText(text)}catch{}
    setCopiedId(id);
    setTimeout(()=>setCopiedId(c=>c===id?"":c),1600);
  };

  const onKeyDown=e=>{
    if(e.key==="Enter"&&!e.shiftKey){
      e.preventDefault();
      sendMessage();
    }
  };

  if(disabled)return null;
  if(mode!=="open"){
    return C.jsxs("button",{
      type:"button",
      onClick:openChat,
      className:`jarvis-fab ${inCinema?"jarvis-in-cinema":""}`,
      "aria-label":"Mở J.A.R.V.I.S. — Your Marvel Friend",
      children:[
        C.jsx("span",{className:"jarvis-avatar",children:"J"}),
        C.jsxs("div",{className:"text-left leading-tight",children:[
          C.jsx("div",{className:"text-xs font-black tracking-wide text-[#F4F4F5]",children:"J.A.R.V.I.S."}),
          C.jsx("div",{className:"text-[10px] font-medium text-zinc-400",children:mode==="minimized"&&msgs.length>0?`Đang mở (${msgs.length} tin)`:"Your Marvel Friend"})
        ]})
      ]
    });
  }

  const statusDot=svcState==="ready"?"#22c55e":svcState==="checking"?"#eab308":"#ef4444";
  const statusText=svcState==="ready"?"Sẵn sàng bàn luận":svcState==="checking"?"Đang kiểm tra kết nối...":svcState==="unconfigured"?"Chưa cấu hình API Key":"Chưa kết nối dịch vụ";

  return C.jsxs("section",{
    className:`jarvis-panel ${inCinema?"jarvis-in-cinema":""}`,
    role:"dialog",
    "aria-label":"J.A.R.V.I.S. Marvel AI Chatbox",
    children:[
      // Header
      C.jsxs("header",{
        style:{background:"#16161b",borderBottom:"1px solid #393940"},
        className:"flex items-center justify-between gap-2 px-3.5 py-3 shrink-0",
        children:[
          C.jsxs("div",{className:"flex items-center gap-2.5 min-w-0",children:[
            C.jsx("div",{className:"jarvis-avatar",children:"J"}),
            C.jsxs("div",{className:"min-w-0",children:[
              C.jsxs("div",{className:"flex items-center gap-1.5",children:[
                C.jsx("h3",{className:"text-sm font-black tracking-wide text-[#F4F4F5] truncate",children:"J.A.R.V.I.S."}),
                C.jsx("span",{className:"text-[10px] font-semibold text-zinc-400 truncate",children:"· Your Marvel Friend"})
              ]}),
              C.jsxs("div",{className:"flex items-center gap-1.5 text-[11px] text-zinc-400",children:[
                C.jsx("span",{style:{width:"7px",height:"7px",borderRadius:"999px",background:statusDot,display:"inline-block"}}),
                C.jsx("span",{className:"truncate",children:statusText})
              ]})
            ]})
          ]}),
          C.jsxs("div",{className:"flex items-center gap-1 shrink-0",children:[
            C.jsx("button",{type:"button",onClick:resetSession,title:"Cuộc trò chuyện mới (xóa ngữ cảnh hiện tại)",className:"rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white transition text-xs font-bold",children:"↻"}),
            C.jsx("button",{type:"button",onClick:minimizeChat,title:"Thu nhỏ (giữ phiên hiện tại)",className:"rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white transition text-xs font-bold",children:"—"}),
            C.jsx("button",{type:"button",onClick:closeChat,title:"Đóng & xóa phiên trò chuyện",className:"rounded-lg p-1.5 text-zinc-400 hover:bg-[#ED1D24]/20 hover:text-red-300 transition text-xs font-bold",children:"✕"})
          ]})
        ]
      }),
      // Compact Marvel Knowledge Auto-Update Strip
      C.jsxs("div",{
        style:{background:"#141419",borderBottom:"1px solid #27272e"},
        className:"flex items-center justify-between gap-2 px-3.5 py-1.5 text-[10px] text-zinc-400 shrink-0",
        children:[
          C.jsx("span",{className:"truncate",children:kbInfo.updatedAt?`📚 Kiến thức Marvel (${kbInfo.count} mục · ${new Date(kbInfo.updatedAt).toLocaleString("vi-VN",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}) · Tự động 6h`:`📚 Kiến thức Marvel · Tự động 6h`}),
          C.jsx("button",{
            type:"button",
            disabled:kbInfo.refreshing,
            onClick:refreshKnowledge,
            title:"Làm mới kho kiến thức Marvel (không tốn quota AI, giới hạn 5 phút/lần)",
            className:"shrink-0 rounded px-1.5 py-0.5 font-semibold text-zinc-300 hover:bg-white/10 hover:text-white disabled:opacity-50 transition",
            children:kbInfo.refreshing?"Đang tải...":kbInfo.msg||"↻ Cập nhật"
          })
        ]
      }),
      // Messages Body
      C.jsxs("div",{
        ref:scrollRef,
        onScroll:onScrollBox,
        className:"jarvis-scroll flex-1 overflow-y-auto px-3.5 py-3 space-y-3",
        children:[
          msgs.length===0&&C.jsxs("div",{className:"space-y-3 pt-1",children:[
            C.jsxs("div",{
              style:{background:"#242429",border:"1px solid #393940"},
              className:"rounded-2xl rounded-tl-sm p-3.5 text-xs leading-relaxed text-[#F4F4F5]",
              children:[
                C.jsx("p",{className:"font-bold text-white mb-1",children:"Chào bạn! Mình là J.A.R.V.I.S. 👋"}),
                C.jsx("p",{className:"text-zinc-300",children:"Fan cứng Marvel chính hiệu đây — từ MCU, Comics, X-Men, Spider-Man cho tới Power Scaling, Easter Egg hay giả thuyết Multiverse, mình cân hết! Hôm nay muốn mổ xẻ bộ nào nào?"})
              ]
            }),
            C.jsx("div",{className:"flex flex-wrap gap-1.5",children:_JARVIS_TOPICS.map(tp=>C.jsx("button",{
              type:"button",
              onClick:()=>sendMessage(tp.prompt),
              style:{background:"#1a1a20",border:"1px solid #393940"},
              className:"rounded-full px-3 py-1.5 text-[11px] font-semibold text-zinc-200 hover:border-[#ED1D24] hover:text-white transition",
              children:tp.label
            },tp.label))})
          ]}),
          msgs.map((m,idx)=>{
            const isUser=m.role==="user";
            const isLastModel=!isUser&&idx===msgs.length-1;
            return C.jsxs("div",{className:`flex flex-col ${isUser?"items-end":"items-start"}`,children:[
              C.jsxs("div",{
                style:{
                  background:isUser?"#A31820":"#242429",
                  border:m.err?"1px solid rgba(237,29,36,0.65)":isUser?"1px solid rgba(237,29,36,0.4)":"1px solid #393940",
                  maxWidth:"88%"
                },
                className:`rounded-2xl px-3.5 py-2.5 text-[13px] text-[#F4F4F5] ${isUser?"rounded-tr-sm":"rounded-tl-sm"}`,
                children:[
                  m.meta&&C.jsx("p",{className:"mb-1.5 text-[10px] text-amber-300/90",children:"ℹ️ "+m.meta}),
                  isUser
                    ? C.jsx("p",{className:"whitespace-pre-wrap break-words leading-relaxed",children:m.text})
                    : m.text
                      ? C.jsx("div",{className:"break-words",children:_renderJarvisMd(m.text)})
                      : C.jsxs("div",{className:"flex items-center gap-1.5 py-1",children:[
                          C.jsx("span",{className:"jarvis-dot"}),
                          C.jsx("span",{className:"jarvis-dot"}),
                          C.jsx("span",{className:"jarvis-dot"})
                        ]}),
                  !isUser&&Array.isArray(m.sources)&&m.sources.length>0&&C.jsxs("div",{
                    style:{borderTop:"1px solid #393940"},
                    className:"mt-2 pt-2 flex flex-wrap gap-1.5",
                    children:[
                      C.jsx("span",{className:"text-[10px] font-bold text-zinc-400 w-full",children:"Nguồn tham khảo:"}),
                      m.sources.map((s,si)=>C.jsx("a",{
                        href:s.url,target:"_blank",rel:"noopener noreferrer",
                        style:{background:"#121216",border:"1px solid #393940"},
                        className:"inline-block max-w-full truncate rounded-md px-2 py-0.5 text-[10px] text-red-300 hover:border-[#ED1D24]",
                        children:"🔗 "+s.title
                      },si))
                    ]
                  })
                ]
              }),
              !isUser&&m.needAuth&&onRequireAuth&&C.jsx("button",{
                type:"button",onClick:onRequireAuth,
                style:{background:"#ED1D24"},
                className:"mt-1.5 rounded-lg px-3 py-1.5 text-[11px] font-bold text-white hover:opacity-90 transition",
                children:"Đăng nhập Google để trò chuyện"
              }),
              !isUser&&m.text&&C.jsxs("div",{className:"mt-1 flex items-center gap-2 px-1",children:[
                C.jsx("button",{type:"button",onClick:()=>copyMsg(m.id,m.text),className:"text-[10px] font-semibold text-zinc-400 hover:text-white transition",children:copiedId===m.id?"✓ Đã chép":"📋 Sao chép"}),
                isLastModel&&!streaming&&C.jsx("button",{type:"button",onClick:regenerateLast,className:"text-[10px] font-semibold text-zinc-400 hover:text-white transition",children:"↻ Tạo lại"}),
                m.usage&&m.usage.totalTokens>0&&C.jsx("span",{className:"text-[10px] text-zinc-500",title:`Input: ${m.usage.inputTokens} · Output: ${m.usage.outputTokens}`,children:`· ${m.usage.totalTokens} tok`})
              ]})
            ]},m.id);
          })
        ]
      }),
      // Footer Input
      C.jsxs("div",{
        style:{background:"#16161b",borderTop:"1px solid #393940"},
        className:"p-2.5 shrink-0 space-y-1.5",
        children:[
          C.jsxs("div",{className:"flex items-end gap-2",children:[
            C.jsx("textarea",{
              ref:inputRef,
              rows:1,
              value:input,
              onChange:e=>setInput(e.target.value),
              onKeyDown:onKeyDown,
              placeholder:"Hôm nay bàn luận phim gì nào?",
              style:{background:"#121216",border:"1px solid #393940",color:"#F4F4F5",maxHeight:"96px"},
              className:"flex-1 resize-none rounded-xl px-3 py-2 text-xs outline-none focus:border-[#ED1D24] placeholder:text-zinc-500"
            }),
            streaming
              ? C.jsx("button",{
                  type:"button",onClick:stopGeneration,
                  style:{background:"#393940"},
                  className:"rounded-xl px-3 py-2 text-xs font-bold text-white hover:bg-zinc-600 transition shrink-0",
                  children:"■ Dừng"
                })
              : C.jsx("button",{
                  type:"button",onClick:()=>sendMessage(),
                  disabled:!input.trim(),
                  style:{background:"#ED1D24"},
                  className:"rounded-xl px-3.5 py-2 text-xs font-black text-white hover:opacity-90 disabled:opacity-40 transition shrink-0",
                  children:"Gửi"
                })
          ]}),
          C.jsx("p",{className:"text-[10px] text-zinc-500 text-center leading-tight",children:"Chỉ nhớ trong phiên (RAM) · Đóng là xóa · Dữ liệu API tuân theo chính sách Google Gemini."})
        ]
      })
    ]
  });
}

function m1(){const [_acc]=ve.useState(()=>_readCurrentAcc()),[_authOpen,_setAuthOpen]=ve.useState(!1),[_bkOpen,_setBkOpen]=ve.useState(!1),[_gUser,_setGUser]=ve.useState(()=>{
    try{
      const raw=localStorage.getItem("marvel_tracker_sb_auth_v1");
      if(raw){const p=JSON.parse(raw);return p?.user||p?.currentSession?.user||null}
    }catch{}
    return null;
  }),[_gAuthErr,_setGAuthErr]=ve.useState("");
  ve.useEffect(()=>{
    // One-time safe cleanup of legacy plaintext account store (never reads/logs passwords)
    try{localStorage.removeItem("mt_accounts_v1")}catch{}
    if(!_authSb)return;
    let ok=!0;
    const clearLegacyBk=()=>{try{localStorage.removeItem("marvel_tracker_gbackup_v1")}catch{}};
    const initAuth=async()=>{
      try{
        const hashStr=window.location.hash?window.location.hash.slice(1):"";
        const searchStr=window.location.search?window.location.search.slice(1):"";
        const hp=new URLSearchParams(hashStr);
        const sp=new URLSearchParams(searchStr);
        // 0. Detect any OAuth error returned by Supabase/Google
        const urlErr=hp.get("error_description")||sp.get("error_description")||hp.get("error")||sp.get("error");
        if(urlErr){
          if(ok){_setGAuthErr("Lỗi Google OAuth: "+urlErr);_setAuthOpen(!0)}
          try{window.history.replaceState(null,"",window.location.pathname)}catch{}
          return;
        }
        // 1. Implicit flow (#access_token=...&refresh_token=...)
        const at=hp.get("access_token"),rt=hp.get("refresh_token");
        if(at&&rt){
          const {data,error}=await _authSb.auth.setSession({access_token:at,refresh_token:rt});
          try{window.history.replaceState(null,"",window.location.pathname+window.location.search)}catch{}
          clearLegacyBk();
          if(error){
            if(ok){_setGAuthErr("Lỗi lưu phiên Google: "+(error.message||String(error)));_setAuthOpen(!0)}
            return;
          }
          if(data?.session&&ok){_setGUser(data.session.user);_setGAuthErr("")}
          return;
        }
        // 1b. PKCE flow (?code=...) just in case
        const code=sp.get("code");
        if(code){
          const {data,error}=await _authSb.auth.exchangeCodeForSession(code);
          try{window.history.replaceState(null,"",window.location.pathname)}catch{}
          clearLegacyBk();
          if(error){
            if(ok){_setGAuthErr("Lỗi xác thực Google: "+(error.message||String(error)));_setAuthOpen(!0)}
            return;
          }
          if(data?.session&&ok){_setGUser(data.session.user);_setGAuthErr("")}
          return;
        }
        // 2. Active Supabase session (persisted by Supabase Auth persistSession)
        const {data}=await _authSb.auth.getSession();
        if(data?.session){
          clearLegacyBk();
          if(ok)_setGUser(data.session.user);
          return;
        }
        // 3. One-time safe migration from legacy marvel_tracker_gbackup_v1 -> Supabase Auth, then delete backup key
        const bkRaw=localStorage.getItem("marvel_tracker_gbackup_v1");
        if(bkRaw){
          try{
            const bk=JSON.parse(bkRaw);
            if(bk?.access_token&&bk?.refresh_token){
              const {data:rd}=await _authSb.auth.setSession({access_token:bk.access_token,refresh_token:bk.refresh_token});
              if(rd?.session&&ok){_setGUser(rd.session.user);return}
            }
          }finally{
            clearLegacyBk();
          }
        }
        if(ok)_setGUser(null);
      }catch(e){
        if(ok)_setGAuthErr("Lỗi khôi phục đăng nhập: "+(e?.message||String(e)));
      }
    };
    initAuth();
    const {data:{subscription}}=_authSb.auth.onAuthStateChange((ev,sess)=>{
      if(ev==="SIGNED_OUT"){
        clearLegacyBk();
        if(ok)_setGUser(null);
      }else if(sess){
        clearLegacyBk();
        if(ok){_setGUser(sess.user);_setGAuthErr("")}
      }
    });
    return()=>{ok=!1;subscription.unsubscribe()};
  },[]);const _urlP=typeof window!=="undefined"?new URLSearchParams(window.location.search):null,_rawInitRoom=_urlP?_urlP.get("room")||"":"",_rawInitTheme=_urlP?_urlP.get("theme")||"":"",_resolvedInit=_resolveInviteParams(_rawInitRoom,_rawInitTheme),_initRoom=_resolvedInit.room,_initTheme=_resolvedInit.theme,_initHost=_urlP?_urlP.get("host")||"":"",_openSolo=!_rawInitRoom&&_urlP?.get("cinema")==="marvel",[_wpOpen,_setWpOpen]=ve.useState(()=>Boolean(_rawInitRoom)||_openSolo),[_inT1Room,_setInT1Room]=ve.useState(!1),[_inSoloRoom,_setInSoloRoom]=ve.useState(_openSolo),[_kbOpen,_setKbOpen]=ve.useState(!1),[_updVer,_setUpdVer]=ve.useState("");
  const _hideMain=_wpOpen&&_inSoloRoom,_soloPaneScroll=ve.useRef(null);
  ve.useLayoutEffect(()=>{if(!_hideMain&&_soloPaneScroll.current!==null){const pane=document.querySelector(".app-main-pane");if(pane){pane.scrollTop=_soloPaneScroll.current;_soloPaneScroll.current=null}}},[_hideMain]);
  ve.useEffect(()=>{
    // Never interrupt playback, a room or a form. Check in the foreground
    // and stage the release for the next open. Keep the user's current origin.
    if(_wpOpen)return;
    let alive=true,busy=false;
    const ctrl=new AbortController();
    const chk=async()=>{
      if(busy||document.visibilityState!=="visible")return;
      busy=true;
      try{
        const r=await fetch("./version.json?check="+Date.now(),{cache:"no-store",signal:ctrl.signal});
        if(!r.ok||r.headers.get("X-Marvel-Build")==="local")return;
        const d=await r.json();
        if(alive&&typeof d?.version==="string"&&d.version!==_APP_VERSION)_setUpdVer(d.version);
      }catch{}finally{busy=false}
    };
    const t=setTimeout(chk,2500),poll=setInterval(chk,120000);
    document.addEventListener("visibilitychange",chk);
    window.addEventListener("online",chk);
    return()=>{alive=false;ctrl.abort();clearTimeout(t);clearInterval(poll);
      document.removeEventListener("visibilitychange",chk);window.removeEventListener("online",chk)};
  },[_wpOpen]);
  ve.useEffect(()=>{
    const onGlobalKey=e=>{
      const t=e.target;
      const inInput=t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.tagName==="SELECT"||t.isContentEditable);
      if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){
        if(!_wpOpen){
          const si=document.querySelector('input[placeholder^="Tìm kiếm tên phim"]');
          if(si){e.preventDefault();si.focus();si.select();si.scrollIntoView({behavior:"smooth",block:"center"})}
        }
        return;
      }
      if(e.key==="Escape"&&_kbOpen){_setKbOpen(!1);return}
      if(inInput||e.ctrlKey||e.metaKey||e.altKey)return;
      if(e.key==="?"){e.preventDefault();_setKbOpen(v=>!v);return}
      if(e.key==="1"){e.preventDefault();_setWpOpen(!1);return}
      if(e.key==="2"){e.preventDefault();_setWpOpen(!0);return}
      if(!_wpOpen){
        if(e.key==="/"){
          const si=document.querySelector('input[placeholder^="Tìm kiếm tên phim"]');
          if(si){e.preventDefault();si.focus();si.scrollIntoView({behavior:"smooth",block:"center"})}
        }else if(e.key==="f"||e.key==="F"){
          e.preventDefault();
          try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}catch{}
        }
      }
    };
    window.addEventListener("keydown",onGlobalKey);
    return()=>window.removeEventListener("keydown",onGlobalKey);
  },[_wpOpen,_kbOpen]);const{items:_raw,loading:a,error:s,refresh:l}=H_(),{watchedMap:c,toggleWatched:h,saveDetails:d}=l1(_gUser),[_del,_setDel]=ve.useState(()=>{try{const _x=JSON.parse(localStorage.getItem("marvel_tracker_deleted_v1")||"[]");return Array.isArray(_x)?_x:[]}catch{return[]}}),[_cus,_setCus]=ve.useState(()=>{try{const _x=JSON.parse(localStorage.getItem("marvel_tracker_custom_v1")||"[]");return Array.isArray(_x)?_x:[]}catch{return[]}}),[_earthOv,_setEarthOv]=ve.useState(()=>_loadEarthOverrides()),[_addOpen,_setAddOpen]=ve.useState(!1),r=ve.useMemo(()=>{const _m=new Map();for(const _i of _raw)_m.set(_i.key,_i);for(const _i of _cus){const _st=my(_i.releaseDate);_m.set(_i.key,{..._i,..._st})}return[..._m.values()].filter(_i=>!_del.includes(_i.key)).map(_i=>({..._i,earthInfo:_resolveItemEarth(_i,_earthOv)}))},[_raw,_cus,_del,_earthOv]),_exKeys=ve.useMemo(()=>new Set(r.map(_i=>_i.key)),[r]),_onSaveEarth=(k,earthObj)=>{const norm=_normEarthObj(earthObj);_setEarthOv(prev=>{const next={...prev,[k]:norm};try{localStorage.setItem(_EARTH_STORAGE_KEY,JSON.stringify(next))}catch{}return next})},_onAdd=_it=>{const _nx=[..._cus.filter(_x=>_x.key!==_it.key),_it];_setCus(_nx);try{localStorage.setItem("marvel_tracker_custom_v1",JSON.stringify(_nx))}catch{}if(_del.includes(_it.key)){const _nd=_del.filter(_k=>_k!==_it.key);_setDel(_nd);try{localStorage.setItem("marvel_tracker_deleted_v1",JSON.stringify(_nd))}catch{}}},_onDel=_it=>{if(!window.confirm(`Xóa "${_it.originalTitle}" khỏi danh sách của bạn?`))return;const _nx=[...new Set([..._del,_it.key])];_setDel(_nx);try{localStorage.setItem("marvel_tracker_deleted_v1",JSON.stringify(_nx))}catch{}D(null)},_onRestore=()=>{_setDel([]);try{localStorage.removeItem("marvel_tracker_deleted_v1")}catch{}},[g,v]=ve.useState(""),[m,p]=ve.useState("all"),[b,w]=ve.useState("all"),[_pf,_spf]=ve.useState("all"),[_ef,_sef]=ve.useState("all"),[T,j]=ve.useState("release_asc"),[U,D]=ve.useState(null),_earthMeta=ve.useMemo(()=>{const counts=new Map();let multiCount=0,unkCount=0;for(const it of r){const ei=it.earthInfo||{primary:null,secondary:[],multiverse:!1};const codes=_getItemEarthCodes(ei);if(codes.length===0)unkCount++;for(const code of codes){if(!counts.has(code))counts.set(code,new Set());counts.get(code).add(it.key)}if(ei.multiverse)multiCount++}const earthList=[...counts.entries()].map(([code,set])=>({value:code,label:code,count:set.size})).filter(x=>x.count>0).sort((x,y)=>y.count-x.count||x.value.localeCompare(y.value));const opts=[{value:"all",label:"Tất cả Earth",count:r.length},...earthList];if(multiCount>0)opts.push({value:"__multiverse__",label:"Đa vũ trụ",count:multiCount});if(unkCount>0)opts.push({value:"__unknown__",label:"Chưa xác định",count:unkCount});return{opts,knownEarths:earthList.map(x=>x.value),validSet:new Set(opts.map(x=>x.value))}},[r]);ve.useEffect(()=>{if(_ef!=="all"&&!_earthMeta.validSet.has(_ef))_sef("all")},[_ef,_earthMeta]);const _pp=ve.useMemo(()=>{if(_pf==="all")return null;const _list=r.filter(F=>_getPhase(F)===_pf&&F.status==="released");return{watched:_list.filter(F=>Boolean(c[F.key]?.is_watched)).length,released:_list.length}},[r,c,_pf]),L=ve.useMemo(()=>{const H=gh(g.trim()),Te=[...r.filter(F=>{var se;if(m!=="all"&&F.mediaType!==m)return!1;if(_pf!=="all"&&_getPhase(F)!==_pf)return!1;if(_ef!=="all"){const ei=F.earthInfo||{primary:null,secondary:[],multiverse:!1};const codes=_getItemEarthCodes(ei);if(_ef==="__multiverse__"){if(!ei.multiverse)return!1}else if(_ef==="__unknown__"){if(codes.length>0)return!1}else{if(!codes.includes(_ef))return!1}}const $=!!((se=c[F.key])!=null&&se.is_watched);if(b==="watched"&&!$||b==="unwatched"&&($||F.status==="upcoming")||b==="upcoming"&&F.status!=="upcoming")return!1;if(H){const Me=gh(F.title).includes(H),ot=gh(F.originalTitle).includes(H);if(!Me&&!ot)return!1}return!0})];return Te.sort((F,$)=>{if(T==="timeline_asc"){const _ta=_getTimelineRank(F),_tb=_getTimelineRank($);if(_ta!==_tb)return _ta-_tb;return(F.releaseDate??"9999-12-31").localeCompare($.releaseDate??"9999-12-31")}const se=F.releaseDate??"9999-12-31",Me=$.releaseDate??"9999-12-31";if(T==="release_asc")return se.localeCompare(Me);const ot=F.releaseDate??"0000-01-01";return($.releaseDate??"0000-01-01").localeCompare(ot)}),Te},[r,c,g,m,b,_pf,_ef,T]),I=()=>{v(""),p("all"),w("all"),_spf("all"),_sef("all"),j("release_asc")},_activeU=U?(r.find(x=>x.key===U.key)||U):null;return C.jsxs("div",{className:"app-shell text-zinc-100",children:[!_hideMain&&C.jsxs("aside",{className:"app-rail",children:[C.jsx("img",{className:"app-rail-brand mb-3 h-11 w-11 rounded-xl object-contain shadow-lg shadow-[#e62429]/30",src:"./favicon.svg?v=20261218hall12",alt:"Marvel",draggable:false}),C.jsxs("button",{type:"button",onClick:()=>_setWpOpen(!1),className:`app-rail-btn ${!_wpOpen?"active":""}`,title:"Thư viện phim MCU",children:[C.jsx("span",{style:{fontSize:"1.2rem"},children:"🎬"}),C.jsx("span",{children:"Phim"})]}),C.jsxs("button",{type:"button",onClick:()=>_setWpOpen(!0),className:`app-rail-btn ${_wpOpen?"active":""}`,title:"Rạp chiếu 3D (Marvel & T1)",children:[C.jsx("span",{style:{fontSize:"1.2rem"},children:"🎭"}),C.jsx("span",{children:"Rạp 3D"})]}),C.jsxs("button",{type:"button",onClick:()=>_setAddOpen(!0),className:"app-rail-btn",title:"Thêm phim mới",children:[C.jsx("span",{style:{fontSize:"1.2rem"},children:"➕"}),C.jsx("span",{children:"Thêm"})]}),C.jsxs("button",{type:"button",onClick:()=>_setAuthOpen(!0),className:"app-rail-btn",style:_gUser?{background:"rgba(16,185,129,0.2)",border:"1px solid rgba(52,211,153,0.5)",color:"#34d399"}:undefined,title:_gUser?"Đã đăng nhập Google (Đang đồng bộ Cloud)":"Đăng nhập bằng Google",children:[C.jsx("span",{style:{fontSize:"1.05rem",fontWeight:900,color:_gUser?"#34d399":"#fff"},children:_gUser?"✓G":"G"}),C.jsx("span",{style:_gUser?{color:"#34d399",fontWeight:800}:undefined,children:_gUser?"Đã sync":"Google"})]}),C.jsxs("button",{type:"button",onClick:()=>_setKbOpen(!0),className:"app-rail-btn mt-auto",title:"Phím tắt nhanh Desktop (?)",children:[C.jsx("span",{style:{fontSize:"1.05rem"},children:"⌨️"}),C.jsx("span",{children:"Phím"})]}),C.jsxs("button",{type:"button",onClick:()=>{try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}catch{}},className:"app-rail-btn",title:"Bật / Tắt Toàn màn hình (F11)",children:[C.jsx("span",{style:{fontSize:"1.1rem"},children:"⛶"}),C.jsx("span",{children:"Full"})]}),C.jsxs("button",{type:"button",onClick:()=>{try{window.close()}catch{}},className:"app-rail-btn",title:"Đóng ứng dụng (Alt+F4)",children:[C.jsx("span",{style:{fontSize:"1.1rem"},children:"✕"}),C.jsx("span",{children:"Đóng"})]}),C.jsxs("div",{className:"app-rail-footer flex flex-col items-center gap-1 pb-1 text-[9px] font-semibold text-emerald-400",title:"Tự động lưu trên máy",children:[C.jsx("span",{className:"h-2 w-2 rounded-full bg-emerald-400 shadow"}),C.jsx("span",{children:"Đã lưu"})]})]}),!_hideMain&&C.jsx("div",{className:"app-main-pane",children:C.jsxs("main",{className:"mx-auto flex max-w-7xl flex-col gap-5 px-4 py-5 sm:px-6",children:[C.jsx(u1,{items:r,watchedMap:c,loading:a}),C.jsx(d1,{searchQuery:g,onSearchChange:v,mediaFilter:m,onMediaFilterChange:p,statusFilter:b,onStatusFilterChange:w,phaseFilter:_pf,onPhaseFilterChange:_spf,phaseProgress:_pp,earthFilter:_ef,onEarthFilterChange:_sef,earthOptions:_earthMeta.opts,sortBy:T,onSortChange:j,resultCount:L.length}),_del.length>0&&C.jsxs("div",{className:"flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#1a1d24]/70 px-4 py-2.5 text-xs text-zinc-400",children:[C.jsxs("span",{children:["Đã xóa ",C.jsx("strong",{className:"text-zinc-200",children:_del.length})," phim khỏi danh sách"]}),C.jsxs("button",{type:"button",onClick:_onRestore,className:"inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#0f1014] px-3 py-1.5 font-semibold text-zinc-200 transition hover:border-[#e62429] hover:text-white",children:[C.jsx(m_,{className:"h-3.5 w-3.5"}),"Khôi phục tất cả"]})]}),a?C.jsx(v1,{}):s?C.jsxs("div",{className:"flex flex-col items-center justify-center rounded-2xl border border-red-500/25 bg-[#1a1d24] px-6 py-14 text-center",children:[C.jsx("div",{className:"flex h-14 w-14 items-center justify-center rounded-2xl bg-red-500/15 text-[#e62429]",children:C.jsx(S_,{className:"h-7 w-7"})}),C.jsx("h3",{className:"mt-4 text-lg font-bold text-white",children:"Không thể tải dữ liệu"}),C.jsx("p",{className:"mt-2 max-w-md text-sm text-zinc-400",children:s}),C.jsxs("button",{type:"button",onClick:l,className:"mt-5 inline-flex items-center gap-2 rounded-xl bg-[#e62429] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#ff2f35]",children:[C.jsx(g_,{className:"h-4 w-4"}),"Thử tải lại"]})]}):L.length===0?C.jsxs("div",{className:"flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#1a1d24] px-6 py-16 text-center",children:[C.jsx(os,{className:"h-12 w-12 text-zinc-600"}),C.jsx("h3",{className:"mt-4 text-base font-bold text-white",children:"Không tìm thấy phim phù hợp"}),C.jsx("p",{className:"mt-1 text-sm text-zinc-400",children:"Thử đổi từ khóa tìm kiếm hoặc điều chỉnh bộ lọc loại phim / trạng thái / Earth."}),C.jsxs("button",{type:"button",onClick:I,className:"mt-5 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#0f1014] px-4 py-2 text-xs font-semibold text-zinc-200 transition hover:border-[#e62429] hover:text-white",children:[C.jsx(m_,{className:"h-3.5 w-3.5"}),"Đặt lại bộ lọc"]})]}):C.jsx("section",{className:"grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5",children:L.map(H=>C.jsx(f1,{item:H,record:c[H.key],onSelect:D,onToggleWatched:h,onSelectEarth:_sef},H.key))})]})}),C.jsx(g1,{item:_activeU,record:_activeU?c[_activeU.key]:void 0,onClose:()=>D(null),onSave:d,onDelete:_onDel,allItems:r,watchedMap:c,onJump:it=>D(it),onSaveEarth:_onSaveEarth,onFilterEarth:_sef,knownEarths:_earthMeta.knownEarths}),C.jsx(_AddModal,{open:_addOpen,onClose:()=>_setAddOpen(!1),onAdd:_onAdd,existingKeys:_exKeys,knownEarths:_earthMeta.knownEarths}),C.jsx(_WatchPartyModal,{open:_wpOpen,onClose:()=>_setWpOpen(!1),initialRoom:_initRoom,initialHost:_initHost,direct:_openSolo,initialTheme:_openSolo?"marvel":_initTheme,accountName:_acc?_acc.name:"",onCinemaStateChange:st=>{_setInT1Room(Boolean(st.open&&st.step==="room"&&st.theme==="t1"));const solo=Boolean(st.open&&(st.step==="solo"||st.step==="room")&&st.theme==="marvel");if(solo&&!_inSoloRoom){_soloPaneScroll.current=document.querySelector(".app-main-pane")?.scrollTop??0}_setInSoloRoom(solo)}}),C.jsx(_GoogleAuthModal,{open:_authOpen,onClose:()=>_setAuthOpen(!1),user:_gUser,extErr:_gAuthErr}),C.jsx(_ShortcutsModal,{open:_kbOpen,onClose:()=>_setKbOpen(!1)}),C.jsx(_JarvisChatbox,{items:r,inCinema:_wpOpen,disabled:_wpOpen&&_inT1Room,authUser:_gUser,onRequireAuth:()=>_setAuthOpen(!0)}),_updVer&&!_wpOpen&&C.jsxs("div",{style:{position:"fixed",right:"16px",bottom:"16px",zIndex:95,background:"rgba(17,18,24,0.96)",border:"1px solid rgba(228,0,43,0.55)",boxShadow:"0 12px 32px rgba(0,0,0,0.75)"},className:"flex items-center gap-3 rounded-xl px-4 py-2.5 text-xs text-white backdrop-blur-md",children:[C.jsxs("span",{children:["🔄 Đã có bản cập nhật mới (",C.jsx("strong",{className:"text-amber-300",children:_updVer}),")"]}),C.jsx("button",{type:"button",onClick:()=>window.location.reload(),style:{background:"#E4002B"},className:"rounded-lg px-3 py-1 font-bold text-white hover:opacity-90",children:"Cập nhật"}),C.jsx("button",{type:"button",onClick:()=>_setUpdVer(""),className:"text-zinc-400 hover:text-white",children:"✕"})]})]})}Zb.createRoot(document.getElementById("root")).render(C.jsx(ve.StrictMode,{children:C.jsx(m1,{})}));
