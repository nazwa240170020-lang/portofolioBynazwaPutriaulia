import React, { useEffect } from "react";

export default function Netbeans() {

    useEffect(() => {

        const script = document.createElement("script");

        script.src =
            "https://cdn.jsdelivr.net/npm/tsparticles@2/tsparticles.bundle.min.js";

        script.onload = () => {

            window.tsParticles.load("particles", {

                fullScreen: { enable: false },

                particles: {
                    number: { value: 80 },

                    color: { value: "#ffffff" },

                    shape: { type: "circle" },

                    opacity: {
                        value: 0.6,
                        random: true,
                    },

                    size: {
                        value: { min: 1, max: 3 },
                    },

                    move: {
                        enable: true,
                        direction: "bottom",
                        speed: 1.2,
                        random: true,
                        straight: false,

                        outModes: {
                            default: "out",
                        },
                    },
                },

                detectRetina: true,
            });
        };

        document.body.appendChild(script);

    }, []);

    return (
        <div
            style={{
                backgroundImage:
                    "url('/img/WhatsApp Image 2026-05-16 at 13.21.24.jpeg')",

                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                backgroundAttachment: "fixed",
            }}

            className="
            min-h-screen
            flex
            items-center
            justify-center
            relative
            overflow-hidden
        "
        >

            {/* STYLE */}
            <style>{`

                #particles {
                    position: fixed;
                    inset: 0;
                    width: 100%;
                    height: 100%;
                    z-index: -1;
                    pointer-events: none;
                }

                #particles canvas {
                    display: block;
                }

                @keyframes float {

                    0%,100%{
                        transform: translateY(0);
                    }

                    50%{
                        transform: translateY(-12px);
                    }
                }

                .animate-float{
                    animation: float 3s ease-in-out infinite;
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

                @keyframes orbit1 {

                    0%{
                        transform:
                        rotate(0deg)
                        translateX(180px)
                        rotate(0deg);
                    }

                    100%{
                        transform:
                        rotate(360deg)
                        translateX(180px)
                        rotate(-360deg);
                    }
                }

                @keyframes orbit2 {

                    0%{
                        transform:
                        rotate(180deg)
                        translateX(150px)
                        rotate(0deg);
                    }

                    100%{
                        transform:
                        rotate(540deg)
                        translateX(150px)
                        rotate(-360deg);
                    }
                }

                .animate-orbit1{
                    animation: orbit1 6s linear infinite;
                }

                .animate-orbit2{
                    animation: orbit2 8s linear infinite;
                }

                .sakura{
                    position: absolute;
                    top: -10%;
                    font-size: 14px;
                    opacity: 0.9;

                    animation:
                    sakuraFall linear forwards;

                    filter:
                    drop-shadow(
                    0 0 6px rgba(255,182,193,0.6)
                    );
                }

                .sakura:nth-child(1){
                    left: 10%;
                    animation-duration: 6s;
                }

                .sakura:nth-child(2){
                    left: 25%;
                    animation-duration: 8s;
                }

                .sakura:nth-child(3){
                    left: 40%;
                    animation-duration: 7s;
                }

                .sakura:nth-child(4){
                    left: 65%;
                    animation-duration: 9s;
                }

                .sakura:nth-child(5){
                    left: 80%;
                    animation-duration: 6.5s;
                }

                @keyframes sakuraFall {

                    0%{
                        transform:
                        translateY(-10vh)
                        translateX(0)
                        rotate(0deg)
                        scale(0.8);

                        opacity: 0;
                    }

                    10%{
                        opacity: 1;
                    }

                    100%{
                        transform:
                        translateY(110vh)
                        translateX(40px)
                        rotate(360deg)
                        scale(1.2);

                        opacity: 0;
                    }
                }

                @keyframes goldGlow {

                    0%{
                        box-shadow:
                        0 0 20px rgba(255,215,0,0.4),
                        0 0 40px rgba(255,215,0,0.5),
                        0 0 60px rgba(255,215,0,0.6);
                    }

                    50%{
                        box-shadow:
                        0 0 35px rgba(255,215,0,0.8),
                        0 0 70px rgba(255,215,0,0.9),
                        0 0 110px rgba(255,215,0,1);
                    }

                    100%{
                        box-shadow:
                        0 0 20px rgba(255,215,0,0.4),
                        0 0 40px rgba(255,215,0,0.5),
                        0 0 60px rgba(255,215,0,0.6);
                    }
                }

                @keyframes shineMove {

                    0%{
                        transform:
                        translateX(-150%)
                        rotate(25deg);
                    }

                    100%{
                        transform:
                        translateX(250%)
                        rotate(25deg);
                    }
                }

                .gold-animated{
                    position: absolute;
                    inset: 0;
                    border-radius: inherit;

                    border:
                    8px solid rgba(255,215,0,0.85);

                    animation:
                    goldGlow 3s ease-in-out infinite;

                    overflow: hidden;
                }

                .gold-animated::before{
                    content: "";

                    position: absolute;

                    top: -40%;
                    left: -60%;

                    width: 40%;
                    height: 180%;

                    background:
                    rgba(255,255,255,0.45);

                    filter: blur(12px);

                    transform: rotate(25deg);

                    animation:
                    shineMove 4s linear infinite;
                }

            `}</style>

            {/* PARTICLES */}
            <div id="particles"></div>

            {/* SAKURA */}
            <div className="sakura">🌸</div>
            <div className="sakura">🌸</div>
            <div className="sakura">🌸</div>
            <div className="sakura">🌸</div>
            <div className="sakura">🌸</div>

            {/* CONTENT */}
            <div className="text-center max-w-5xl w-full px-6 py-10 relative z-10">

                {/* TITLE */}
                <h2
                    className="
                    text-5xl md:text-6xl
                    text-[#6b213f]
                    drop-shadow-lg
                    mb-12
                    animate-float
                    typing-cursor
                    leading-relaxed
                "

                    style={{
                        fontFamily: "'Great Vibes', cursive",
                    }}
                >
                    Rawat Inap RS
                    <br />
                    Berbasis Netbeans
                </h2>

                {/* IMAGE */}
                <div className="relative w-full max-w-2xl mx-auto mb-10">

                    {/* GOLD MAGIC */}
                    <div className="gold-animated rounded-[40px]"></div>

                    {/* ORBIT EFFECT */}
                    <div
                        className="
                        absolute top-1/2 left-1/2
                        w-4 h-4 rounded-full
                        bg-yellow-300 blur-sm
                        animate-orbit1
                    "
                    ></div>

                    <div
                        className="
                        absolute top-1/2 left-1/2
                        w-3 h-3 rounded-full
                        bg-amber-200 blur-sm
                        animate-orbit2
                    "
                    ></div>

                    {/* IMAGE */}
                    <a
                        href="http://localhost/nama_project"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <div
                            className="
                            overflow-hidden
                            rounded-[40px]
                            backdrop-blur-md
                            border border-white/20
                            shadow-[0_0_40px_rgba(255,215,0,0.35)]
                            relative z-10
                        "
                        >
                            <img
                                src="/img/Screenshot (644).png"

                                alt="Rawat Inap Netbeans"

                                className="
                                w-full
                                h-[320px]
                                object-contain
                                bg-white/10
                                hover:scale-105
                                transition duration-700
                            "
                            />
                        </div>
                    </a>
                </div>

                {/* DESCRIPTION */}
                <p
                    className="
                    text-white
                    text-lg
                    leading-relaxed
                    mb-14
                    drop-shadow-md
                "
                >
                    𝐈𝐧𝐢 𝐚𝐝𝐚𝐥𝐚𝐡 𝐭𝐚𝐦𝐩𝐢𝐥𝐚𝐧 𝐟𝐮𝐥𝐥
                    𝐝𝐚𝐫𝐢 𝐩𝐫𝐨𝐣𝐞𝐜𝐭 𝐫𝐚𝐰𝐚𝐭 𝐢𝐧𝐚𝐩
                    𝐫𝐮𝐦𝐚𝐡 𝐬𝐚𝐤𝐢𝐭
                    𝐝𝐞𝐧𝐠𝐚𝐧 𝐝𝐞𝐬𝐚𝐢𝐧
                    𝐦𝐨𝐝𝐞𝐫𝐧 𝐔𝐈 ✨
                    <br /><br />
                    𝐲𝐚𝐧𝐠 𝐝𝐢𝐛𝐚𝐧𝐠𝐮𝐧
                    𝐦𝐞𝐧𝐠𝐠𝐮𝐧𝐚𝐤𝐚𝐧
                    𝐛𝐚𝐡𝐚𝐬𝐚 𝐩𝐞𝐦𝐫𝐨𝐠𝐫𝐚𝐦𝐚𝐧
                    𝐉𝐚𝐯𝐚 𝐝𝐢 𝐍𝐞𝐭𝐁𝐞𝐚𝐧𝐬 💻
                </p>

                {/* BUTTON */}
                <div className="mt-10 flex flex-col items-center gap-4">

                    {/* WHATSAPP */}
                    <a
                        href="https://wa.me/6289654521599"

                        target="_blank"

                        rel="noreferrer"

                        className="
                        inline-flex items-center justify-center gap-2
                        px-7 py-3 rounded-full
                        bg-gradient-to-r
                        from-yellow-100
                        via-amber-200
                        to-[#6b213f]
                        text-[#6b213f]
                        font-medium
                        shadow-md
                        border border-yellow-300/60
                        hover:scale-105
                        hover:shadow-lg
                        transition duration-300
                    "
                    >

                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="18"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                        >
                            <path d="M20.52 3.48A11.86 11.86 0 0 0 12.05 0C5.42 0 .05 5.37.05 12c0 2.12.55 4.2 1.6 6.04L0 24l6.2-1.63A11.9 11.9 0 0 0 12 24c6.63 0 12-5.37 12-12 0-3.18-1.24-6.17-3.48-8.52ZM12 22a9.9 9.9 0 0 1-5.07-1.39l-.36-.21-3.68.97.98-3.59-.23-.37A9.9 9.9 0 1 1 12 22Z" />
                        </svg>

                        Info Lebih Lanjut Hubungi Saya
                    </a>

                    {/* BACK */}
                    <a
                        href="/#project"

                        className="
                        inline-block
                        px-6 py-2
                        rounded-full
                        text-[#5a2a3a]
                        bg-gradient-to-r
                        from-rose-200
                        via-amber-100
                        to-orange-100
                        shadow-sm
                        border border-white/30
                        hover:shadow-md
                        hover:scale-105
                        transition duration-300
                    "
                    >
                        ← Kembali
                    </a>

                </div>
            </div>
        </div>
    );
}