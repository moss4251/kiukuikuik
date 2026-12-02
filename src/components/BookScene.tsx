import React, { useState, useEffect } from 'react';
import { playChime } from '../utils/audio';
import { ButterflySprite, DragonflySprite, BirdSprite, BeeSprite, AntSprite } from './AnimalSprites';
import { MathInfoBoard } from './MathInfoBoard';

interface BookSceneProps {
  frozenContent?: React.ReactNode;
  onRestart: () => void;
}

export const BookScene: React.FC<BookSceneProps> = ({ onRestart }) => {
  const [isZoomedOut, setIsZoomedOut] = useState(false);

  // Active problem selection: 1 | 2 | 3 | null
  const [activeProblem, setActiveProblem] = useState<1 | 2 | 3 | null>(null);

  // Problem 1 click stage:
  // 0: hidden, 1: question visible, 2: answer visible, 3: summary visible, 4: follow-up question visible
  const [p1Stage, setP1Stage] = useState<number>(0);

  // Problem 2 click stage:
  // 0: hidden, 1: question visible, 2: answer visible
  const [p2Stage, setP2Stage] = useState<number>(0);

  // Problem 3 click stage:
  // 0: hidden, 1: question visible, 2: answer visible
  const [p3Stage, setP3Stage] = useState<number>(0);

  // Similar question answer state
  const [showSimilarAnswer, setShowSimilarAnswer] = useState<boolean>(false);

  useEffect(() => {
    // Start 2-second pullback animation from full-screen into book page
    const timer = setTimeout(() => {
      setIsZoomedOut(true);
    }, 50);

    return () => clearTimeout(timer);
  }, []);

  // Handle clicking Problem 1
  const handleClickP1 = () => {
    playChime(523.25, 0.2);
    setActiveProblem(1);

    if (p1Stage === 0) {
      // Click 1: Question appears
      setP1Stage(1);
    } else if (p1Stage === 1) {
      // Click 2: Answer appears
      setP1Stage(2);
    } else if (p1Stage === 2) {
      // Click 3: Summary appears
      setP1Stage(3);
    } else if (p1Stage === 3) {
      // Click 4: "你们再提一提类似的问题吗？" appears
      setP1Stage(4);
    }
  };

  // Handle clicking Problem 2
  const handleClickP2 = () => {
    playChime(659.25, 0.2);
    setActiveProblem(2);

    if (p2Stage === 0) {
      // Click 1: Question appears
      setP2Stage(1);
    } else if (p2Stage === 1) {
      // Click 2: Answer appears
      setP2Stage(2);
    }
  };

  // Handle clicking Problem 3
  const handleClickP3 = () => {
    playChime(587.33, 0.2);
    setActiveProblem(3);

    if (p3Stage === 0) {
      // Click 1: Question appears
      setP3Stage(1);
    } else if (p3Stage === 1) {
      // Click 2: Answer appears
      setP3Stage(2);
    }
  };

  // Similar question click
  const handleToggleSimilar = () => {
    playChime(587.33, 0.2);
    setShowSimilarAnswer(!showSimilarAnswer);
  };

  return (
    <div className="relative w-full h-full overflow-hidden select-none bg-stone-900 flex items-center justify-center">
      {/* Desk surface background revealed as camera pulls back */}
      <div
        className={`absolute inset-0 bg-gradient-to-br from-amber-100 via-stone-200 to-amber-200 transition-opacity duration-2000 ease-slow-fast-slow ${
          isZoomedOut ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#78350f_1px,transparent_1px)] [background-size:16px_16px]" />
      </div>

      {/* Book Container with Open Hardcover Book Image (1524 x 959) */}
      <div
        className={`relative w-[96vw] max-w-[1280px] aspect-[1524/959] transition-all duration-2000 ease-slow-fast-slow ${
          isZoomedOut ? 'scale-100 opacity-100' : 'scale-125 opacity-0'
        }`}
      >
        {/* Open Book Spread Image */}
        <img
          src="/assets/book-spread.png"
          alt="Book"
          className="w-full h-full object-contain drop-shadow-[0_25px_45px_rgba(0,0,0,0.35)] select-none pointer-events-none"
        />

        {/* 3D Container attached to Left Page of the Book: Math Information Board */}
        <div
          className={`absolute transition-all duration-2000 ease-slow-fast-slow origin-center overflow-hidden ${
            isZoomedOut
              ? 'left-[4.5%] top-[3.5%] w-[44.5%] h-[92%] rounded-md shadow-inner'
              : 'fixed inset-0 w-screen h-screen z-50 rounded-none'
          }`}
          style={{
            transform: isZoomedOut
              ? 'perspective(1400px) rotateY(2.5deg)'
              : 'perspective(1400px) rotateY(0deg)',
            transformOrigin: '95% 50%',
          }}
        >
          {/* Mathematical Information of the Animals */}
          <div className="relative w-full h-full overflow-hidden">
            <MathInfoBoard />

            {/* Subtle paper spine gradient overlay */}
            {isZoomedOut && (
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-transparent via-transparent to-stone-900/10 mix-blend-multiply" />
            )}
          </div>
        </div>

        {/* Right Page of the Book: Questions & Answers & 奇思 & 妙想 */}
        {isZoomedOut && (
          <div
            className="absolute left-[51%] top-[3.5%] w-[44.5%] h-[92%] flex flex-col justify-between p-3 sm:p-5 pointer-events-auto overflow-y-auto"
            style={{
              transform: 'perspective(1400px) rotateY(-2.5deg)',
              transformOrigin: '5% 50%',
            }}
          >
            {/* Top Problem Selection Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleClickP1}
                className={`flex-1 py-1.5 px-2 sm:px-3 rounded-xl font-bold text-xs sm:text-sm border-2 shadow-sm transition-all cursor-pointer flex items-center justify-center gap-1 ${
                  activeProblem === 1
                    ? 'bg-teal-500 text-white border-teal-600 ring-2 ring-teal-300'
                    : 'bg-white hover:bg-teal-50 text-stone-800 border-stone-300'
                }`}
              >
                <span>问题1</span>
                <span className="text-[10px] opacity-75">{p1Stage === 0 ? '▶' : '▼'}</span>
              </button>

              <button
                onClick={handleClickP2}
                className={`flex-1 py-1.5 px-2 sm:px-3 rounded-xl font-bold text-xs sm:text-sm border-2 shadow-sm transition-all cursor-pointer flex items-center justify-center gap-1 ${
                  activeProblem === 2
                    ? 'bg-amber-500 text-white border-amber-600 ring-2 ring-amber-300'
                    : 'bg-white hover:bg-amber-50 text-stone-800 border-stone-300'
                }`}
              >
                <span>问题2</span>
                <span className="text-[10px] opacity-75">{p2Stage === 0 ? '▶' : '▼'}</span>
              </button>

              <button
                onClick={handleClickP3}
                className={`flex-1 py-1.5 px-2 sm:px-3 rounded-xl font-bold text-xs sm:text-sm border-2 shadow-sm transition-all cursor-pointer flex items-center justify-center gap-1 ${
                  activeProblem === 3
                    ? 'bg-rose-500 text-white border-rose-600 ring-2 ring-rose-300'
                    : 'bg-white hover:bg-rose-50 text-stone-800 border-stone-300'
                }`}
              >
                <span>问题3</span>
                <span className="text-[10px] opacity-75">{p3Stage === 0 ? '▶' : '▼'}</span>
              </button>
            </div>

            {/* Problem 1 Interactive Area */}
            {activeProblem === 1 && (
              <div className="my-auto flex flex-col gap-2.5">
                {/* Question 1 (Clickable to reveal answer) */}
                {p1Stage >= 1 && (
                  <button
                    onClick={handleClickP1}
                    className="w-full text-left p-3 rounded-xl bg-teal-50 hover:bg-teal-100 border-2 border-teal-400 text-teal-900 font-extrabold text-xs sm:text-sm md:text-base shadow-sm transition-all cursor-pointer flex items-center justify-between"
                  >
                    <span>画一画，算一算，蜻蜓的只数是蝴蝶的几倍？</span>
                    <span className="text-xs px-2 py-0.5 rounded bg-teal-600 text-white font-bold ml-2 shrink-0">
                      {p1Stage === 1 ? '点击看答案' : p1Stage === 2 ? '点击看总结' : p1Stage === 3 ? '继续提问' : '✔'}
                    </span>
                  </button>
                )}

                {/* Answer 1 (Revealed on click) */}
                {p1Stage >= 2 && (
                  <div className="flex flex-col gap-2 p-3 bg-white/95 rounded-xl border-2 border-teal-300 shadow-sm animate-[floatGentle_3s_ease-in-out_infinite]">
                    {/* 画一画 Grouping */}
                    <div className="flex flex-col gap-1.5 text-xs sm:text-sm">
                      {/* 蝴蝶: 4只 */}
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1 p-1 bg-rose-50 border border-rose-300 rounded-lg">
                          {[0, 1, 2, 3].map((i) => (
                            <ButterflySprite key={i} size={20} />
                          ))}
                        </div>
                        <span className="text-rose-700 font-extrabold text-xs">4只（1份）</span>
                      </div>

                      {/* 蜻蜓: 12只 (3 groups of 4) */}
                      <div className="flex items-center gap-2 flex-wrap">
                        <div className="flex items-center gap-1.5">
                          {[0, 1, 2].map((grp) => (
                            <div
                              key={grp}
                              className="flex items-center gap-0.5 p-1 bg-teal-50 border-2 border-teal-400 rounded-lg shadow-xs"
                            >
                              {[0, 1, 2, 3].map((i) => (
                                <DragonflySprite key={i} size={18} />
                              ))}
                            </div>
                          ))}
                        </div>
                        <span className="text-teal-700 font-extrabold text-xs">3份（12只）</span>
                      </div>
                    </div>

                    {/* 算一算 Formula */}
                    <div className="flex items-center justify-between pt-1 border-t border-teal-100">
                      <span className="font-black text-sm sm:text-base text-teal-900">
                        12 ÷ 4 = 3
                      </span>
                      <span className="px-2 py-0.5 bg-teal-600 text-white text-xs font-black rounded-md">
                        3倍
                      </span>
                    </div>
                  </div>
                )}

                {/* Summary (总结) */}
                {p1Stage >= 3 && (
                  <div className="p-3 bg-amber-50/95 border-2 border-amber-400 rounded-xl text-amber-950 font-bold text-xs sm:text-sm leading-relaxed shadow-sm">
                    求蜻蜓是蝴蝶的几倍,就是12里面有几个4,可以用除法计算,列式为“12➗4”
                  </div>
                )}

                {/* Follow-up question: 你们再提一提类似的问题吗？ */}
                {p1Stage >= 4 && (
                  <div className="flex flex-col gap-1.5">
                    <button
                      onClick={handleToggleSimilar}
                      className="p-2.5 bg-gradient-to-r from-purple-50 to-indigo-50 hover:from-purple-100 hover:to-indigo-100 border-2 border-purple-400 rounded-xl text-purple-900 font-extrabold text-xs sm:text-sm text-left shadow-sm cursor-pointer flex items-center justify-between transition-all"
                    >
                      <span>你们再提一提类似的问题吗？</span>
                      <span className="text-xs px-2 py-0.5 rounded bg-purple-600 text-white font-bold ml-2 shrink-0">
                        {showSimilarAnswer ? '收起' : '提问'}
                      </span>
                    </button>

                    {/* Similar Question feedback */}
                    {showSimilarAnswer && (
                      <div className="p-2.5 bg-white/95 border border-purple-300 rounded-xl text-xs sm:text-sm text-purple-950 font-bold flex flex-col gap-1 shadow-xs">
                        <div className="flex items-center justify-between">
                          <span>蜜蜂的只数是小鸟的几倍？</span>
                          <span className="text-amber-700 font-black">27 ➗ 9 = 3倍</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Problem 2 Interactive Area */}
            {activeProblem === 2 && (
              <div className="my-auto flex flex-col gap-2.5">
                {/* Question 2 (Clickable to reveal answer) */}
                {p2Stage >= 1 && (
                  <button
                    onClick={handleClickP2}
                    className="w-full text-left p-3 rounded-xl bg-amber-50 hover:bg-amber-100 border-2 border-amber-400 text-amber-900 font-extrabold text-xs sm:text-sm md:text-base shadow-sm transition-all cursor-pointer flex items-center justify-between"
                  >
                    <span>有多少只蜜蜂？画一画，算一算。</span>
                    <span className="text-xs px-2 py-0.5 rounded bg-amber-600 text-white font-bold ml-2 shrink-0">
                      {p2Stage === 1 ? '点击看答案' : '✔'}
                    </span>
                  </button>
                )}

                {/* Answer 2 (Revealed on click) */}
                {p2Stage >= 2 && (
                  <div className="flex flex-col gap-2 p-3 bg-white/95 rounded-xl border-2 border-amber-300 shadow-sm animate-[floatGentle_3s_ease-in-out_infinite]">
                    {/* 画一画 Grouping */}
                    <div className="flex flex-col gap-1.5 text-xs sm:text-sm">
                      {/* 小鸟: 9只 */}
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-0.5 p-1 bg-sky-50 border border-sky-300 rounded-lg flex-wrap max-w-[220px]">
                          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                            <BirdSprite key={i} size={16} />
                          ))}
                        </div>
                        <span className="text-sky-700 font-extrabold text-xs">9只（1份）</span>
                      </div>

                      {/* 蜜蜂: 3 groups of 9 */}
                      <div className="flex items-center gap-2 flex-wrap">
                        <div className="flex items-center gap-1.5">
                          {[0, 1, 2].map((grp) => (
                            <div
                              key={grp}
                              className="flex items-center gap-0.5 p-1 bg-amber-50 border-2 border-amber-400 rounded-lg shadow-xs"
                            >
                              <span className="text-[10px] font-black text-amber-800 px-1">9只</span>
                              <BeeSprite size={16} />
                            </div>
                          ))}
                        </div>
                        <span className="text-amber-800 font-extrabold text-xs">3份（27只）</span>
                      </div>
                    </div>

                    {/* 算一算 Formula */}
                    <div className="flex items-center justify-between pt-1 border-t border-amber-100">
                      <span className="font-black text-sm sm:text-base text-amber-900">
                        9 × 3 = 27（只）
                      </span>
                      <span className="px-2 py-0.5 bg-amber-600 text-white text-xs font-black rounded-md">
                        27只
                      </span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Problem 3 Interactive Area */}
            {activeProblem === 3 && (
              <div className="my-auto flex flex-col gap-2.5">
                {/* Question 3 (Clickable to reveal answer) */}
                {p3Stage >= 1 && (
                  <button
                    onClick={handleClickP3}
                    className="w-full text-left p-3 rounded-xl bg-rose-50 hover:bg-rose-100 border-2 border-rose-400 text-rose-900 font-extrabold text-xs sm:text-sm md:text-base shadow-sm transition-all cursor-pointer flex items-center justify-between"
                  >
                    <span>蜻蜓的只数是蚂蚁的三倍，有多少只？</span>
                    <span className="text-xs px-2 py-0.5 rounded bg-rose-600 text-white font-bold ml-2 shrink-0">
                      {p3Stage === 1 ? '点击看答案' : '✔'}
                    </span>
                  </button>
                )}

                {/* Answer 3 (Revealed on click) */}
                {p3Stage >= 2 && (
                  <div className="flex flex-col gap-2 p-3 bg-white/95 rounded-xl border-2 border-rose-300 shadow-sm animate-[floatGentle_3s_ease-in-out_infinite]">
                    {/* 画一画 Grouping */}
                    <div className="flex flex-col gap-1.5 text-xs sm:text-sm">
                      {/* 蜻蜓: 12只 (3 groups of 4) */}
                      <div className="flex items-center gap-2 flex-wrap">
                        <div className="flex items-center gap-1.5">
                          {[0, 1, 2].map((grp) => (
                            <div
                              key={grp}
                              className="flex items-center gap-0.5 p-1 bg-teal-50 border-2 border-teal-400 rounded-lg shadow-xs"
                            >
                              {[0, 1, 2, 3].map((i) => (
                                <DragonflySprite key={i} size={18} />
                              ))}
                            </div>
                          ))}
                        </div>
                        <span className="text-teal-700 font-extrabold text-xs">蜻蜓：12只（3份）</span>
                      </div>

                      {/* 蚂蚁: 4只 (1 group of 4) */}
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1.5 p-1 bg-amber-50 border-2 border-amber-400 rounded-lg shadow-xs">
                          {[0, 1, 2, 3].map((i) => (
                            <AntSprite key={i} size={20} />
                          ))}
                        </div>
                        <span className="text-amber-800 font-extrabold text-xs">蚂蚁：4只（1份）</span>
                      </div>
                    </div>

                    {/* 算一算 Formula */}
                    <div className="flex items-center justify-between pt-1 border-t border-rose-100">
                      <span className="font-black text-sm sm:text-base text-rose-900">
                        12 ÷ 3 = 4（只）
                      </span>
                      <span className="px-2 py-0.5 bg-rose-600 text-white text-xs font-black rounded-md">
                        4只
                      </span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* When neither problem is selected yet, prompt with problem buttons */}
            {activeProblem === null && (
              <div className="my-auto flex flex-col items-center gap-3">
                <button
                  onClick={handleClickP1}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white font-black text-sm sm:text-base shadow-md hover:scale-102 active:scale-98 transition-all cursor-pointer flex items-center justify-between"
                >
                  <span>问题1</span>
                  <span>▶</span>
                </button>
                <button
                  onClick={handleClickP2}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-white font-black text-sm sm:text-base shadow-md hover:scale-102 active:scale-98 transition-all cursor-pointer flex items-center justify-between"
                >
                  <span>问题2</span>
                  <span>▶</span>
                </button>
                <button
                  onClick={handleClickP3}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-rose-500 to-orange-500 hover:from-rose-600 hover:to-orange-600 text-white font-black text-sm sm:text-base shadow-md hover:scale-102 active:scale-98 transition-all cursor-pointer flex items-center justify-between"
                >
                  <span>问题3</span>
                  <span>▶</span>
                </button>
              </div>
            )}

            {/* 奇思 & 妙想 (Attentive students on the book page) */}
            <div className="flex items-end justify-center gap-8 mt-2 -mb-1">
              <div className="flex flex-col items-center">
                <img
                  src="/assets/boy-2.png"
                  alt="奇思"
                  className="w-14 sm:w-18 h-auto drop-shadow-md select-none pointer-events-none"
                />
              </div>
              <div className="flex flex-col items-center">
                <img
                  src="/assets/girl-2.png"
                  alt="妙想"
                  className="w-14 sm:w-18 h-auto drop-shadow-md select-none pointer-events-none"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Restart Button (Top-Right) */}
      <div className="absolute top-4 right-4 z-50">
        <button
          onClick={onRestart}
          className="px-5 py-2.5 bg-white/90 hover:bg-white text-stone-800 font-bold rounded-full shadow-lg border border-stone-200 hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center gap-2"
        >
          <span>↺</span>
          <span>重新开始</span>
        </button>
      </div>
    </div>
  );
};
