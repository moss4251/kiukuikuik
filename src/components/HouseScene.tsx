import React from 'react';

interface HouseSceneProps {
  onStartTrip: () => void;
}

export const HouseScene: React.FC<HouseSceneProps> = ({ onStartTrip }) => {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden select-none">
      {/* Sky & Garden Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-300 via-sky-100 to-amber-50" />

      {/* Sun */}
      <div className="absolute top-8 right-16 w-24 h-24 rounded-full bg-amber-300/80 blur-[2px] shadow-[0_0_50px_#fde047]" />

      {/* Fluffy clouds */}
      <div className="absolute top-12 left-20 w-36 h-12 bg-white/70 rounded-full blur-[1px] animate-[floatGentle_6s_ease-in-out_infinite]" />
      <div className="absolute top-20 right-48 w-44 h-14 bg-white/60 rounded-full blur-[1px] animate-[floatGentle_7s_ease-in-out_infinite_reverse]" />

      {/* Garden Grass & Stepping Stones */}
      <div className="absolute bottom-0 inset-x-0 h-48 bg-gradient-to-t from-emerald-600 via-green-500 to-lime-400">
        <svg
          viewBox="0 0 1000 120"
          className="absolute -top-12 left-0 w-full h-14 overflow-visible"
          preserveAspectRatio="none"
        >
          <path
            d="M0 60 Q250 20, 500 50 T1000 30 L1000 120 L0 120 Z"
            fill="#84cc16"
          />
        </svg>

        {/* Stone Path */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-32 flex flex-col items-center justify-around opacity-80">
          <div className="w-24 h-7 rounded-full bg-stone-300 border-2 border-stone-400 shadow-sm rotate-3" />
          <div className="w-28 h-8 rounded-full bg-stone-300 border-2 border-stone-400 shadow-sm -rotate-2" />
          <div className="w-32 h-9 rounded-full bg-stone-300 border-2 border-stone-400 shadow-sm rotate-1" />
        </div>
      </div>

      {/* House Front Façade (Left / Center) */}
      <div className="absolute bottom-28 left-12 w-[420px] max-w-[45vw] drop-shadow-2xl">
        <svg viewBox="0 0 400 360" className="w-full h-full overflow-visible">
          {/* Triangular Roof with Tiles */}
          <polygon points="200,10 10,130 390,130" fill="#dc2626" stroke="#991b1b" strokeWidth="3" />
          <path
            d="M60 95 Q200 45, 340 95 M100 65 Q200 30, 300 65"
            stroke="#f87171"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Roof Ridge */}
          <polygon points="190,0 210,0 215,20 185,20" fill="#7f1d1d" />

          {/* House Wall */}
          <rect x="40" y="130" width="320" height="230" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" rx="4" />

          {/* Wooden Door */}
          <rect x="155" y="190" width="90" height="170" fill="#b45309" stroke="#78350f" strokeWidth="3" rx="6" />
          <rect x="165" y="202" width="70" height="65" fill="#d97706" rx="4" />
          <rect x="165" y="280" width="70" height="65" fill="#d97706" rx="4" />
          <circle cx="230" cy="275" r="4.5" fill="#fde047" stroke="#854d0e" strokeWidth="1" />

          {/* Window on Left */}
          <rect x="65" y="165" width="65" height="75" fill="#bae6fd" stroke="#0284c7" strokeWidth="2.5" rx="4" />
          {/* Curtains */}
          <path d="M65 165 Q80 180, 65 240 L97 165 Z" fill="#fda4af" opacity="0.9" />
          <path d="M130 165 Q115 180, 130 240 L98 165 Z" fill="#fda4af" opacity="0.9" />
          {/* Window pane cross */}
          <line x1="97" y1="165" x2="97" y2="240" stroke="#0284c7" strokeWidth="2" />
          <line x1="65" y1="202" x2="130" y2="202" stroke="#0284c7" strokeWidth="2" />

          {/* Flower box under window */}
          <rect x="58" y="240" width="79" height="18" fill="#78350f" rx="3" />
          <circle cx="70" cy="236" r="6" fill="#f43f5e" />
          <circle cx="85" cy="234" r="7" fill="#fbbf24" />
          <circle cx="100" cy="235" r="6.5" fill="#ec4899" />
          <circle cx="115" cy="236" r="6" fill="#a855f7" />
          <circle cx="125" cy="237" r="5" fill="#f43f5e" />

          {/* Potted plant beside door */}
          <ellipse cx="265" cy="350" rx="14" ry="7" fill="#78350f" />
          <path d="M255 350 L258 325 L272 325 L275 350 Z" fill="#b45309" stroke="#78350f" strokeWidth="1.5" />
          <circle cx="265" cy="316" r="16" fill="#22c55e" />
          <circle cx="260" cy="310" r="12" fill="#4ade80" />
        </svg>
      </div>

      {/* Characters in Front of Room: 淘气 (Left) & 笑笑 (Right) */}
      <div className="absolute bottom-16 right-[14%] flex items-end gap-16 md:gap-24">
        {/* 淘气 (Boy) */}
        <div className="relative flex flex-col items-center animate-[bounceSlight_4s_ease-in-out_infinite]">
          {/* Speech Bubble 淘气: "不如今天我们去公园玩吧。" */}
          <div className="absolute -top-28 -left-12 sm:-left-20 bg-white/95 backdrop-blur-sm border-2 border-amber-400 shadow-xl rounded-2xl px-5 py-3 text-slate-800 font-bold text-base sm:text-lg whitespace-nowrap z-30 transition-transform animate-[floatGentle_3s_ease-in-out_infinite]">
            不如今天我们去公园玩吧。
            {/* Bubble arrow pointing to 淘气 */}
            <div className="absolute -bottom-3 left-28 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[12px] border-t-amber-400" />
            <div className="absolute -bottom-[9px] left-28 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[10px] border-t-white" />
          </div>

          <img
            src="/assets/boy-stand.png"
            alt="淘气"
            className="w-36 sm:w-44 h-auto drop-shadow-xl select-none pointer-events-none transform hover:scale-105 transition-transform"
          />
        </div>

        {/* 笑笑 (Girl) */}
        <div className="relative flex flex-col items-center animate-[bounceSlight_4s_ease-in-out_infinite_0.5s]">
          {/* Speech Bubble 笑笑: "可以啊，我们出发吧。" */}
          <div className="absolute -top-28 -right-8 sm:-right-16 bg-white/95 backdrop-blur-sm border-2 border-rose-400 shadow-xl rounded-2xl px-5 py-3 text-slate-800 font-bold text-base sm:text-lg whitespace-nowrap z-30 transition-transform animate-[floatGentle_3s_ease-in-out_infinite_0.8s]">
            可以啊，我们出发吧。
            {/* Bubble arrow pointing to 笑笑 */}
            <div className="absolute -bottom-3 left-16 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[12px] border-t-rose-400" />
            <div className="absolute -bottom-[9px] left-16 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[10px] border-t-white" />
          </div>

          <img
            src="/assets/girl-stand.png"
            alt="笑笑"
            className="w-36 sm:w-44 h-auto drop-shadow-xl select-none pointer-events-none transform hover:scale-105 transition-transform"
          />
        </div>
      </div>

      {/* Bottom Center Step Button: "出发" */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-40">
        <button
          onClick={onStartTrip}
          className="group relative px-8 py-3.5 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white font-bold text-xl rounded-full shadow-[0_10px_25px_-5px_rgba(249,115,22,0.5)] hover:shadow-[0_15px_30px_-5px_rgba(249,115,22,0.7)] hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center gap-2 border-2 border-white/60"
        >
          <span>出发</span>
          <span className="text-2xl transition-transform group-hover:translate-x-1">→</span>
        </button>
      </div>
    </div>
  );
};
