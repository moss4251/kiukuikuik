import React, { useState } from 'react';
import { BirdSprite, DragonflySprite, ButterflySprite, BeeSprite } from './AnimalSprites';
import { playChime } from '../utils/audio';

interface AnimalCardsDockProps {
  onSelectAnimal?: (animal: string) => void;
}

export const AnimalCardsDock: React.FC<AnimalCardsDockProps> = ({ onSelectAnimal }) => {
  const [selected, setSelected] = useState<string | null>(null);

  const cards = [
    {
      id: 'bird',
      label: '9只',
      renderIcon: () => <BirdSprite size={48} />,
      badgeColor: 'bg-sky-500 text-white',
      borderColor: 'border-sky-400 hover:border-sky-500',
      activeBg: 'bg-sky-50 ring-4 ring-sky-300',
    },
    {
      id: 'dragonfly',
      label: '12只',
      renderIcon: () => <DragonflySprite size={44} />,
      badgeColor: 'bg-teal-500 text-white',
      borderColor: 'border-teal-400 hover:border-teal-500',
      activeBg: 'bg-teal-50 ring-4 ring-teal-300',
    },
    {
      id: 'butterfly',
      label: '4只',
      renderIcon: () => <ButterflySprite size={46} />,
      badgeColor: 'bg-rose-500 text-white',
      borderColor: 'border-rose-400 hover:border-rose-500',
      activeBg: 'bg-rose-50 ring-4 ring-rose-300',
    },
    {
      id: 'bee',
      label: '我们的只数是小鸟的三倍',
      renderIcon: () => <BeeSprite size={42} />,
      badgeColor: 'bg-amber-500 text-white',
      borderColor: 'border-amber-400 hover:border-amber-500',
      activeBg: 'bg-amber-50 ring-4 ring-amber-300',
    },
  ];

  const handleCardClick = (id: string) => {
    playChime(id === 'bee' ? 659.25 : 523.25, 0.25);
    setSelected(id);
    if (onSelectAnimal) {
      onSelectAnimal(id);
    }
  };

  return (
    <div className="absolute right-6 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-3 max-w-[280px] pointer-events-auto select-none">
      {cards.map((card) => {
        const isSelected = selected === card.id;

        return (
          <div key={card.id} className="relative flex items-center justify-end">
            {/* Feedback Popover Bubble if selected */}
            {isSelected && (
              <div className="absolute right-[88px] whitespace-nowrap bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-xl border-2 border-slate-200 text-slate-800 font-extrabold text-base md:text-lg animate-[floatGentle_3s_ease-in-out_infinite] z-40 flex items-center gap-2">
                <span className={`px-2.5 py-0.5 rounded-lg text-sm font-black ${card.badgeColor}`}>
                  {card.label}
                </span>
                {/* Arrow pointing right to the card */}
                <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-l-[8px] border-l-white" />
              </div>
            )}

            {/* Animal Card Button */}
            <button
              onClick={() => handleCardClick(card.id)}
              className={`w-20 h-20 rounded-2xl bg-white/95 backdrop-blur-md border-3 shadow-lg flex items-center justify-center p-2 cursor-pointer transition-all duration-200 active:scale-95 hover:scale-105 ${
                isSelected ? card.activeBg : `${card.borderColor} bg-white/90`
              }`}
            >
              <div className="transform scale-95 pointer-events-none">
                {card.renderIcon()}
              </div>
            </button>
          </div>
        );
      })}
    </div>
  );
};
