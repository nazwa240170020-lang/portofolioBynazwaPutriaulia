import { useState, useEffect, useRef } from "react";
import CircularGallery from "@/Components/CircularGallery";
import LiquidEther from "@/Components/LiquidEther";
import LogoLoop from "@/Components/LogoLoop";
import Plasma from "@/Components/Plasma";



// ─── CSS injected via style tag ───────────────────────────────────────────────
const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&display=swap');
  @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap');
  @import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css');
} from "react-icons/si";

  * { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --color-dark: #5d3142;
    --color-pink: #f9a8d4;
    --color-rose: #e11d48;
    --color-bgn: rgba(255,255,255,0.7);
  }

  body {
    font-family: 'Cinzel', serif;
    background-image: url('img/WhatsApp Image 2026-05-16 at 13.21.24.jpeg');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    background-attachment: fixed;
    min-height: 100vh;
  }

  @keyframes musicWave {
  0% {
    transform: scaleY(0.4);
    opacity: 0.5;
  }

  50% {
    transform: scaleY(1);
    opacity: 1;
  }

  100% {
    transform: scaleY(0.4);
    opacity: 0.5;
  }
}

@keyframes musicWave {
  0%, 100% {
    transform: scaleY(0.5);
  }

  50% {
    transform: scaleY(1.2);
  }
}

  @keyframes marqueeCurve {
  from {
    transform: translateX(0);
  }

  to {
    transform: translateX(-25%);
  }
}

.desktop-menu {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.nav-pill {
  font-family: 'Great Vibes', cursive;
  background: #5d3142;
  color: #f9a8d4;
  padding: 10px 20px;
  border-radius: 999px;
  text-decoration: none;
  transition: 0.3s;
  box-shadow: 0 6px 18px rgba(0,0,0,0.12);
  font-size: 1.2rem;
}

.nav-pill:hover {
  background: #ec4899;
  color: white;
  transform: scale(1.05);
}

.hamburger-btn {
  display: none;
  background: none;
  border: none;
  font-size: 2rem;
  color: #5d3142;
  cursor: pointer;
}

@media (max-width: 1024px) {
  .desktop-menu {
    display: none;
  }

  .hamburger-btn {
    display: block;
  }
}

  .font-aesthetic { font-family: 'Great Vibes', cursive; }
  .font-cantik    { font-family: 'Great Vibes', cursive; }

  /* ── Loader ── */
  #loader {
    position: fixed; inset: 0; z-index: 9999;
    display: flex; align-items: center; justify-content: center;
    background-image: url('img/WhatsApp Image 2026-05-15 at 22.32.25.jpeg');
    background-size: cover; background-position: center;
    transition: opacity .7s;
  }
  #loader.hidden { opacity: 0; pointer-events: none; }

  /* ── Animations ── */
  @keyframes spin-slow    { from { transform: rotate(0deg); }   to { transform: rotate(360deg); } }
  @keyframes spin-reverse { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
  @keyframes float        { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
  @keyframes float-slow   { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
  @keyframes float-delay  { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
  @keyframes orbit1       { from { transform: rotate(0deg) translateX(140px); } to { transform: rotate(360deg) translateX(140px); } }
  @keyframes orbit2       { from { transform: rotate(180deg) translateX(120px); } to { transform: rotate(540deg) translateX(120px); } }
  @keyframes aurora       { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(40px,30px) scale(1.1); } }
  @keyframes aurora-delay { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(-30px,-20px) scale(1.08); } }
  @keyframes shine        { 0% { left: -120%; } 100% { left: 200%; } }
  @keyframes wave         { 0%,100% { height: 6px; } 50% { height: 22px; } }
  @keyframes sakura-fall  { 0% { transform: translateY(-20px) rotate(0deg); opacity: 1; } 100% { transform: translateY(100vh) rotate(720deg); opacity: 0; } }
  @keyframes swing        { 0%,100% { transform: rotate(-6deg); } 50% { transform: rotate(6deg); } }
  @keyframes typing-blink { 0%,100% { border-color: transparent; } 50% { border-color: #e11d48; } }

  .animate-spin-slow    { animation: spin-slow    8s linear infinite; }
  .animate-spin-reverse { animation: spin-reverse 10s linear infinite; }
  .animate-float        { animation: float        3s ease-in-out infinite; }
  .animate-float-slow   { animation: float-slow   4s ease-in-out infinite; }
  .animate-float-delay  { animation: float-delay  5s ease-in-out infinite 1s; }
  .animate-orbit1       { animation: orbit1 6s linear infinite; }
  .animate-orbit2       { animation: orbit2 8s linear infinite; }
  .animate-aurora       { animation: aurora       6s ease-in-out infinite; }
  .animate-aurora-delay { animation: aurora-delay 8s ease-in-out infinite 2s; }
  .animate-shine        { animation: shine 4s ease-in-out infinite 2s; }

  /* Card swing */
  .card-swing { animation: swing 6s ease-in-out infinite; transform-origin: top center; }

  /* Profile glow */
  .profile-glow {
    box-shadow: 0 0 40px rgba(255,182,193,0.7), 0 0 80px rgba(255,182,193,0.3);
  }

  /* Wave bars */
  .wave-bar {
    display: inline-block; width: 4px; border-radius: 4px;
    background: linear-gradient(to top, #f9a8d4, #fff);
    animation: wave 1s ease-in-out infinite;
  }
  .wave-bar:nth-child(1) { animation-delay: 0.0s; }
  .wave-bar:nth-child(2) { animation-delay: 0.15s; }
  .wave-bar:nth-child(3) { animation-delay: 0.30s; }
  .wave-bar:nth-child(4) { animation-delay: 0.45s; }
  .wave-bar:nth-child(5) { animation-delay: 0.60s; }
  .wave-bar:nth-child(6) { animation-delay: 0.75s; }
  .wave-bar:nth-child(7) { animation-delay: 0.90s; }

  /* Sakura emoji */
  .sakura {
    position: absolute; top: -30px;
    animation: sakura-fall 6s linear forwards;
    font-size: 20px; pointer-events: none;
  }

  /* Sparkle */
  .sparkle { position: absolute; color: #f9a8d4; font-size: 1.5rem; animation: float 4s ease-in-out infinite; }
  .sparkle1 { top: 10%; left: 5%; }
  .sparkle2 { top: 40%; right: 8%; animation-delay: 1s; }
  .sparkle3 { bottom: 15%; left: 30%; animation-delay: 2s; }

  /* Gold animated border shimmer */
  .gold-animated {
    position: absolute; inset: 0; border-radius: inherit;
    background: linear-gradient(135deg, rgba(255,215,0,0.08), rgba(255,182,193,0.05), transparent);
    pointer-events: none;
  }

  /* About card */
  .about-card {
    background: rgba(255,255,255,0.7);
    border: 1px solid #f9a8d4;
    border-radius: 1.5rem;
    box-shadow: 0 20px 60px rgba(255,105,180,0.65);
  }

  /* Contact card */
  .contact-card {
    background: rgba(255,255,255,0.7);
    border: 1px solid #f9a8d4;
    border-radius: 1.5rem;
    box-shadow: 0 20px 60px rgba(255,105,180,0.65);
  }

  /* Typing cursor */
  .typing-cursor { border-right: 2px solid #e11d48; padding-right: 4px; animation: typing-blink 1s infinite; }

  /* Curved text */
  .curved-top { position: absolute; top: 0; left: 0; width: 100%; z-index: 5; }
  .curved-svg { width: 100%; }
  .curved-text { font-family: 'Great Vibes', cursive; font-size: 36px; fill: url(#pinkGradient); }

  /* Floating lines */
  .floating-lines { position: absolute; width: 100%; height: 100%; top: 0; left: 0; overflow: hidden; }
  .floating-lines span {
    position: absolute; width: 1px; height: 60%;
    background: linear-gradient(to bottom, transparent, rgba(255,182,193,0.4), transparent);
    animation: float-slow 4s ease-in-out infinite;
  }
  .floating-lines span:nth-child(1) { left: 20%; animation-delay: 0s; }
  .floating-lines span:nth-child(2) { left: 40%; animation-delay: 0.5s; }
  .floating-lines span:nth-child(3) { left: 60%; animation-delay: 1s; }
  .floating-lines span:nth-child(4) { left: 80%; animation-delay: 1.5s; }
  .floating-lines span:nth-child(5) { left: 10%; animation-delay: 2s; }

  /* Aurora lines */
  .aurora-lines { position: absolute; inset: 0; overflow: hidden; }
  .aurora-lines .line {
    position: absolute; height: 2px; width: 60%;
    background: linear-gradient(to right, transparent, rgba(255,182,193,0.5), transparent);
    border-radius: 100px;
  }
  .aurora-lines .line1 { top: 30%; left: -10%; animation: shine 5s ease-in-out infinite; }
  .aurora-lines .line2 { top: 50%; left: -20%; animation: shine 7s ease-in-out infinite 1s; }
  .aurora-lines .line3 { top: 70%; left: 0%;   animation: shine 6s ease-in-out infinite 2s; }

  /* Loader bar */
  #loading-bar { transition: width 0.03s linear; }

  /* Scrollbar */
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-thumb { background: #f9a8d4; border-radius: 3px; }

  /* Bg glow blob */
  .bg-glow { background: radial-gradient(circle, rgba(255,182,193,0.5), transparent 70%); }

  /* Navbar pill */
  .nav-pill {
    font-family: 'Great Vibes', cursive;
    background: #5d3142; color: #f9a8d4;
    padding: 0.5rem 1.25rem; border-radius: 9999px;
    box-shadow: 0 4px 15px rgba(93,49,66,0.2);
    transition: all .3s; text-decoration: none; font-size: 1rem;
  }
  .nav-pill:hover { background: #e11d48; color: white; transform: scale(1.05); }

  /* Social button */
  .social-btn {
    width: 3.5rem; height: 3.5rem; border-radius: 9999px;
    background: #5d3142; color: #f9a8d4;
    display: flex; align-items: center; justify-content: center;
    font-size: 1.5rem; transition: all .3s; text-decoration: none;
  }
  .social-btn:hover { background: #e11d48; transform: scale(1.1); }

  /* Project card */
  .project-card {
    background: rgba(255,255,255,0.5); backdrop-filter: blur(20px);
    border-radius: 1.75rem; border: 1px solid rgba(255,255,255,0.4);
    box-shadow: 0 25px 50px rgba(0,0,0,0.1); overflow: hidden;
    transition: transform .5s;
  }
  .project-card:hover { transform: scale(1.05); }
  .project-card-glow {
    position: absolute; inset: 0; background: rgba(249,168,212,0.1);
    opacity: 0; transition: opacity .5s;
  }
  .project-card:hover .project-card-glow { opacity: 1; }

  /* Certificate card */
  .cert-card {
    background: #f8f1e7; border: 4px solid #d6b36a;
    border-radius: 2.5rem; box-shadow: 0 25px 50px rgba(0,0,0,0.1);
    transition: transform .5s; overflow: hidden;
  }
  .cert-card:hover { transform: scale(1.05); }
  .cert-bar-top {
    position: absolute; top: 0; left: 50%; transform: translateX(-50%);
    width: 88%; height: 28px; background: #e7d3b8; border-radius: 0 0 40px 40px;
  }
  .cert-bar-bot {
    position: absolute; bottom: 0; left: 50%; transform: translateX(-50%);
    width: 88%; height: 28px; background: #e7d3b8; border-radius: 40px 40px 0 0;
  }

  /* Activities board */
  .activities-board {
    background: rgba(248,222,222,0.7); backdrop-filter: blur(20px);
    border: 1px solid rgba(255,255,255,0.4); border-radius: 2.75rem;
    box-shadow: 0 25px 50px rgba(0,0,0,0.1);
  }

  /* Activity card */
  .activity-card {
    background: #fff3f3; border: 4px solid #f2c5c5;
    border-radius: 2rem; box-shadow: 0 25px 50px rgba(0,0,0,0.08);
    position: relative; overflow: hidden;
  }

  /* Closing rainbow border */
  @keyframes rainbow-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  .rainbow-border {
    animation: rainbow-spin 6s linear infinite;
    background: conic-gradient(from 0deg, #ffd6e7, #ffc9a9, #fff1b8, #d4ffd6, #cfe8ff, #e5d4ff, #ffd6e7);
  }

  /* Mobile menu */
  #mobile-menu { display: none; }
  #mobile-menu.open { display: block; }


  const techLogos = [
  { node: <SiReact color="#61DAFB" />, title: "React" },
  { node: <SiNextdotjs color="#fff" />, title: "Next.js" },
  { node: <SiTailwindcss color="#38BDF8" />, title: "Tailwind" },
  { node: <SiLaravel color="#FF2D20" />, title: "Laravel" },
];

/* ================= GOLD MAGIC EFFECT ================= */

@keyframes goldGlow {
  0% {
    box-shadow:
      0 0 20px rgba(255,215,0,0.4),
      0 0 40px rgba(255,215,0,0.5),
      0 0 60px rgba(255,215,0,0.6);
  }

  50% {
    box-shadow:
      0 0 35px rgba(255,215,0,0.8),
      0 0 70px rgba(255,215,0,0.9),
      0 0 110px rgba(255,215,0,1);
  }

  100% {
    box-shadow:
      0 0 20px rgba(255,215,0,0.4),
      0 0 40px rgba(255,215,0,0.5),
      0 0 60px rgba(255,215,0,0.6);
  }
}

@keyframes shineMove {
  0% {
    transform: translateX(-150%) rotate(25deg);
  }

  100% {
    transform: translateX(250%) rotate(25deg);
  }
}

.gold-animated {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  border: 8px solid rgba(255,215,0,0.85);
  animation: goldGlow 3s ease-in-out infinite;
  overflow: hidden;
}

.gold-animated::before {
  content: "";
  position: absolute;
  top: -40%;
  left: -60%;
  width: 40%;
  height: 180%;
  background: rgba(255,255,255,0.45);
  filter: blur(12px);
  transform: rotate(25deg);
  animation: shineMove 4s linear infinite;
}

.typing-cursor::after{
    content: "|";
    animation: blink 0.8s infinite;
}

@keyframes blink{
    50%{
        opacity: 0;
    }
}

.profile-glow {
    animation: rainbowGlow 5s linear infinite,
               floating 3s ease-in-out infinite;
               
    border-radius: 9999px;
}

@keyframes rainbowGlow {

    0% {
        box-shadow:
        0 0 25px #ff0080,
        0 0 50px #ff0080;
    }

    25% {
        box-shadow:
        0 0 25px #00ffee,
        0 0 50px #00ffee;
    }

    50% {
        box-shadow:
        0 0 25px #00ff66,
        0 0 50px #00ff66;
    }

    75% {
        box-shadow:
        0 0 25px #ffee00,
        0 0 50px #ffee00;
    }

    100% {
        box-shadow:
        0 0 25px #ff0080,
        0 0 50px #ff0080;
    }
}

@keyframes floatGlow {

  0%,100%{
    transform:
      translateY(0px)
      translateX(0px);
  }

  50%{
    transform:
      translateY(12px)
      translateX(-10px);
  }
}

@keyframes floating {

    0% {
        transform: translateY(0px);
    }

    50% {
        transform: translateY(-10px);
    }

    100% {
        transform: translateY(0px);
    }
}

.profile-glow {
    transform-origin: top center;
    animation:
        rainbowGlow 5s linear infinite,
        floating 3s ease-in-out infinite,
        swing 4s ease-in-out infinite;
}

@keyframes swing {
    0% {
        transform: rotate(0deg);
    }

    25% {
        transform: rotate(2deg);
    }

    50% {
        transform: rotate(-2deg);
    }

    75% {
        transform: rotate(1deg);
    }

    100% {
        transform: rotate(0deg);
    }
}


.card-swing {
    transform-origin: top center;

    animation:
        swingCard 5s ease-in-out infinite,
        floatCard 4s ease-in-out infinite;
}

/* Goyang kiri kanan */
@keyframes swingCard {

    0%,100% {
        transform: rotate(0deg);
    }

    25% {
        transform: rotate(2deg);
    }

    50% {
        transform: rotate(-2deg);
    }

    75% {
        transform: rotate(1deg);
    }
}

/* Melayang halus */
@keyframes floatCard {

    0%,100% {
        translate: 0 0;
    }

    50% {
        translate: 0 -10px;
    }
}

.about-card{
    position:relative;
    transition:all .4s ease;
}

.about-card:hover{
    transform:
        translateY(-10px)
        scale(1.02);

    box-shadow:
        0 0 40px rgba(255,182,193,.35);
}

.about-card::before{
    content:"";
    position:absolute;
    inset:-1px;
    border-radius:28px;

    background:linear-gradient(
        130deg,
        #ffd6e7,
        #ffcba4,
        #ffe7f2
    );

    z-index:-1;
    opacity:.7;
}

.sparkle{
    position:absolute;
    color:#ffd6e7;
    animation: floatSparkle 4s ease-in-out infinite;
    opacity:.8;
}

.sparkle1{
    top:20%;
    left:10%;
    font-size:22px;
}

.sparkle2{
    top:60%;
    right:15%;
    font-size:18px;
}

.sparkle3{
    bottom:20%;
    left:50%;
    font-size:20px;
}

`;



     

// ─── Image helper (maps asset() calls to relative paths) ─────────────────────
const img = (path) => path; // In real Laravel, use asset(). Here keep as-is.

// ─── Loader Component ─────────────────────────────────────────────────────────
function Loader({ done }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count >= 100) return;
    const t = setTimeout(() => setCount((c) => c + 1), 30);
    return () => clearTimeout(t);
  }, [count]);

  useEffect(() => {

  const style = document.createElement("style");

  style.innerHTML = `

    @keyframes float {
      0%,100%{
        transform: translateY(0px) translateX(0px);
      }

      50%{
        transform: translateY(-25px) translateX(25px);
      }
    }

    @keyframes float2 {
      0%,100%{
        transform: translateY(0px) translateX(0px);
      }

      50%{
        transform: translateY(25px) translateX(-25px);
      }
    }

  `;

  document.head.appendChild(style);

  return () => {
    document.head.removeChild(style);
  };

}, []);

  return (
    <div
      id="loader"
      className={count >= 100 ? "hidden" : ""}
      style={{
        position: "fixed", inset: 0, zIndex: 9999,
        display: "flex", alignItems: "center", justifyContent: "center",
        backgroundImage: "url('img/WhatsApp Image 2026-05-15 at 22.32.25.jpeg')",
        backgroundSize: "cover", backgroundPosition: "center",
        transition: "opacity .7s",
        opacity: count >= 100 ? 0 : 1,
        pointerEvents: count >= 100 ? "none" : "all",
      }}
    >

{/* DREAMY LIGHT EFFECT */}
<div
  style={{
    position: "absolute",
    inset: 0,
    overflow: "hidden",
    pointerEvents: "none",
    zIndex: 3,
  }}
>

  {/* PURPLE DREAM */}
  <div
    style={{
      position: "absolute",

      width: "700px",
      height: "700px",

      borderRadius: "9999px",

      background:
        "radial-gradient(circle, rgba(139,92,246,0.55) 0%, rgba(168,85,247,0.35) 35%, rgba(192,132,252,0.15) 55%, transparent 75%)",

      left: "-180px",
      bottom: "-180px",

      filter: "blur(60px)",

      opacity: 1,

      animation: "float 8s ease-in-out infinite",
    }}
  />

  {/* PINK PURPLE CENTER */}
  <div
    style={{
      position: "absolute",

      width: "550px",
      height: "550px",

      borderRadius: "9999px",

      background:
        "radial-gradient(circle, rgba(236,72,153,0.45) 0%, rgba(192,132,252,0.25) 40%, transparent 72%)",

      top: "18%",
      left: "32%",

      filter: "blur(50px)",

      opacity: 0.9,

      animation: "float2 10s ease-in-out infinite",
    }}
  />

  {/* SIDE LIGHT */}
  <div
    style={{
      position: "absolute",

      width: "350px",
      height: "350px",

      borderRadius: "9999px",

      background:
        "radial-gradient(circle, rgba(255,255,255,0.22) 0%, transparent 70%)",

      right: "5%",
      top: "10%",

      filter: "blur(45px)",
    }}
  />

</div>
      {/* Floating lines */}
      <div className="floating-lines">
        <span /><span /><span /><span /><span />
      </div>

      {/* Aurora lines */}
      <div className="aurora-lines">
        <div className="line line1" /><div className="line line2" /><div className="line line3" />
      </div>

      {/* Magic rings */}
      <div style={{ position:"absolute", width:500, height:500, borderRadius:"50%", border:"1px solid rgba(255,182,193,0.3)" }} className="animate-spin-slow" />
      <div style={{ position:"absolute", width:420, height:420, borderRadius:"50%", border:"1px solid rgba(255,105,180,0.65)", filter:"blur(1px)" }} className="animate-spin-reverse" />
      <div style={{ position:"absolute", width:550, height:550, borderRadius:"50%", border:"1px solid rgba(255,182,193,0.1)", filter:"blur(4px)" }} />

      {/* Sakura emojis */}
      {[...Array(5)].map((_, i) => (
        <div key={i} className="sakura" style={{ left: `${15 + i * 17}%`, animationDelay: `${i * 0.3}s` }}>💮</div>
      ))}

      {/* Card */}
      <div style={{
        position:"relative", width:340, aspectRatio:"4/5", overflow:"hidden",
        borderRadius:30, boxShadow:"0 40px 80px rgba(0,0,0,0.3)", zIndex:10,
      }}>
        {/* Plasma Background */}
<div
  style={{
    position: "absolute",
    inset: 0,
    zIndex: 0,
    borderRadius: "30px",
    overflow: "hidden",
  }}
>
  <Plasma />
</div>

        {/* Orbital ring */}
        <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center" }}>
          <div style={{ width:"120%", height:"120%", borderRadius:"50%", border:"1px solid rgba(255,182,193,0.3)" }} className="animate-spin-slow" />
        </div>

        {/* Plasma glow */}
        <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center" }}>
          <div style={{ width:"130%", height:"130%", borderRadius:"50%", filter:"blur(8px)", border:"1px solid rgba(255,182,193,0.4)", boxShadow:"0 0 40px rgba(255,182,193,0.6)" }} className="animate-pulse" />
        </div>

        {/* Glass reflection */}
        <div style={{ position:"absolute", top:0, left:"-40%", width:"60%", height:"100%", background:"rgba(255,255,255,0.1)", transform:"rotate(12deg)", filter:"blur(20px)", zIndex:20 }} />

        {/* Image */}
        <img
          src="img/WhatsApp_Image_2026-05-15_at_22.57.08-removebg-preview.png"
          style={{ position:"absolute", inset:8, width:"calc(100% - 16px)", height:"calc(100% - 16px)", objectFit:"cover", borderRadius:42, zIndex:10, filter:"drop-shadow(0 0 30px rgba(255,182,193,0.6))" }}
          alt="Loader"
        />

        {/* Gradient */}
        <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top,rgba(236,72,153,0.1),transparent,rgba(255,255,255,0.05))", zIndex:10 }} />

        {/* Inner gold ring */}
        <div style={{ position:"absolute", width:360, height:360, borderRadius:"50%", border:"1px solid rgba(255,215,0,0.3)", boxShadow:"0 0 25px rgba(255,215,0,0.3)" }} className="animate-spin-reverse" />

        {/* Content */}
        <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"flex-end", paddingBottom:40, textAlign:"center", zIndex:20 }}>
          <div style={{ background:"linear-gradient(to right,#e11d48,#ec4899,#f97316,#eab308)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", fontWeight:"bold", fontSize:"1.25rem" }}>
            {count}%
          </div>
          <div style={{ width:224, height:12, borderRadius:9999, overflow:"hidden", marginTop:12, background:"rgba(0,0,0,0.2)", border:"1px solid rgba(236,72,153,0.4)", backdropFilter:"blur(8px)" }}>
            <div id="loading-bar" style={{ height:"100%", width:`${count}%`, background:"linear-gradient(to right,#a855f7,#ec4899,#f43f5e)", boxShadow:"0 0 30px rgba(236,72,153,1)", transition:"width 0.03s linear" }} />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    "home",
    "about",
    "project",
    "certificate",
    "activities",
    "contact",
  ];

  const labels = [
    "♡ Beranda ♡",
    "♡ About Me ♡",
    "♡ Project ♡",
    "♡ Certificate ♡",
    "♡ Activities ♡",
    "♡ Contact ♡",
  ];

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        zIndex: 999,
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 24px",
        }}
      >
        <div
  style={{
    marginTop: "16px",
    background: "rgba(255,255,255,0.45)",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(249,168,212,0.4)",
    boxShadow: "0 20px 60px rgba(255,182,193,0.15)",
    borderRadius: "28px",
    padding: "16px 24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  }}
>
          {/* Logo */}
          <a
            href="#home"
            style={{
              fontSize: "2rem",
              color: "#5d3142",
              textDecoration: "none",
              fontFamily: "'Great Vibes', cursive",
            }}
          >
            Nazwa
          </a>

          {/* Desktop Menu */}
          <nav className="desktop-menu">
            {links.map((href, i) => (
              <a
                key={href}
                href={`#${href}`}
                className="nav-pill"
              >
                {labels[i]}
              </a>
            ))}
          </nav>

          {/* Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="hamburger-btn"
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          style={{
            position: "absolute",
            top: "95px",
            right: "24px",
            width: "260px",
            zIndex: 999,
          }}
        >
          <div
            style={{
              background: "rgba(255,255,255,0.95)",
              backdropFilter: "blur(20px)",
              borderRadius: "28px",
              padding: "18px",
              boxShadow: "0 25px 50px rgba(0,0,0,0.15)",
              border: "1px solid #f9a8d4",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            {links.map((href, i) => (
              <a
                key={href}
                href={`#${href}`}
                onClick={() => setMobileOpen(false)}
                style={{
                  fontFamily: "'Great Vibes', cursive",
                  color: "#5d3142",
                  textAlign: "center",
                  padding: "14px",
                  borderRadius: "18px",
                  textDecoration: "none",
                  transition: "0.3s",
                  fontSize: "1.3rem",
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = "#f9a8d4";
                  e.target.style.color = "white";
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = "transparent";
                  e.target.style.color = "#5d3142";
                }}
              >
                {labels[i]}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────────────
function Hero() {
  const text =
    "I am a Web Developer and UI Designer who focuses on building modern, interactive, and responsive websites using Laravel, React, Tailwind CSS, and JavaScript. I enjoy creating aesthetic user interfaces with elegant animations while maintaining performance and user experience.";

  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    let index = 0;

    const interval = setInterval(() => {
      setTypedText(text.slice(0, index));
      index++;

      if (index > text.length) {
        clearInterval(interval);
      }
    }, 35);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        paddingTop: "90px",
        paddingBottom: "40px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* CURVED TEXT */}
      <div
  style={{
    position: "absolute",
    top: window.innerWidth < 768 ? "40px" : "-10px",
    left: 0,
    width: "100%",
    zIndex: 1,
    overflow: "hidden",
    pointerEvents: "none",
  }}
>
        <svg
          viewBox="0 0 1200 220"
          style={{
            width: "120%",
            animation: "marqueeCurve 16s linear infinite",
          }}
        >
          <defs>
            <path id="curve" d="M 100 180 Q 600 -20 1100 180" />

            <linearGradient id="pinkGradient">
              <stop offset="0%" stopColor="#fbcfe8" />
              <stop offset="50%" stopColor="#f9a8d4" />
              <stop offset="100%" stopColor="#fdba74" />
            </linearGradient>
          </defs>

          <text
            style={{
              fill: "url(#pinkGradient)",
              fontSize: "38px",
              fontFamily: "'Great Vibes', cursive",
              letterSpacing: "4px",
            }}
          >
            <textPath href="#curve" startOffset="0%">
              ✦ 𝓜𝓮𝓮𝓽 𝓝𝓪𝔃𝘄𝓪 ✦ 𝓜𝓮𝓮𝓽 𝓝𝓪𝔃𝘄𝓪 ✦ 𝓜𝓮𝓮𝓽 𝓝𝓪𝔃𝘄𝓪 ✦
            </textPath>
          </text>
        </svg>
      </div>

      {/* MAIN */}
      <div
        style={{
          width: "100%",
          maxWidth: "1250px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "70px",
          padding: "0 45px",
          flexWrap: "wrap",
          position: "relative",
          zIndex: 10,
        }}
      >
        {/* LEFT */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "45px",
            flex: "1 1 520px",
            justifyContent: "center",
            position: "relative",
          }}
        >
          {/* JOURNEY */}
          <div
            style={{
              width: "190px",
              position: "relative",
            }}
          >
            <div
              style={{
                width: "70px",
                height: "2px",
                background:
                  "linear-gradient(to right,#f9a8d4,transparent)",
                marginBottom: "15px",
              }}
            />

            <p
              style={{
                fontFamily: "'Great Vibes', cursive",
                fontSize: "42px",
                lineHeight: 1.12,
                color: "#5b2138",
                textShadow:
                  "0 0 10px rgba(255,182,193,0.35)",
              }}
            >
              My journey path
              <br />
              began
              <br />
              with a love for
              <br />
              curiosity,
              <br />
              art, and dreamy
              <br />
              form.
            </p>
          </div>

          {/* CARD AREA */}
          <div
            style={{
              position: "relative",
              width: "300px",
              height: "420px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {/* GLOW */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "radial-gradient(circle, rgba(255,182,193,0.28), transparent)",
                filter: "blur(60px)",
                opacity: 0.8,
                borderRadius: "50%",
              }}
            />

            {/* STRING */}
            <div
              style={{
                position: "absolute",
                top: "-50px",
                left: "50%",
                transform: "translateX(-50%)",
                width: "3px",
                height: "50px",
                borderRadius: "999px",
                background:
                  "linear-gradient(to bottom,#fde68a,#facc15,#a16207)",
                boxShadow: "0 0 10px rgba(255,215,0,0.7)",
                zIndex: 50,
              }}
            />
{/* CARD AREA */}

<div style={{
  position: "absolute", top: -55, left: "50%", transform: "translateX(-50%)",
  width: 3, height: 55, borderRadius: 999,
  background: "linear-gradient(to bottom,#fff7cc,#facc15,#92400e)",
  boxShadow: "0 0 14px rgba(255,215,0,0.85)", zIndex: 50,
}} />


<div
  style={{
    position: "relative",
    width: "330px",
    height: "470px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  }}
>
<div className="card-swing" style={{
  position: "relative",
  width: 300,
  height: 420,

  background:
    "linear-gradient(135deg, rgba(255,245,250,0.88), rgba(255,228,236,0.72), rgba(255,240,245,0.82))",

  backdropFilter: "blur(35px)",

  border: "1px solid rgba(255,255,255,0.75)",

  borderRadius: 42,

  overflow: "hidden",

  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",

  boxShadow:
    `
    0 0 45px rgba(255,192,203,.35),
    0 0 90px rgba(255,214,231,.25),
    inset 0 0 30px rgba(255,255,255,.45)
    `,

  margin: "0 auto",
}}>

  {/* MAIN GLOW */}
  <div
    style={{
      position: "absolute",
      inset: 0,
      background:
        "radial-gradient(circle, rgba(255,182,193,0.30), transparent)",
      filter: "blur(70px)",
      opacity: 0.9,
      borderRadius: "50%",
      transform: "scale(1.2)",
    }}
  />

  {/* FLOATING SPARKLES */}
  <span
    style={{
      position: "absolute",
      top: "10px",
      left: "30px",
      color: "#fde68a",
      fontSize: "1rem",
      animation: "pulse 2s infinite",
    }}
  >
    ✦
  </span>

  <span
    style={{
      position: "absolute",
      bottom: "20px",
      right: "20px",
      color: "#f9a8d4",
      fontSize: "1.2rem",
      animation: "pulse 2.5s infinite",
    }}
  >
    ✧
  </span>

  {/* STRING */}
  <div
    style={{
      position: "absolute",
      top: "-55px",
      left: "50%",
      transform: "translateX(-50%)",
      width: "3px",
      height: "55px",
      borderRadius: "999px",
      background:
        "linear-gradient(to bottom,#fff7cc,#facc15,#92400e)",
      boxShadow: "0 0 14px rgba(255,215,0,0.85)",
      zIndex: 50,
    }}
  />



    {/* SHINY OVERLAY */}
  <div style={{
    position: "absolute", inset: 0,
    background: "linear-gradient(135deg, rgba(255,255,255,0.08), transparent 40%)",
    pointerEvents: "none",
  }} />

    {/* GOLD RING */}
  <div className="animate-spin-slow" style={{
    position: "absolute", width: 390, height: 390,
    border: "1px solid rgba(255,215,0,0.24)", borderRadius: "50%",
    transform: "rotate(20deg)",
    boxShadow: "0 0 35px rgba(255,215,180,0.28)",
  }} />

    {/* PINK RING */}
  <div className="animate-spin-reverse" style={{
    position: "absolute", width: 310, height: 310,
    border: "1px solid rgba(244,172,183,0.28)", borderRadius: "50%",
    transform: "rotate(-15deg)",
    boxShadow: "0 0 30px rgba(244,172,183,0.24)",
  }} />


    {/* ORBIT PARTICLES */}
  <div style={{
    position: "absolute", inset: 0,
    display: "flex", alignItems: "center", justifyContent: "center", zIndex: 0,
  }}>
    <div className="animate-spin-slow" style={{ position: "relative", width: "120%", height: "120%" }}>
      <div style={{
        position: "absolute", top: 0, left: "50%",
        width: 12, height: 12, borderRadius: "50%",
        background: "#fef08a",
        boxShadow: "0 0 20px rgba(255,215,0,0.9)",
      }} />
      <div style={{
        position: "absolute", bottom: 0, left: "50%",
        width: 8, height: 8, borderRadius: "50%",
        background: "#fda4af",
        boxShadow: "0 0 18px rgba(244,172,183,0.9)",
      }} />
      <div style={{
        position: "absolute", left: 0, top: "50%",
        width: 8, height: 8, borderRadius: "50%",
        background: "#fbcfe8",
      }} />
      <div style={{
        position: "absolute", right: 0, top: "50%",
        width: 8, height: 8, borderRadius: "50%",
        background: "#fef9c3",
      }} />
    </div>
  </div>


    {/* INNER GLOW */}
    <div
      style={{
        position: "absolute",
        width: "230px",
        height: "230px",
        borderRadius: "50%",
        background:
          "radial-gradient(circle, rgba(255,255,255,0.08), transparent)",
        filter: "blur(25px)",
      }}
    />

   {/* PROFILE IMAGE — gradient border */}
<div
  className="profile-glow"
  style={{
    position: "relative",
    zIndex: 20,
    padding: 5,
    borderRadius: "50%",
    background:
      "linear-gradient(to bottom right,#fbcfe8,#fde68a,#f9a8d4)",
  }}
>
  <img
    src="img/WhatsApp_Image_2026-05-14_at_22.06.22-removebg-preview.png"
    alt="Nazwa"
    style={{
      width: 165,
      height: 165,
      objectFit: "cover",
      borderRadius: "50%",
      display: "block",
    }}
  />
</div>

    {/* SPOTIFY CARD */}
    <a
      href="https://open.spotify.com/track/1fDFHXcykq4iw8Gg7s5hG9"
      target="_blank"
      rel="noreferrer"
      style={{
        marginTop: "22px",
        position: "relative",
        zIndex: 20,
        display: "flex",
        alignItems: "center",
        gap: "15px",
        padding: "14px 22px",
        borderRadius: "26px",
        overflow: "hidden",
        border: "1px solid rgba(255,255,255,0.12)",
        background:
          "linear-gradient(to right, rgba(201,143,159,0.28), rgba(255,255,255,0.08))",
        backdropFilter: "blur(22px)",
        textDecoration: "none",
        boxShadow:
          "0 0 30px rgba(201,143,159,0.22)",
      }}
    >

         {/* BLUR ORB */}
    <div style={{
      position: "absolute", left: -20, top: -10,
      width: 90, height: 90,
      background: "rgba(255,182,193,0.18)", borderRadius: "50%", filter: "blur(30px)",
    }} />

   

      {/* ICON */}
      <div
        style={{
          width: "52px",
          height: "52px",
          borderRadius: "50%",
          background:
            "rgba(255,255,255,0.14)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 10,
          boxShadow:
            "0 0 20px rgba(255,255,255,0.08)",
        }}
      >
        <i
          className="fa-brands fa-spotify"
          style={{
            color: "white",
            fontSize: "1.4rem",
          }}
        />
      </div>

     {/* TEXT */}
<div style={{ zIndex: 10 }}>
  <p
    style={{
      fontSize: "10px",
      letterSpacing: "3px",
      color: "#000",
      fontWeight: "700",
      textTransform: "uppercase",
    }}
  >
    Now Playing
  </p>

  <h4
    style={{
      color: "#000",
      fontSize: "1rem",
      fontWeight: 700,
    }}
  >
    About You
  </h4>

  <span
    style={{
      color: "#111",
      fontSize: "0.85rem",
      fontWeight: 600,
    }}
  >
    The 1975
  </span>

      {/* MUSIC BAR */}
<div
  style={{
    display: "flex",
    alignItems: "flex-end",
    gap: "5px",
    marginTop: "12px",
    height: "30px",
  }}
>
  {[12, 20, 14, 24, 16, 10, 18].map((h, i) => (
    <span
      key={i}
      style={{
        width: "5px",
        height: `${h}px`,
        borderRadius: "999px",

        background:
          "linear-gradient(to top,#3b0a20,#6b213f,#a13a63)",

        animation:
          "musicWave 1s ease-in-out infinite",

        animationDelay: `${i * 0.12}s`,

        boxShadow:
          "0 0 14px rgba(107,33,63,0.85)",

        opacity: 1,
      }}
    />
  ))}
</div>
      </div>
    </a>

    {/* PROFILE */}
    <div
      style={{
        marginTop: "16px",
        textAlign: "center",
        zIndex: 20,
      }}
    >
     <h2
  style={{
    fontSize: "1.9rem",
    color: "#6b213f",
    fontFamily: "'Great Vibes', cursive",
    textShadow:
      "0 0 10px rgba(107,33,63,0.35)",
  }}
>
  Profile
</h2>

<p
  style={{
    color: "#5b2138",
    fontSize: "0.9rem",
    letterSpacing: "1px",
  }}
>
  Nazwa Web Developer
</p>
    </div>

    {/* BLOB */}
    <span
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: -1,
        opacity: 0.22,
      }}
    >
      <svg
        width="320"
        height="320"
        viewBox="0 0 200 200"
      >
        <path
          fill="#fda4af"
          d="M53.4,-57.8C66.6,-52.5,73.1,-33.3,71.8,-16.2C70.6,0.8,61.8,15.7,53.5,31.7C45.2,47.6,37.5,64.7,25.8,67.4C14.2,70,-1.3,58.2,-17.5,51.1C-33.7,43.9,-50.5,41.4,-61.5,31.2C-72.5,21.1,-77.6,3.2,-73.1,-11.2C-68.5,-25.6,-54.3,-36.7,-40.5,-41.8C-26.7,-47,-13.3,-46.3,3.4,-50.3C20.1,-54.4,40.2,-63.1,53.4,-57.8Z"
          transform="translate(100 100) scale(1.2)"
        />
      </svg>
    </span>
  </div>
</div>
          </div>
        </div>

        {/* RIGHT */}
        <div
          style={{
            flex: "1 1 480px",
            maxWidth: "560px",
            zIndex: 20,
          }}
        >
          <h1
            style={{
              fontSize: "1.1rem",
              color: "#5b2138",
              fontWeight: 700,
            }}
          >
            (っ◔◡◔)っ ♥ Hallo 👋, Saya ♥

            <span
              style={{
                display: "block",
                marginTop: "8px",
                fontSize: "4.2rem",
                lineHeight: 1,
                color: "#6b213f",
                fontFamily: "'Great Vibes', cursive",
              }}
            >
              Nazwa Putri Aulia
            </span>
          </h1>

          <h2
            style={{
              marginTop: "16px",
              fontSize: "1.8rem",
              letterSpacing: "4px",
              color: "#6b213f",
              fontFamily: "'Cinzel', serif",
            }}
          >
            WEB DEVELOPER & UI DESIGNER
          </h2>

  <p
  style={{
    marginTop: "24px",
    lineHeight: 1.9,
    color: "#6b213f",
    fontSize: "1rem",
    fontWeight: "700",
  }}
>
  {typedText}
  <span className="animate-pulse">|</span>
</p>

          {/* BUTTONS */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "16px",
              marginTop: "32px",
            }}
          >
            <a
              href="#contact"
              className="nav-pill"
              style={{
                padding: "13px 28px",
              }}
            >
              ♡💖♡ Hubungi Saya ♡💖♡
            </a>

            <a
              href="assets/cv-nazwa.pdf"
              target="_blank"
              download
              className="nav-pill"
              style={{
                padding: "13px 28px",
              }}
            >
              ♡📄♡ Download CV ♡📄♡
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
// ─── About & Contact Section ──────────────────────────────────────────────────
function About() {
  return (
    <section id="about" style={{ padding:"6rem 0", position:"relative", overflow:"hidden" }}>
      <div style={{ maxWidth:1280, margin:"0 auto", padding:"0 1.5rem" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(340px,1fr))", gap:40 }}>

          {/* About Me card */}
         <div
  className="about-card"
  style={{
    padding: 32,
    position: "relative",
    overflow: "hidden",

    background:
      "linear-gradient(135deg, rgba(188,143,143,0.45), rgba(244,172,183,0.35), rgba(255,210,170,0.30), rgba(186,145,255,0.25))",

    backdropFilter: "blur(28px)",

    border: "1px solid rgba(255,255,255,0.22)",

    borderRadius: "32px",

    boxShadow:
      `
      0 0 45px rgba(244,172,183,.25),
      0 0 80px rgba(186,145,255,.15),
      inset 0 0 30px rgba(255,255,255,.08)
      `,
  }}
>
            <h2 className="font-aesthetic" style={{ fontSize:"2.5rem", color:"#5d3142", marginBottom:24 }}>♡ About Me ♡</h2>
            <p
  style={{
    color: "#5b1126",
    lineHeight: 2,
    fontWeight: "600",

    textShadow:
      "0 0 10px rgba(91,17,38,0.18)",
  }}
>
              𝐂𝐮𝐫𝐫𝐞𝐧𝐭𝐥𝐲 𝐬𝐭𝐮𝐝𝐲𝐢𝐧𝐠 𝐚𝐭 𝐔𝐧𝐢𝐯𝐞𝐫𝐬𝐢𝐭𝐚𝐬 𝐌𝐚𝐥𝐢𝐤𝐮𝐬𝐬𝐚𝐥𝐞𝐡 𝐰𝐢𝐭𝐡 𝐚 𝐬𝐭𝐫𝐨𝐧𝐠 𝐢𝐧𝐭𝐞𝐫𝐞𝐬𝐭 𝐢𝐧 𝐔𝐗 𝐃𝐞𝐬𝐢𝐠𝐧, 𝐌𝐨𝐛𝐢𝐥𝐞 𝐀𝐩𝐩𝐥𝐢𝐜𝐚𝐭𝐢𝐨𝐧 𝐃𝐞𝐯𝐞𝐥𝐨𝐩𝐦𝐞𝐧𝐭, 𝐚𝐧𝐝 𝐖𝐞𝐛 𝐃𝐞𝐯𝐞𝐥𝐨𝐩𝐦𝐞𝐧𝐭, 𝐚𝐧𝐝 𝐜𝐨𝐦𝐦𝐢𝐭𝐭𝐞𝐝 𝐭𝐨 𝐜𝐨𝐧𝐭𝐢𝐧𝐮𝐨𝐮𝐬𝐥𝐲 𝐢𝐦𝐩𝐫𝐨𝐯𝐢𝐧𝐠 𝐬𝐤𝐢𝐥𝐥𝐬 𝐢𝐧 𝐭𝐡𝐞𝐬𝐞 𝐟𝐢𝐞𝐥𝐝𝐬.
              <br /><br />
              𝐀𝐛𝐥𝐞 𝐭𝐨 𝐮𝐬𝐞 𝐅𝐢𝐠𝐦𝐚, 𝐮𝐧𝐝𝐞𝐫𝐬𝐭𝐚𝐧𝐝 𝐛𝐚𝐬𝐢𝐜 𝐔𝐈/𝐔𝐗 𝐩𝐫𝐢𝐧𝐜𝐢𝐩𝐥𝐞𝐬, 𝐚𝐧𝐝 𝐡𝐚𝐯𝐞 𝐚 𝐬𝐭𝐫𝐨𝐧𝐠 𝐬𝐞𝐧𝐬𝐞 𝐨𝐟 𝐮𝐬𝐞𝐫 𝐞𝐱𝐩𝐞𝐫𝐢𝐞𝐧𝐜𝐞. 𝐎𝐩𝐞𝐧 𝐭𝐨 𝐟𝐞𝐞𝐝𝐛𝐚𝐜𝐤 𝐚𝐧𝐝 𝐜𝐨𝐧𝐭𝐢𝐧𝐮𝐨𝐮𝐬 𝐢𝐦𝐩𝐫𝐨𝐯𝐞𝐦𝐞𝐧𝐭, 𝐰𝐢𝐭𝐡 𝐞𝐱𝐩𝐞𝐫𝐢𝐞𝐧𝐜𝐞 𝐢𝐧 𝐟𝐫𝐨𝐧𝐭𝐞𝐧𝐝 𝐝𝐞𝐯𝐞𝐥𝐨𝐩𝐦𝐞𝐧𝐭 𝐚𝐧𝐝 𝐩𝐫𝐨𝐟𝐢𝐜𝐢𝐞𝐧𝐜𝐲 𝐢𝐧 𝐇𝐓𝐌𝐋, 𝐂𝐒𝐒, 𝐚𝐧𝐝 𝐉𝐚𝐯𝐚𝐒𝐜𝐫𝐢𝐩𝐭.
              <br /><br />
              𝐄𝐱𝐩𝐞𝐫𝐢𝐞𝐧𝐜𝐞𝐝 𝐢𝐧 𝐮𝐬𝐢𝐧𝐠 𝐦𝐨𝐝𝐞𝐫𝐧 𝐟𝐫𝐨𝐧𝐭𝐞𝐧𝐝 𝐟𝐫𝐚𝐦𝐞𝐰𝐨𝐫𝐤𝐬 𝐬𝐮𝐜𝐡 𝐚𝐬 𝐑𝐞𝐚𝐜𝐭 𝐨𝐫 𝐬𝐢𝐦𝐢𝐥𝐚𝐫 𝐭𝐞𝐜𝐡𝐧𝐨𝐥𝐨𝐠𝐢𝐞𝐬, 𝐚𝐧𝐝 𝐮𝐧𝐝𝐞𝐫𝐬𝐭𝐚𝐧𝐝 𝐫𝐞𝐬𝐩𝐨𝐧𝐬𝐢𝐯𝐞 𝐝𝐞𝐬𝐢𝐠𝐧 𝐩𝐫𝐢𝐧𝐜𝐢𝐩𝐥𝐞𝐬 𝐚𝐬 𝐰𝐞𝐥𝐥 𝐚𝐬 𝐜𝐫𝐨𝐬𝐬-𝐛𝐫𝐨𝐰𝐬𝐞𝐫 𝐜𝐨𝐦𝐩𝐚𝐭𝐢𝐛𝐢𝐥𝐢𝐭𝐲.
              <br /><br />
              𝐅𝐚𝐦𝐢𝐥𝐢𝐚𝐫 𝐰𝐢𝐭𝐡 𝐯𝐞𝐫𝐬𝐢𝐨𝐧 𝐜𝐨𝐧𝐭𝐫𝐨𝐥 𝐬𝐲𝐬𝐭𝐞𝐦𝐬 𝐬𝐮𝐜𝐡 𝐚𝐬 𝐆𝐢𝐭, 𝐩𝐨𝐬𝐬𝐞𝐬𝐬 𝐬𝐭𝐫𝐨𝐧𝐠 𝐩𝐫𝐨𝐛𝐥𝐞𝐦-𝐬𝐨𝐥𝐯𝐢𝐧𝐠 𝐬𝐤𝐢𝐥𝐥𝐬 𝐚𝐧𝐝 𝐚𝐭𝐭𝐞𝐧𝐭𝐢𝐨𝐧 𝐭𝐨 𝐝𝐞𝐭𝐚𝐢𝐥, 𝐚𝐛𝐥𝐞 𝐭𝐨 𝐰𝐨𝐫𝐤 𝐢𝐧𝐝𝐞𝐩𝐞𝐧𝐝𝐞𝐧𝐭𝐥𝐲 𝐚𝐧𝐝 𝐜𝐨𝐥𝐥𝐚𝐛𝐨𝐫𝐚𝐭𝐢𝐯𝐞𝐥𝐲 𝐢𝐧 𝐚 𝐟𝐚𝐬𝐭-𝐩𝐚𝐜𝐞𝐝 𝐞𝐧𝐯𝐢𝐫𝐨𝐧𝐦𝐞𝐧𝐭, 𝐚𝐧𝐝 𝐡𝐚𝐯𝐞 𝐚 𝐬𝐭𝐫𝐨𝐧𝐠 𝐬𝐞𝐧𝐬𝐞 𝐨𝐟 𝐫𝐞𝐬𝐩𝐨𝐧𝐬𝐢𝐛𝐢𝐥𝐢𝐭𝐲 𝐚𝐧𝐝 𝐨𝐰𝐧𝐞𝐫𝐬𝐡𝐢𝐩 𝐢𝐧 𝐝𝐞𝐥𝐢𝐯𝐞𝐫𝐢𝐧𝐠 𝐡𝐢𝐠𝐡-𝐪𝐮𝐚𝐥𝐢𝐭𝐲 𝐰𝐨𝐫𝐤 ✨
            </p>
          </div>

          {/* Mari Berteman / Contact card */}
          <div
  className="about-card"
  
  style={{
    padding: 32,
    position: "relative",
    overflow: "hidden",

    background:
      "linear-gradient(135deg, rgba(188,143,143,0.45), rgba(244,172,183,0.35), rgba(255,210,170,0.30), rgba(186,145,255,0.25))",

    backdropFilter: "blur(28px)",

    border: "1px solid rgba(255,255,255,0.22)",

    borderRadius: "32px",

    boxShadow:
      `
      0 0 45px rgba(244,172,183,.25),
      0 0 80px rgba(186,145,255,.15),
      inset 0 0 30px rgba(255,255,255,.08)
      `,
  }}
>

  <div
  style={{
    position: "absolute",
    inset: 0,

    background:
      "linear-gradient(135deg, rgba(255,255,255,.18), transparent 35%, rgba(255,192,203,.12))",

    pointerEvents: "none",

    mixBlendMode: "screen",
  }}
/>

<div
  style={{
    position: "absolute",
    width: "220px",
    height: "220px",

    background:
      "radial-gradient(circle, rgba(255,255,255,0.22), transparent 70%)",

    top: "-60px",
    right: "-60px",

    filter: "blur(10px)",

    animation: "floatGlow 6s ease-in-out infinite",

    pointerEvents: "none",
  }}
/>
            <h2 className="font-aesthetic" style={{ fontSize:"2.5rem", color:"#5d3142", marginBottom:24 }}>♡ Mari Berteman ♡</h2>
            <p
  style={{
    color: "#5b1126",
    lineHeight: 2,
    marginBottom: 32,
    fontWeight: "600",

    textShadow:
      "0 0 10px rgba(91,17,38,0.18)",
  }}
>
              𝐀𝐲𝐨𝐨 𝐦𝐚𝐫𝐢 𝐛𝐞𝐫𝐭𝐞𝐦𝐚𝐧 𝐝𝐚𝐧 𝐬𝐚𝐥𝐢𝐧𝐠 𝐭𝐞𝐫𝐡𝐮𝐛𝐮𝐧𝐠 💕 𝐊𝐚𝐦𝐮 𝐛𝐢𝐬𝐚 𝐡𝐮𝐛𝐮𝐧𝐠𝐢 𝐚𝐤𝐮 𝐝𝐢 𝐬𝐨𝐬𝐢𝐚𝐥 𝐦𝐞𝐝𝐢𝐚 𝐝𝐢 𝐛𝐚𝐰𝐚𝐡 𝐢𝐧𝐢 ✨
            </p>
            <div style={{ display:"flex", justifyContent:"center", flexWrap:"wrap", gap:16 }}>
              <a href="https://wa.me/6289654521599" target="_blank" rel="noreferrer" className="social-btn"><i className="fa-brands fa-whatsapp" /></a>
              <a href="https://instagram.com/nzwaulia.03" target="_blank" rel="noreferrer" className="social-btn"><i className="fa-brands fa-instagram" /></a>
              <a href="https://www.linkedin.com/in/nazwa-putri-aulia-86b88b311" target="_blank" rel="noreferrer" className="social-btn"><i className="fa-brands fa-linkedin-in" /></a>
              <a href="https://youtube.com/@nzwaulia.03" target="_blank" rel="noreferrer" className="social-btn">
                <svg role="img" width="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>

              
            </div>
          </div>
        </div>
      </div>

      {/* Sparkles */}
      <div className="sparkle sparkle1">✦</div>
      <div className="sparkle sparkle2">✧</div>
      <div className="sparkle sparkle3">♡</div>
    </section>
  );
}

// ─── Project Section ──────────────────────────────────────────────────────────
const projects = [
  { title:"Portofolio Version1", desc:"UI design with dreamy modern aesthetic concept.", img:"img/Screenshot (637).png", link:"https://nazwa240170020-lang.github.io/myportofolio/" },
  { title:"Portfolio UI Version 2", desc:"Elegant web portfolio with glassmorphism and luxury pink style.", img:"img/Screenshot (638).png", link:"#project" },
  { title:"Web Rawat Inap Rumah Sakit", desc:"Project ini untuk proses administrasi pasien rawat inap 💕", img:"img/Screenshot (642).png", link:"/rawatinap" },
  { title:"Web Sistem Informasi Akademik", desc:"Website ini dibuat untuk data akademik dengan tampilan modern terorganisir ✨", img:"img/Screenshot (643).png", link:"/sia" },
  { title:"Web Rawat Inap RS", desc:"Sistem ini dirancang untuk pengelolaan data pasien rawat inap, menggunakan Java NetBeans ✨", img:"img/Screenshot (644).png", link:"/netbeans" },
];

function Projects() {
  return (
    <section id="project" style={{ minHeight:"90vh", padding:"6rem 0", position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", top:0, left:0, width:500, height:500, background:"rgba(249,168,212,0.3)", filter:"blur(48px)", borderRadius:"50%" }} />
      <div style={{ position:"absolute", bottom:0, right:0, width:400, height:400, background:"rgba(225,29,72,0.2)", filter:"blur(48px)", borderRadius:"50%" }} />
      <div style={{ position:"absolute", top:80, left:80, fontSize:"2.5rem" }} className="animate-bounce">🌸</div>
      <div style={{ position:"absolute", bottom:128, right:96, fontSize:"2rem" }} className="animate-pulse">✦</div>

      <div style={{ maxWidth:1280, margin:"0 auto", padding:"0 1.5rem", position:"relative", zIndex:10 }}>
        <div style={{ textAlign:"center", marginBottom:64 }}>
          <h2 style={{ fontFamily:"'Great Vibes',cursive", fontSize:"clamp(2.5rem,5vw,4rem)", color:"#6b213f", filter:"drop-shadow(0 2px 8px rgba(0,0,0,0.15))" }}>
            Welcome to Nazwa's<br />Creative Corner
          </h2>
          <p style={{ marginTop:24, fontSize:"1.125rem", color:"#9f1239", maxWidth:640, margin:"24px auto 0" }}>
            𝕳𝖊𝖗𝖊 𝖆𝖗𝖊 𝖘𝖔𝖒𝖊 𝖆𝖊𝖘𝖙𝖍𝖊𝖙𝖎𝖈 𝖕𝖗𝖔𝖏𝖊𝖈𝖙𝖘 𝖆𝖓𝖉 𝖒𝖔𝖉𝖊𝖗𝖓 𝖀𝕴 𝖉𝖊𝖘𝖎𝖌𝖓𝖘  ✨
          </p>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:24, maxWidth:1200, margin:"0 auto" }}>
          {projects.map((p, i) => (
            <div key={i} className="project-card" style={{ position:"relative" }}>
              <div className="project-card-glow" />
              <img src={p.img} alt={p.title} style={{ width:"100%", height:176, objectFit:"cover" }} />
              <div style={{ padding:16, position:"relative", zIndex:10 }}>
                <h3 style={{ fontSize:"1.25rem", fontWeight:600, color:"#5d3142" }}>{p.title}</h3>
                <p style={{ marginTop:12, color:"#e11d48" }}>{p.desc}</p>
                <a href={p.link} target={p.link.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                  style={{ display:"inline-block", marginTop:20, padding:"0.375rem 1.25rem", borderRadius:9999, background:"#5d3142", color:"#f9a8d4", textDecoration:"none", fontSize:"0.875rem", transition:"all .3s" }}
                  onMouseEnter={e => { e.currentTarget.style.background="#e11d48"; e.currentTarget.style.color="white"; }}
                  onMouseLeave={e => { e.currentTarget.style.background="#5d3142"; e.currentTarget.style.color="#f9a8d4"; }}
                >View Project ✦</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

{/* ─── Certificate Section ────────────────────────────────────────────────────── */}
const certificates = [
  { img:"img/WhatsApp Image 2026-05-17 at 01.05.33.jpeg", title:"Pythagoras Fisika", sub:"" },
  { img:"img/WhatsApp Image 2026-05-17 at 01.19.47.jpeg", title:"Gypem Medical", sub:"Olympiade" },
  { img:"img/WhatsApp Image 2026-05-17 at 01.05.32.jpeg", title:"Lomba Menulis Opini", sub:"Universitas Malikussaleh" },
  { img:"img/WhatsApp Image 2026-05-17 at 01.19.56.jpeg", title:"Gypem Biology", sub:"" },
  { img:"img/WhatsApp Image 2026-05-17 at 01.41.09.jpeg", title:"Kementerian Koordinator", sub:"" },
  { img:"img/WhatsApp Image 2026-05-17 at 01.41.21.jpeg", title:"Olimpiade SKD", sub:"" },
];

function Certificates() {
  return (
    <section
      id="certificate"
      style={{
        minHeight: "100vh",
        padding: "6rem 0",
        position: "relative",
        overflow: "hidden",
      }}
    >

      {/* TITLE */}
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <h2
          style={{
            fontFamily: "'Great Vibes',cursive",
            fontSize: "clamp(2.5rem,6vw,5rem)",
            color: "#6b213f",
            filter: "drop-shadow(0 0 15px rgba(0,0,0,0.5))",
          }}
        >
          A Gilded Gallery of Achievement
        </h2>
      </div>

      {/* CONTENT */}
      <div
        style={{
          position: "relative",
          maxWidth: 1400,
          margin: "0 auto",
          padding: "0 2rem",
        }}
      >

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 30,
            justifyContent: "center",
            alignItems: "flex-start",
          }}
        >

          {/* BIG CIRCLE */}
          <div
            style={{
              width: 340,
              height: 340,
              borderRadius: "50%",
              overflow: "hidden",
              border: "10px solid #fde047",
              boxShadow: "0 0 60px rgba(255,215,0,0.9)",
              transform: "rotate(-6deg)",
              flexShrink: 0,
            }}
          >
            <img
              src="img/WhatsApp Image 2026-05-17 at 06.19.51.jpeg"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
              alt="Certificate"
            />
          </div>

          {/* CERTIFICATE CARDS */}
          {certificates.map((c, i) => (
            <div
              key={i}
              style={{
                width: 280,
                minHeight: 520,
                padding: 22,
                display: "flex",
                flexDirection: "column",
                borderRadius: 30,
                position: "relative",
                overflow: "hidden",
                background: "rgba(255, 240, 200, 0.12)",
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(255, 215, 0, 0.25)",
                transform: `rotate(${i % 2 === 0 ? -3 : 4}deg)`,
                transition: "0.4s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform =
                  `rotate(${i % 2 === 0 ? -3 : 4}deg) translateY(-10px)`)
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform =
                  `rotate(${i % 2 === 0 ? -3 : 4}deg)`)
              }
            >

              {/* GOLD EFFECT (KEEP) */}
              <div className="gold-animated" />
              <div className="cert-bar-top" />
              <div className="cert-bar-bot" />

              {/* IMAGE FIX (FULL VISIBLE) */}
              <div
                style={{
                  width: "100%",
                  height: 320,
                  marginTop: 16,
                  borderRadius: 24,
                  overflow: "hidden",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "rgba(255,215,0,0.08)",
                  boxShadow: "inset 0 0 20px rgba(255,215,0,0.15)",
                  position: "relative",
                  zIndex: 10,
                }}
              >
                <img
                  src={c.img}
                  alt={c.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                  }}
                />
              </div>

              {/* TITLE */}
              <p
                style={{
                  textAlign: "center",
                  fontSize: "1.05rem",
                  marginTop: 18,
                  color: "#2b1b0f",
                  fontWeight: "bold",
                  position: "relative",
                  zIndex: 10,
                }}
              >
                {c.title}
              </p>

              {/* SUB */}
              {c.sub && (
                <p
                  style={{
                    textAlign: "center",
                    fontSize: "0.85rem",
                    color: "rgba(0,0,0,0.6)",
                    fontStyle: "italic",
                    marginTop: 6,
                    position: "relative",
                    zIndex: 10,
                  }}
                >
                  {c.sub}
                </p>
              )}
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
// ─── Activity Card Component ──────────────────────────────────────────────────
function ActivityCard({ profileImg, category, title, bullets, showcaseImgs }) {
  return (
    <div className="activity-card" style={{ padding:20, height:"100%" }}>
      {/* Orbit rings */}
      <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center", pointerEvents:"none" }}>
        <div style={{ width:"150%", height:"150%", borderRadius:"50%", border:"3px solid rgba(244,172,183,0.4)", boxShadow:"0 0 50px rgba(244,172,183,0.6)" }} className="animate-spin-slow" />
      </div>
      <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center", pointerEvents:"none" }}>
        <div style={{ width:"125%", height:"125%", borderRadius:"50%", border:"2px solid rgba(217,163,179,0.4)", filter:"blur(1px)" }} className="animate-spin-reverse" />
      </div>

      <div style={{ position:"relative", zIndex:10 }}>
        <div style={{ display:"flex", gap:16 }}>
          <div style={{ background:"white", borderRadius:24, padding:8, boxShadow:"0 10px 30px rgba(0,0,0,0.1)", width:120, flexShrink:0 }}>
            <img src={profileImg} alt={category} style={{ width:"100%", height:150, objectFit:"cover", borderRadius:18 }} />
            <div style={{ textAlign:"center", marginTop:12 }}>
              <h4 style={{ color:"#6b213f", fontWeight:"bold", fontSize:"0.75rem" }}>{category}</h4>
              <p style={{ fontSize:"0.7rem", color:"#f43f5e" }}>Activities</p>
            </div>
          </div>
          <div style={{ flex:1 }}>
            <h3 style={{ fontSize:"1.5rem", lineHeight:"1.2", color:"#6b213f", fontWeight:600 }}>{title}</h3>
            <ul style={{ marginTop:16, color:"#be123c", lineHeight:2, fontSize:"0.9rem", listStyle:"none" }}>
              {bullets.map((b, i) => <li key={i}>✦ {b}</li>)}
            </ul>
          </div>
        </div>
        <div style={{ marginTop:24 }}>
          <h4 style={{ color:"#6b213f", fontSize:"1.125rem", fontWeight:600, marginBottom:12 }}>Activities Showcase</h4>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12 }}>
            {showcaseImgs.map((src, i) => (
              <img key={i} src={src} alt="showcase" style={{ borderRadius:16, height:110, objectFit:"cover", boxShadow:"0 10px 25px rgba(0,0,0,0.1)" }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Activities() {
  const rows = [
    [
      {
        profileImg: "img/image.png",
        category: "WEB DESIGN",
        title: "WEB DESIGN ACTIVITIES",
        bullets: ["Creative Web Experience", "Responsive Web Design", "Landing Page Design"],
        showcaseImgs: [
          "img/WhatsApp Image 2026-05-17 at 17.13.21.jpeg",
          "img/WhatsApp Image 2026-05-17 at 17.13.22.jpeg",
          "img/WhatsApp Image 2026-05-17 at 17.13.22.jpeg",
        ],
      },
      {
        profileImg: "img/jpg1.png.jpeg",
        category: "FRONTEND",
        title: "FRONTEND ACTIVITIES",
        bullets: ["Website Performance Optimization", "API Integration UI", "Responsive Website Development"],
        showcaseImgs: ["img/F1.jpeg", "img/F2.jpeg", "img/F3.jpeg"],
      },
    ],
    [
      {
        profileImg: "img/M1.jpeg",
        category: "MOBILE APP",
        title: "MOBILE APP DEVELOPMENT ACTIVITIES",
        bullets: ["Social Media App UI Design", "iOS App Concept", "Modern Mobile Dashboard"],
        showcaseImgs: ["img/M2.jpeg", "img/M3.jpeg", "img/M4.jpeg"],
      },
      {
        profileImg: "img/U1.jpeg",
        category: "UX DESIGN",
        title: "UX DESIGN ACTIVITIES",
        bullets: ["Interactive Testing", "Interactive Prototype", "User Flow Design"],
        showcaseImgs: ["img/U2.jpeg", "img/U3.jpeg", "img/U4.jpeg"],
      },
    ],
  ];

  return (
    <section id="activities" style={{ minHeight:"100vh", padding:"6rem 0", position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", top:0, left:0, width:500, height:500, background:"rgba(249,168,212,0.3)", filter:"blur(48px)", borderRadius:"50%" }} />
      <div style={{ position:"absolute", bottom:0, right:0, width:450, height:450, background:"rgba(225,29,72,0.2)", filter:"blur(48px)", borderRadius:"50%" }} />

      <div style={{ maxWidth:1280, margin:"0 auto", padding:"0 1rem", position:"relative", zIndex:10 }}>
        <div style={{ textAlign:"center", marginBottom:56 }}>
          <h2 style={{ fontFamily:"'Great Vibes',cursive", fontSize:"clamp(2.5rem,5vw,4rem)", color:"#6b213f", filter:"drop-shadow(0 0 15px rgba(0,0,0,0.25))" }}>
            A Narrative of Creative Evolution
          </h2>
        </div>

        <div className="activities-board" style={{ padding:"2rem" }}>
          <div style={{ position:"absolute", top:32, left:40, fontSize:"2.5rem" }} className="animate-pulse">🌸</div>
          <div style={{ position:"absolute", bottom:32, right:48, fontSize:"1.75rem" }} className="animate-bounce">✦</div>

          {rows.map((row, ri) => (
            <div key={ri} style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(340px,1fr))", gap:24, marginTop: ri > 0 ? 24 : 0 }}>
              {row.map((card, ci) => (
                <ActivityCard key={ci} {...card} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Closing Section ──────────────────────────────────────────────────────────
function Closing() {
  return (
    <section id="closing" style={{ minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", position:"relative", overflow:"hidden", padding:"5rem 1.5rem" }}>
      <div style={{ position:"absolute", top:0, left:0, width:500, height:500, background:"rgba(249,168,212,0.3)", filter:"blur(48px)", borderRadius:"50%" }} />
      <div style={{ position:"absolute", bottom:0, right:0, width:400, height:400, background:"rgba(225,29,72,0.2)", filter:"blur(48px)", borderRadius:"50%" }} />
      <div style={{ position:"absolute", top:96, left:64, fontSize:"1.75rem" }} className="animate-pulse">✦</div>
      <div style={{ position:"absolute", top:160, right:96, fontSize:"2.5rem" }} className="animate-bounce">🌸</div>
      <div style={{ position:"absolute", bottom:96, left:"25%", fontSize:"1.5rem" }} className="animate-pulse">♡</div>

      <div style={{ position:"relative", zIndex:10, maxWidth:672, width:"100%", borderRadius:40, padding:2, overflow:"hidden" }}>
        {/* Rainbow border */}
        <div className="rainbow-border" style={{ position:"absolute", inset:"-200%", zIndex:0 }} />

        {/* Outer glow */}
        <div style={{ position:"absolute", inset:0, borderRadius:40, filter:"blur(48px)", opacity:0.6, background:"linear-gradient(to right,#f9a8d4,#fda4af,#fed7aa)" }} />

        {/* Real card */}
        <div style={{ position:"relative", background:"rgba(255,255,255,0.45)", backdropFilter:"blur(24px)", border:"1px solid rgba(255,255,255,0.4)", boxShadow:"0 0 50px rgba(255,182,193,0.35)", borderRadius:40, padding:"3.5rem 2rem", textAlign:"center", overflow:"hidden" }}>

          {/* Aurora */}
          <div style={{ position:"absolute", inset:0, opacity:0.4 }}>
            <div style={{ position:"absolute", top:-80, left:-80, width:300, height:300, background:"rgba(249,168,212,0.3)", borderRadius:"50%", filter:"blur(48px)" }} className="animate-aurora" />
            <div style={{ position:"absolute", bottom:0, right:0, width:260, height:260, background:"rgba(254,215,170,0.3)", borderRadius:"50%", filter:"blur(48px)" }} className="animate-aurora-delay" />
          </div>

          {/* Shine */}
          <div style={{ position:"absolute", inset:0, overflow:"hidden", pointerEvents:"none" }}>
            <div style={{ position:"absolute", top:0, left:"-120%", width:"60%", height:"100%", background:"linear-gradient(to right,transparent,rgba(255,255,255,0.4),transparent)", transform:"rotate(12deg)" }} className="animate-shine" />
          </div>

          {/* Floating stars */}
          {["✦","♡","✦","🌸"].map((s, i) => (
            <span key={i} style={{ position:"absolute", fontSize: i===3?"1.5rem":"1.25rem", color:"#f9a8d4", top: i < 2 ? `${18+i*12}%` : undefined, bottom: i >= 2 ? `${18+(i-2)*4}%` : undefined, left: i%2===0 ? `${12}%` : undefined, right: i%2!==0 ? `${14}%` : undefined }} className="animate-float-slow">{s}</span>
          ))}

          <div style={{ position:"relative", zIndex:10 }}>
            {/* Icon */}
            <div style={{ display:"flex", justifyContent:"center", marginBottom:20 }}>
              <div style={{ width:80, height:80, borderRadius:"50%", background:"linear-gradient(135deg,rgba(249,168,212,0.7),rgba(253,186,116,0.7))", border:"1px solid rgba(255,255,255,0.4)", boxShadow:"0 0 35px rgba(255,182,193,0.5)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"2.5rem" }} className="animate-pulse">🌸</div>
            </div>

            <p style={{ letterSpacing:"0.4em", fontSize:11, color:"#fb7185", marginBottom:16, textTransform:"uppercase" }}>Portfolio Closing Section</p>

            <h2 style={{ fontFamily:"'Great Vibes',cursive", fontSize:"clamp(2.5rem,5vw,4rem)", lineHeight:1.1, color:"#5d3142", filter:"drop-shadow(0 0 12px rgba(255,182,193,0.5))" }}>
              Thank you for visiting
              <br />
              <span style={{ background:"linear-gradient(to right,#f43f5e,#ec4899,#fb923c)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>
                Nazwa's Creative Corner ♡
              </span>
            </h2>

            <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:12, marginTop:24 }}>
              <div style={{ width:64, height:2, background:"linear-gradient(to right,transparent,#fda4af)" }} />
              <span style={{ color:"#fb7185", fontSize:"1.25rem" }}>✦</span>
              <div style={{ width:64, height:2, background:"linear-gradient(to left,transparent,#fda4af)" }} />
            </div>

            <p style={{ marginTop:28, color:"#7a5563", fontSize:"1rem", lineHeight:1.8, maxWidth:480, margin:"28px auto 0" }}>
              𝕰𝖛𝖊𝖗𝖞 𝖉𝖊𝖘𝖎𝖌𝖓 𝖙𝖊𝖑𝖑𝖘 𝖆 𝖑𝖎𝖙𝖙𝖑𝖊 𝖘𝖙𝖔𝖗𝖞, 𝖆𝖓𝖉 𝕴'𝖒 𝖙𝖗𝖚𝖑𝖞 𝖍𝖆𝖕𝖕𝖞 𝖞𝖔𝖚 𝖜𝖊𝖗𝖊 𝖕𝖆𝖗𝖙 𝖔𝖋 𝖒𝖎𝖓𝖊 ✨
            </p>
            <p style={{ marginTop:28, color:"#7a5563", fontSize:"1rem", lineHeight:1.8, maxWidth:480, margin:"16px auto 0", fontFamily:"cursive" }}>
              𝓣𝓱𝓪𝓷𝓴 𝔂𝓸𝓾 𝓯𝓸𝓻 𝓼𝓬𝓻𝓸𝓵𝓵𝓲𝓷𝓰 𝓽𝓱𝓻𝓸𝓾𝓰𝓱 𝓶𝔂 𝓳𝓸𝓾𝓻𝓷𝓮𝔂, 𝓹𝓻𝓸𝓳𝓮𝓬𝓽𝓼, 𝓬𝓻𝓮𝓪𝓽𝓲𝓿𝓲𝓽𝔂, 𝓪𝓷𝓭 𝓭𝓻𝓮𝓪𝓶𝔂 𝓲𝓭𝓮𝓪𝓼 💕
            </p>

            <div style={{ display:"flex", flexWrap:"wrap", justifyContent:"center", gap:16, marginTop:40 }}>
              <a href="#home" style={{ display:"inline-flex", alignItems:"center", gap:8, padding:"0.75rem 2rem", borderRadius:9999, background:"linear-gradient(to right,#f9a8d4,#fda4af,#fed7aa)", color:"#5d3142", textDecoration:"none", boxShadow:"0 0 25px rgba(255,182,193,0.5)", transition:"all .3s" }}
                onMouseEnter={e => e.currentTarget.style.transform="scale(1.05)"}
                onMouseLeave={e => e.currentTarget.style.transform="scale(1)"}
              >✿ See You Again</a>
              <a href="#contact" style={{ display:"inline-flex", alignItems:"center", gap:8, padding:"0.75rem 2rem", borderRadius:9999, border:"1px solid #fda4af", background:"rgba(255,255,255,0.4)", backdropFilter:"blur(20px)", color:"#5d3142", textDecoration:"none", transition:"all .3s" }}
                onMouseEnter={e => e.currentTarget.style.background="rgba(254,207,211,0.7)"}
                onMouseLeave={e => e.currentTarget.style.background="rgba(255,255,255,0.4)"}
              >♡ Contact Me</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ paddingTop:8, paddingBottom:16, textAlign:"center", position:"relative", zIndex:10 }}>
      <div style={{ display:"flex", flexWrap:"wrap", justifyContent:"center", gap:24, color:"#5d3142", fontSize:"0.9rem" }}>
        {["about","project","certificate","contact"].map((href, i, arr) => (
          <>
            <a key={href} href={`#${href}`} style={{ color:"#5d3142", textDecoration:"none", textTransform:"capitalize", transition:"color .3s" }}
              onMouseEnter={e => e.currentTarget.style.color="#f43f5e"}
              onMouseLeave={e => e.currentTarget.style.color="#5d3142"}
            >{href.charAt(0).toUpperCase()+href.slice(1)}</a>
            {i < arr.length - 1 && <span key={`sep${i}`}>|</span>}
          </>
        ))}
      </div>
      <div style={{ display:"flex", justifyContent:"center", gap:20, marginTop:24, fontSize:"1.25rem", color:"#5d3142" }}>
        <a href="https://wa.me/6289654521599" target="_blank" rel="noreferrer" style={{ color:"#5d3142", textDecoration:"none", transition:"color .3s" }} onMouseEnter={e=>e.currentTarget.style.color="#f43f5e"} onMouseLeave={e=>e.currentTarget.style.color="#5d3142"}><i className="fa-brands fa-whatsapp" /></a>
        <a href="https://instagram.com/nzwaulia.03" target="_blank" rel="noreferrer" style={{ color:"#5d3142", textDecoration:"none", transition:"color .3s" }} onMouseEnter={e=>e.currentTarget.style.color="#f43f5e"} onMouseLeave={e=>e.currentTarget.style.color="#5d3142"}><i className="fa-brands fa-instagram" /></a>
        <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" style={{ color:"#5d3142", textDecoration:"none", transition:"color .3s" }} onMouseEnter={e=>e.currentTarget.style.color="#f43f5e"} onMouseLeave={e=>e.currentTarget.style.color="#5d3142"}><i className="fa-brands fa-linkedin-in" /></a>
      </div>
    </footer>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function Portfolio() {
  return (

    
    <>

    <div style={{ position: "fixed", inset: 0, zIndex: -1 }}>
        <LiquidEther />
      </div>
      

      <div style={{ position: "relative", zIndex: 1 }}>
        
      </div>
      {/* Inject global styles + font-awesome */}
      <style dangerouslySetInnerHTML={{ __html: globalStyles }} />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />

      <Loader />
      <Navbar />
      <Hero />
      <About />

  
  
     {/* UKM Section title */}
<div style={{ textAlign: "center", marginTop: 64, marginBottom: 40 }}>
  <h2
    style={{
      fontFamily: "'Great Vibes', cursive",
      fontSize: "clamp(2.5rem,5vw,4rem)",
      color: "#6b213f",
      filter: "drop-shadow(0 0 15px rgba(0,0,0,0.25))",
    }}
  >
    UKM - Himpunan
  </h2>
</div>

{/* Circular Gallery */}
<div style={{ width: "100%", height: "600px" }}>
  <CircularGallery />
</div>

{/* TECH STACK TITLE */}
<div style={{ textAlign: "center", marginTop: 64, marginBottom: 40 }}>
  <h2
    style={{
      fontFamily: "'Great Vibes', cursive",
      fontSize: "clamp(2.5rem,5vw,4rem)",
      color: "#6b213f",
      filter: "drop-shadow(0 0 15px rgba(0,0,0,0.25))",
    }}
  >
    Tech Stack
  </h2>
</div>

{/* LOGO LOOP */}
<div
  
  
>
{/* LOGO LOOP */}
<div style={{ width: "100%", overflow: "hidden", padding: "20px 0", marginBottom: "60px" }}>
  <LogoLoop
    speed={80}
    direction="left"
    logoHeight={40}
    gap={48}
    pauseOnHover
    fadeOut
  />
</div>
</div>

   
      <Projects />
      <Certificates />
      <Activities />

     
      <Closing />
      <Footer />
    </>
  );
}
