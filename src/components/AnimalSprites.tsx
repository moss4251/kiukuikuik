import React from 'react';

// Dragonfly (蜻蜓)
export const DragonflySprite: React.FC<{ size?: number; className?: string }> = ({ size = 40, className = '' }) => {
  return (
    <div
      style={{ width: size, height: size * 0.8 }}
      className={`relative select-none pointer-events-none ${className}`}
    >
      <svg
        viewBox="0 0 100 80"
        className="w-full h-full drop-shadow-md overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="df-body" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="50%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
          <linearGradient id="df-wing" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.45" />
          </linearGradient>
        </defs>

        {/* Wings - Left pair */}
        <g className="origin-[50px_35px] animate-[pulse_0.12s_ease-in-out_infinite_alternate]">
          <ellipse
            cx="28"
            cy="24"
            rx="26"
            ry="7"
            transform="rotate(-22 28 24)"
            fill="url(#df-wing)"
            stroke="#38bdf8"
            strokeWidth="0.8"
          />
          <ellipse
            cx="32"
            cy="36"
            rx="22"
            ry="6"
            transform="rotate(-10 32 36)"
            fill="url(#df-wing)"
            stroke="#38bdf8"
            strokeWidth="0.8"
          />
        </g>

        {/* Wings - Right pair */}
        <g className="origin-[50px_35px] animate-[pulse_0.12s_ease-in-out_infinite_alternate]">
          <ellipse
            cx="72"
            cy="24"
            rx="26"
            ry="7"
            transform="rotate(22 72 24)"
            fill="url(#df-wing)"
            stroke="#38bdf8"
            strokeWidth="0.8"
          />
          <ellipse
            cx="68"
            cy="36"
            rx="22"
            ry="6"
            transform="rotate(10 68 36)"
            fill="url(#df-wing)"
            stroke="#38bdf8"
            strokeWidth="0.8"
          />
        </g>

        {/* Tail / Abdomen */}
        <path
          d="M50 35 L50 76"
          stroke="url(#df-body)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* Thorax */}
        <ellipse cx="50" cy="33" rx="4.5" ry="7" fill="url(#df-body)" />
        {/* Head */}
        <ellipse cx="50" cy="22" rx="6" ry="4.5" fill="#0891b2" />
        {/* Large green-golden compound eyes */}
        <circle cx="45" cy="21" r="3.2" fill="#22c55e" stroke="#15803d" strokeWidth="0.6" />
        <circle cx="55" cy="21" r="3.2" fill="#22c55e" stroke="#15803d" strokeWidth="0.6" />
        <circle cx="44.2" cy="20.2" r="1.1" fill="#ffffff" />
        <circle cx="54.2" cy="20.2" r="1.1" fill="#ffffff" />
      </svg>
    </div>
  );
};

// Butterfly (蝴蝶)
export const ButterflySprite: React.FC<{ size?: number; className?: string }> = ({ size = 42, className = '' }) => {
  return (
    <div
      style={{ width: size, height: size * 0.9 }}
      className={`relative select-none pointer-events-none perspective-[300px] ${className}`}
    >
      <svg
        viewBox="0 0 100 90"
        className="w-full h-full drop-shadow-md overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="bf-wing-l" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f43f5e" />
            <stop offset="50%" stopColor="#fb923c" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>
          <linearGradient id="bf-wing-r" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f43f5e" />
            <stop offset="50%" stopColor="#fb923c" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>
        </defs>

        {/* Left Wing (flapping) */}
        <g className="origin-[50px_45px] animate-[butterflyFlap_0.32s_ease-in-out_infinite_alternate]">
          <path
            d="M50 45 C40 18, 12 10, 8 28 C4 42, 22 55, 50 48"
            fill="url(#bf-wing-l)"
            stroke="#e11d48"
            strokeWidth="1.2"
          />
          <path
            d="M50 48 C30 52, 16 66, 22 80 C28 90, 44 82, 50 56"
            fill="url(#bf-wing-l)"
            stroke="#e11d48"
            strokeWidth="1.2"
          />
          {/* Wing dots */}
          <circle cx="22" cy="30" r="4" fill="#ffffff" opacity="0.9" />
          <circle cx="34" cy="22" r="3" fill="#ffffff" opacity="0.9" />
          <circle cx="28" cy="72" r="3.2" fill="#ffffff" opacity="0.9" />
        </g>

        {/* Right Wing (flapping) */}
        <g className="origin-[50px_45px] animate-[butterflyFlap_0.32s_ease-in-out_infinite_alternate]">
          <path
            d="M50 45 C60 18, 88 10, 92 28 C96 42, 78 55, 50 48"
            fill="url(#bf-wing-r)"
            stroke="#e11d48"
            strokeWidth="1.2"
          />
          <path
            d="M50 48 C70 52, 84 66, 78 80 C72 90, 56 82, 50 56"
            fill="url(#bf-wing-r)"
            stroke="#e11d48"
            strokeWidth="1.2"
          />
          {/* Wing dots */}
          <circle cx="78" cy="30" r="4" fill="#ffffff" opacity="0.9" />
          <circle cx="66" cy="22" r="3" fill="#ffffff" opacity="0.9" />
          <circle cx="72" cy="72" r="3.2" fill="#ffffff" opacity="0.9" />
        </g>

        {/* Body */}
        <ellipse cx="50" cy="48" rx="3.5" ry="16" fill="#3f3f46" />
        <ellipse cx="50" cy="28" rx="4" ry="4" fill="#27272a" />
        {/* Antennae */}
        <path d="M48 25 Q42 12, 34 10" stroke="#27272a" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="34" cy="10" r="2" fill="#fb923c" />
        <path d="M52 25 Q58 12, 66 10" stroke="#27272a" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="66" cy="10" r="2" fill="#fb923c" />
      </svg>
    </div>
  );
};

// Bird (小鸟)
export const BirdSprite: React.FC<{ size?: number; className?: string }> = ({ size = 44, className = '' }) => {
  return (
    <div
      style={{ width: size, height: size * 0.75 }}
      className={`relative select-none pointer-events-none ${className}`}
    >
      <svg
        viewBox="0 0 100 75"
        className="w-full h-full drop-shadow-md overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="bird-body" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="60%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#0369a1" />
          </linearGradient>
          <linearGradient id="bird-belly" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>

        {/* Tail feathers */}
        <path d="M22 45 L5 38 L14 48 L4 46 L18 52 Z" fill="#0369a1" />

        {/* Body */}
        <ellipse cx="52" cy="46" rx="28" ry="18" fill="url(#bird-body)" />

        {/* Belly */}
        <path d="M38 52 Q56 64, 72 50 Q56 50, 38 52 Z" fill="url(#bird-belly)" />

        {/* Flapping Wing */}
        <g className="origin-[48px_40px] animate-[birdWing_0.24s_ease-in-out_infinite_alternate]">
          <path
            d="M48 40 Q32 15, 20 28 Q36 34, 48 40 Z"
            fill="#0ea5e9"
            stroke="#0284c7"
            strokeWidth="1.2"
          />
        </g>

        {/* Head */}
        <circle cx="74" cy="34" r="14" fill="url(#bird-body)" />
        {/* Eye */}
        <circle cx="78" cy="30" r="3.8" fill="#ffffff" />
        <circle cx="79" cy="30" r="2.2" fill="#18181b" />
        <circle cx="79.8" cy="29.2" r="0.8" fill="#ffffff" />

        {/* Beak */}
        <polygon points="86,32 99,37 86,41" fill="#f97316" />
      </svg>
    </div>
  );
};

// Bee (蜜蜂)
export const BeeSprite: React.FC<{ size?: number; className?: string }> = ({ size = 32, className = '' }) => {
  return (
    <div
      style={{ width: size, height: size * 0.8 }}
      className={`relative select-none pointer-events-none ${className}`}
    >
      <svg
        viewBox="0 0 80 64"
        className="w-full h-full drop-shadow-sm overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="bee-wing" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#bae6fd" stopOpacity="0.45" />
          </linearGradient>
        </defs>

        {/* Flapping Wings */}
        <g className="origin-[38px_25px] animate-[pulse_0.1s_ease-in-out_infinite_alternate]">
          <ellipse
            cx="32"
            cy="15"
            rx="14"
            ry="7"
            transform="rotate(-30 32 15)"
            fill="url(#bee-wing)"
            stroke="#93c5fd"
            strokeWidth="0.8"
          />
          <ellipse
            cx="44"
            cy="15"
            rx="14"
            ry="7"
            transform="rotate(30 44 15)"
            fill="url(#bee-wing)"
            stroke="#93c5fd"
            strokeWidth="0.8"
          />
        </g>

        {/* Stinger */}
        <polygon points="12,38 4,38 12,41" fill="#18181b" />

        {/* Bee Oval Body */}
        <g>
          {/* Base Yellow */}
          <ellipse cx="38" cy="40" rx="24" ry="16" fill="#facc15" />

          {/* Black Stripes */}
          <path d="M28 26 Q24 40, 28 54 L34 54 Q30 40, 34 26 Z" fill="#27272a" />
          <path d="M42 24 Q38 40, 42 56 L48 56 Q44 40, 48 24 Z" fill="#27272a" />
        </g>

        {/* Head */}
        <circle cx="56" cy="38" r="11" fill="#facc15" stroke="#eab308" strokeWidth="0.8" />

        {/* Cute eye */}
        <circle cx="60" cy="35" r="3" fill="#18181b" />
        <circle cx="61" cy="34" r="1" fill="#ffffff" />

        {/* Blush cheek */}
        <ellipse cx="58" cy="42" rx="2.4" ry="1.4" fill="#fb7185" opacity="0.8" />

        {/* Antennae */}
        <path d="M58 28 Q62 18, 66 18" stroke="#27272a" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="66" cy="18" r="1.6" fill="#27272a" />
        <path d="M54 28 Q56 16, 52 14" stroke="#27272a" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="52" cy="14" r="1.6" fill="#27272a" />
      </svg>
    </div>
  );
};

// Peeking Bee (only one bee peeks out of hive)
export const BeePeekingSprite: React.FC<{ size?: number; className?: string }> = ({ size = 28, className = '' }) => {
  return (
    <div
      style={{ width: size, height: size }}
      className={`relative select-none pointer-events-none animate-bounce duration-1000 ${className}`}
    >
      <svg
        viewBox="0 0 60 60"
        className="w-full h-full drop-shadow-md overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Antennae */}
        <path d="M26 22 Q22 10, 16 10" stroke="#27272a" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="16" cy="10" r="2" fill="#27272a" />
        <path d="M34 22 Q38 10, 44 10" stroke="#27272a" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="44" cy="10" r="2" fill="#27272a" />

        {/* Head */}
        <ellipse cx="30" cy="36" rx="16" ry="15" fill="#facc15" stroke="#ca8a04" strokeWidth="1.2" />

        {/* Yellow/Black fuzzy top */}
        <path d="M18 28 Q30 22, 42 28 Q30 25, 18 28 Z" fill="#27272a" />

        {/* Two big cute eyes */}
        <circle cx="23" cy="35" r="4.2" fill="#18181b" />
        <circle cx="24.2" cy="33.8" r="1.5" fill="#ffffff" />

        <circle cx="37" cy="35" r="4.2" fill="#18181b" />
        <circle cx="38.2" cy="33.8" r="1.5" fill="#ffffff" />

        {/* Blush cheeks */}
        <ellipse cx="19" cy="42" rx="3" ry="1.8" fill="#fb7185" opacity="0.85" />
        <ellipse cx="41" cy="42" rx="3" ry="1.8" fill="#fb7185" opacity="0.85" />

        {/* Cute little smile */}
        <path d="M28 41 Q30 44, 32 41" stroke="#854d0e" strokeWidth="1.5" strokeLinecap="round" />

        {/* Tiny paws resting on the rim */}
        <ellipse cx="22" cy="50" rx="4" ry="2.5" fill="#fde047" stroke="#ca8a04" strokeWidth="0.8" />
        <ellipse cx="38" cy="50" rx="4" ry="2.5" fill="#fde047" stroke="#ca8a04" strokeWidth="0.8" />
      </svg>
    </div>
  );
};

// Ant (蚂蚁)
export const AntSprite: React.FC<{ size?: number; className?: string }> = ({ size = 26, className = '' }) => {
  return (
    <div
      style={{ width: size, height: size * 0.75 }}
      className={`relative select-none pointer-events-none ${className}`}
    >
      <svg
        viewBox="0 0 60 45"
        className="w-full h-full drop-shadow-xs overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Legs */}
        <path d="M22 24 L14 36 M26 24 L24 38 M30 24 L36 36 M34 24 L44 34" stroke="#451a03" strokeWidth="1.6" strokeLinecap="round" />
        {/* Antennae */}
        <path d="M44 14 Q48 6, 54 8 M42 14 Q44 4, 48 4" stroke="#451a03" strokeWidth="1.4" strokeLinecap="round" />
        {/* Abdomen (Rear) */}
        <ellipse cx="14" cy="22" rx="9" ry="7" fill="#78350f" stroke="#451a03" strokeWidth="1" />
        {/* Thorax (Middle) */}
        <ellipse cx="26" cy="22" rx="5" ry="4.5" fill="#92400e" stroke="#451a03" strokeWidth="1" />
        {/* Head */}
        <ellipse cx="38" cy="19" rx="6.5" ry="5.5" fill="#78350f" stroke="#451a03" strokeWidth="1" />
        {/* Eye */}
        <circle cx="40" cy="18" r="1.5" fill="#ffffff" />
        <circle cx="40.5" cy="17.8" r="0.9" fill="#18181b" />
      </svg>
    </div>
  );
};

