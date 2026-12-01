import React from 'react';

interface ParkBackgroundProps {
  hivePos: { x: number; y: number }; // percentage coords, e.g. x: 78, y: 34
  isOneBeePeeking?: boolean;
}

export const ParkBackground: React.FC<ParkBackgroundProps> = ({ hivePos, isOneBeePeeking = false }) => {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden select-none pointer-events-none">
      {/* Sky Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#7dd3fc] via-[#bae6fd] to-[#fef08a]/40" />

      {/* Sun & Rays */}
      <div className="absolute top-6 left-12 w-28 h-28 rounded-full bg-gradient-to-tr from-amber-200 to-yellow-100 opacity-90 blur-[1px] shadow-[0_0_60px_#fde047]" />

      {/* Distant Rolling Hills */}
      <svg
        className="absolute bottom-0 left-0 w-full h-72 preserve-3d"
        viewBox="0 0 1200 320"
        fill="none"
        preserveAspectRatio="none"
      >
        {/* Far light green mountain */}
        <path
          d="M0 240 Q300 120, 600 200 T1200 180 L1200 320 L0 320 Z"
          fill="#86efac"
          opacity="0.65"
        />
        {/* Mid hills */}
        <path
          d="M0 220 Q200 160, 480 230 T1000 210 Q1120 180, 1200 220 L1200 320 L0 320 Z"
          fill="#4ade80"
          opacity="0.8"
        />
        {/* Foreground main lush lawn */}
        <path
          d="M0 230 Q250 190, 550 240 T1200 220 L1200 320 L0 320 Z"
          fill="#22c55e"
        />
        {/* Lawn shadow / depth overlay */}
        <path
          d="M0 265 Q350 240, 750 280 T1200 260 L1200 320 L0 320 Z"
          fill="#16a34a"
          opacity="0.9"
        />
      </svg>

      {/* Wildflowers on the grass */}
      <div className="absolute bottom-6 left-16 flex gap-6 opacity-90">
        <span className="text-xl">🌼</span>
        <span className="text-sm">🌸</span>
        <span className="text-lg">🌻</span>
      </div>
      <div className="absolute bottom-8 left-[35%] flex gap-8 opacity-90">
        <span className="text-base">🌷</span>
        <span className="text-xl">🌼</span>
        <span className="text-sm">🌸</span>
      </div>
      <div className="absolute bottom-5 right-[30%] flex gap-6 opacity-90">
        <span className="text-lg">🌻</span>
        <span className="text-base">🌼</span>
        <span className="text-sm">🌷</span>
      </div>

      {/* Large Big Leafy Tree on Right */}
      <div className="absolute right-0 top-0 w-[42%] h-full pointer-events-none">
        <svg
          viewBox="0 0 500 650"
          className="w-full h-full overflow-visible drop-shadow-xl"
          fill="none"
          preserveAspectRatio="xMaxYMid meet"
        >
          <defs>
            <linearGradient id="trunk-grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#78350f" />
              <stop offset="40%" stopColor="#92400e" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>
            <radialGradient id="foliage-1" cx="40%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#86efac" />
              <stop offset="60%" stopColor="#22c55e" />
              <stop offset="100%" stopColor="#15803d" />
            </radialGradient>
            <radialGradient id="foliage-2" cx="30%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#4ade80" />
              <stop offset="70%" stopColor="#16a34a" />
              <stop offset="100%" stopColor="#166534" />
            </radialGradient>
            {/* Beehive Honeycomb Gradient */}
            <linearGradient id="hive-body" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="35%" stopColor="#facc15" />
              <stop offset="70%" stopColor="#eab308" />
              <stop offset="100%" stopColor="#ca8a04" />
            </linearGradient>
          </defs>

          {/* Tree Trunk & Branches */}
          <path
            d="M360 650 Q350 480, 330 380 Q320 320, 260 270 Q210 230, 160 220 L160 235 Q200 245, 250 280 Q290 320, 310 390 Q330 520, 340 650 Z"
            fill="url(#trunk-grad)"
          />
          {/* Sub-branch reaching left holding the beehive */}
          <path
            d="M260 275 Q210 270, 180 285 L180 295 Q210 280, 260 285 Z"
            fill="url(#trunk-grad)"
          />
          {/* Main trunk continuation up */}
          <path
            d="M330 380 Q340 280, 360 180 L380 185 Q360 270, 350 380 Z"
            fill="url(#trunk-grad)"
          />

          {/* Lush Foliage Clouds */}
          {/* Back layers */}
          <ellipse cx="280" cy="180" rx="140" ry="110" fill="url(#foliage-2)" opacity="0.9" />
          <ellipse cx="400" cy="150" rx="130" ry="100" fill="url(#foliage-2)" opacity="0.9" />
          <ellipse cx="220" cy="220" rx="100" ry="70" fill="url(#foliage-2)" opacity="0.9" />

          {/* Front layers */}
          <ellipse cx="300" cy="160" rx="120" ry="90" fill="url(#foliage-1)" />
          <ellipse cx="380" cy="200" rx="110" ry="85" fill="url(#foliage-1)" />
          <ellipse cx="230" cy="190" rx="90" ry="75" fill="url(#foliage-1)" />
          <ellipse cx="340" cy="110" rx="110" ry="70" fill="url(#foliage-1)" />

          {/* Subtle leaves highlights */}
          <circle cx="260" cy="140" r="15" fill="#bbf7d0" opacity="0.6" />
          <circle cx="340" cy="130" r="18" fill="#bbf7d0" opacity="0.6" />
          <circle cx="210" cy="180" r="12" fill="#bbf7d0" opacity="0.6" />
        </svg>
      </div>

      {/* Beehive (蜂巢) Component positioned accurately */}
      <div
        className="absolute transition-all duration-300 drop-shadow-2xl"
        style={{
          left: `${hivePos.x}%`,
          top: `${hivePos.y}%`,
          transform: 'translate(-50%, -20%)',
          width: '84px',
          height: '110px',
        }}
      >
        <svg viewBox="0 0 100 130" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="hive-rung" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>
            <radialGradient id="hive-hole-grad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#18181b" />
              <stop offset="70%" stopColor="#27272a" />
              <stop offset="100%" stopColor="#451a03" />
            </radialGradient>
          </defs>

          {/* Rope hanging from branch */}
          <line x1="50" y1="0" x2="50" y2="24" stroke="#78350f" strokeWidth="3.5" strokeLinecap="round" />

          {/* Beehive body: segmented woven golden domes */}
          {/* Top layer */}
          <ellipse cx="50" cy="30" rx="22" ry="12" fill="url(#hive-rung)" stroke="#92400e" strokeWidth="1.2" />
          {/* Layer 2 */}
          <ellipse cx="50" cy="45" rx="34" ry="15" fill="url(#hive-rung)" stroke="#92400e" strokeWidth="1.2" />
          {/* Layer 3 (widest) */}
          <ellipse cx="50" cy="62" rx="42" ry="17" fill="url(#hive-rung)" stroke="#92400e" strokeWidth="1.2" />
          {/* Layer 4 */}
          <ellipse cx="50" cy="80" rx="36" ry="16" fill="url(#hive-rung)" stroke="#92400e" strokeWidth="1.2" />
          {/* Bottom dome */}
          <ellipse cx="50" cy="98" rx="25" ry="14" fill="url(#hive-rung)" stroke="#92400e" strokeWidth="1.2" />

          {/* Cute Honey Drips */}
          <path d="M64 80 Q66 94, 64 96 Q62 94, 64 80 Z" fill="#facc15" />

          {/* Beehive Entrance Hole */}
          <ellipse
            cx="50"
            cy="72"
            rx="14"
            ry="12"
            fill="url(#hive-hole-grad)"
            stroke="#78350f"
            strokeWidth="1.8"
          />

          {/* Inner dark depth */}
          <ellipse cx="50" cy="74" rx="10" ry="8" fill="#09090b" />
        </svg>

        {/* The one peeking bee if paused */}
        {isOneBeePeeking && (
          <div
            className="absolute left-1/2 -translate-x-1/2"
            style={{
              top: '52px',
              zIndex: 30,
            }}
          >
            {/* Peeking bee container */}
            <div className="animate-[floatGentle_2s_ease-in-out_infinite]">
              <svg viewBox="0 0 44 44" className="w-10 h-10 drop-shadow-md overflow-visible">
                {/* Antennae */}
                <path d="M19 16 Q16 6, 11 7" stroke="#27272a" strokeWidth="1.6" strokeLinecap="round" />
                <circle cx="11" cy="7" r="1.8" fill="#27272a" />
                <path d="M25 16 Q28 6, 33 7" stroke="#27272a" strokeWidth="1.6" strokeLinecap="round" />
                <circle cx="33" cy="7" r="1.8" fill="#27272a" />

                {/* Head */}
                <ellipse cx="22" cy="26" rx="14" ry="13" fill="#facc15" stroke="#ca8a04" strokeWidth="1" />

                {/* Striped crown */}
                <path d="M11 20 Q22 15, 33 20 Q22 17, 11 20 Z" fill="#27272a" />

                {/* Blinking eyes */}
                <circle cx="17" cy="25" r="3.2" fill="#18181b" />
                <circle cx="18" cy="24" r="1.1" fill="#ffffff" />
                <circle cx="27" cy="25" r="3.2" fill="#18181b" />
                <circle cx="28" cy="24" r="1.1" fill="#ffffff" />

                {/* Blushes */}
                <ellipse cx="14" cy="30" rx="2.5" ry="1.5" fill="#fb7185" opacity="0.8" />
                <ellipse cx="30" cy="30" rx="2.5" ry="1.5" fill="#fb7185" opacity="0.8" />

                {/* Smile */}
                <path d="M20 30 Q22 33, 24 30" stroke="#854d0e" strokeWidth="1.3" strokeLinecap="round" />

                {/* Cute little front paws holding the rim of the hive hole */}
                <ellipse cx="16" cy="37" rx="3.5" ry="2.2" fill="#fde047" stroke="#ca8a04" strokeWidth="0.8" />
                <ellipse cx="28" cy="37" rx="3.5" ry="2.2" fill="#fde047" stroke="#ca8a04" strokeWidth="0.8" />
              </svg>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
