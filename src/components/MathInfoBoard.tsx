import React, { useState } from 'react';
import { BirdSprite, DragonflySprite, ButterflySprite, BeeSprite } from './AnimalSprites';
import { playChime } from '../utils/audio';

export const MathInfoBoard: React.FC = () => {
  const [selectedAnimal, setSelectedAnimal] = useState<string | null>(null);

  const mathData = [
    {
      id: 'dragonfly',
      label: '12只',
      renderIcon: () => <DragonflySprite size={38} />,
      badgeBg: 'bg-teal-500 text-white',
      border: 'border-teal-300 hover:border-teal-500',
      activeBg: 'bg-teal-50 ring-2 ring-teal-300',
    },
    {
      id: 'butterfly',
      label: '4只',
      renderIcon: () => <ButterflySprite size={38} />,
      badgeBg: 'bg-rose-500 text-white',
      border: 'border-rose-300 hover:border-rose-500',
      activeBg: 'bg-rose-50 ring-2 ring-rose-300',
    },
    {
      id: 'bird',
      label: '9只',
      renderIcon: () => <BirdSprite size={38} />,
      badgeBg: 'bg-sky-500 text-white',
      border: 'border-sky-300 hover:border-sky-500',
      activeBg: 'bg-sky-50 ring-2 ring-sky-300',
    },
    {
      id: 'bee',
      label: '我们的只数是小鸟的三倍',
      renderIcon: () => <BeeSprite size={34} />,
      badgeBg: 'bg-amber-500 text-white',
      border: 'border-amber-300 hover:border-amber-500',
      activeBg: 'bg-amber-50 ring-2 ring-amber-300',
    },
  ];

  const handleSelect = (id: string) => {
    playChime(id === 'bee' ? 659.25 : 523.25, 0.2);
    setSelectedAnimal(selectedAnimal === id ? null : id);
  };

  return (
    <div className="relative w-full h-full p-3 sm:p-5 flex flex-col justify-between select-none bg-gradient-to-b from-amber-50/60 via-white/80 to-amber-50/50">
      {/* Grid of Math Information Cards */}
      <div className="flex flex-col gap-2 sm:gap-2.5 mt-1">
        {mathData.map((item) => {
          const isSelected = selectedAnimal === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleSelect(item.id)}
              className={`w-full p-2 sm:p-2.5 rounded-xl border-2 transition-all cursor-pointer flex items-center justify-between shadow-xs ${
                isSelected ? item.activeBg : `bg-white/95 ${item.border}`
              } hover:scale-[1.01] active:scale-[0.99]`}
            >
              {/* Left: Animal Icon */}
              <div className="w-12 h-10 flex items-center justify-center shrink-0">
                {item.renderIcon()}
              </div>

              {/* Right: Math Information Badge */}
              <div className="flex items-center gap-1.5 ml-2">
                <span
                  className={`px-3 py-1 rounded-lg text-xs sm:text-sm md:text-base font-extrabold shadow-xs ${item.badgeBg}`}
                >
                  {item.label}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* 淘气 & 笑笑 at the Bottom of Left Page */}
      <div className="flex items-end justify-center gap-8 mt-auto -mb-1">
        <div className="flex flex-col items-center">
          <img
            src="/assets/boy-stand.png"
            alt="淘气"
            className="w-16 sm:w-20 h-auto drop-shadow-md select-none pointer-events-none"
          />
        </div>
        <div className="flex flex-col items-center">
          <img
            src="/assets/girl-stand.png"
            alt="笑笑"
            className="w-16 sm:w-20 h-auto drop-shadow-md select-none pointer-events-none"
          />
        </div>
      </div>
    </div>
  );
};
