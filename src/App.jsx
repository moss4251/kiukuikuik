import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX, RotateCcw, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

import oldImg from '../assets/old.png';
import boyStandImg from '../assets/boy-stand.png';
import girlStandImg from '../assets/girl-stand.png';
import boy2Img from '../assets/boy-2.png';
import girl2Img from '../assets/girl-2.png';
import turnSoundUrl from '../assets/turn.mp3';
import screen1Img from '../assets/截屏2026-11-30 19.46.39.png';
import screen2Img from '../assets/截屏2.png';
import screen3Img from '../assets/截3.png';

// Equations data with exact matching color coding from textbook
const EQUATIONS = [
  {
    id: 'eq-1',
    num: '1️⃣',
    leftNum: '6',
    op: '×',
    midNum: '4',
    eq: '=',
    result: '24',
    leftColor: 'text-[#dc2626]', // red 6
    midColor: 'text-[#1e293b]', // black 4
    resColor: 'text-[#2563eb]', // blue 24
    meaning: '6 × 4 = 24 表示：6 个 4 相加是 24（有 6 串糖葫芦，每串 4 个山楂，一共有 24 个山楂）',
    pair: 'right',
  },
  {
    id: 'eq-2',
    num: '2️⃣',
    leftNum: '4',
    op: '×',
    midNum: '6',
    eq: '=',
    result: '24',
    leftColor: 'text-[#dc2626]', // red 4
    midColor: 'text-[#1e293b]', // black 6
    resColor: 'text-[#2563eb]', // blue 24
    meaning: '4 × 6 = 24 表示：4 个 6 相加是 24（每排有 6 个山楂，有 4 排，一共有 24 个山楂）',
    pair: 'left',
  },
  {
    id: 'eq-3',
    num: '3️⃣',
    leftNum: '24',
    op: '÷',
    midNum: '6',
    eq: '=',
    result: '4',
    leftColor: 'text-[#2563eb]', // blue 24
    midColor: 'text-[#1e293b]', // black 6
    resColor: 'text-[#dc2626]', // red 4
    meaning: '24 ÷ 6 = 4 表示：把 24 个山楂平均分成 6 串，每串有 4 个',
    pair: 'left',
  },
  {
    id: 'eq-4',
    num: '4️⃣',
    leftNum: '24',
    op: '÷',
    midNum: '4',
    eq: '=',
    result: '6',
    leftColor: 'text-[#2563eb]', // blue 24
    midColor: 'text-[#1e293b]', // black 4
    resColor: 'text-[#dc2626]', // red 6
    meaning: '24 ÷ 4 = 6 表示：24 个山楂，每 4 个穿成一串，可以穿成 6 串（或平均分成 4 排，每排 6 个）',
    pair: 'right',
  },
];

export default function App() {
  const [currentPage, setCurrentPage] = useState(0); // 0, 1, 2
  const [selectedEqIndex, setSelectedEqIndex] = useState(null); // Page 1 equation clicked
  const [activePair, setActivePair] = useState(null); // Page 2 pair clicked: 'left' | 'right' | null
  const [showRelation, setShowRelation] = useState(false); // Page 2 relation revealed
  const [showStory, setShowStory] = useState(false); // Page 3 story revealed
  const [showStoryMath, setShowStoryMath] = useState(false); // Page 3 math revealed
  const [selectedPanel, setSelectedPanel] = useState(null); // Page 3 comic panel clicked
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [viewportWidth, setViewportWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1200
  );

  const audioRef = useRef(null);

  // Responsive window width tracking
  useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Preload turn.mp3 immediately for instant playback with 0ms latency
  useEffect(() => {
    const audio = new Audio(turnSoundUrl);
    audio.preload = 'auto';
    audio.volume = 0.9;
    audio.load();
    audioRef.current = audio;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  // Instant priority sound playback
  const playTurnSound = () => {
    if (!soundEnabled || !audioRef.current) return;
    try {
      audioRef.current.currentTime = 0;
      const promise = audioRef.current.play();
      if (promise !== undefined) {
        promise.catch(() => {});
      }
    } catch {
      // Ignore
    }
  };

  // Turn page: play sound first, then set page state
  const goToPage = (pageIdx) => {
    if (pageIdx === currentPage) return;
    playTurnSound();
    setCurrentPage(pageIdx);
  };

  const nextPage = () => {
    if (currentPage < 2) {
      goToPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      goToPage(currentPage - 1);
    }
  };

  const resetAll = () => {
    playTurnSound();
    setCurrentPage(0);
    setSelectedEqIndex(null);
    setActivePair(null);
    setShowRelation(false);
    setShowStory(false);
    setShowStoryMath(false);
    setSelectedPanel(null);
  };

  // Page fade transition: 2.0s duration, easeInOut [0.42, 0, 0.58, 1] (慢快慢)
  const pageTransition = {
    duration: 2.0,
    ease: [0.42, 0, 0.58, 1],
  };

  // Cross-page translation parameters for preserved equations:
  // "保持原色彩，并在跨页过程中从原页位置平移到新页所指定位置（速度要慢快慢）"
  const isMobile = viewportWidth < 768;
  const isTablet = viewportWidth >= 768 && viewportWidth < 1024;

  const getEquationCoordinates = (eqId, idx) => {
    if (currentPage === 0) {
      // Page 1: Equations aligned in column on the right
      if (isMobile) {
        const xOffsets = [-85, 85, -85, 85];
        const yOffsets = [110, 110, 165, 165];
        return { x: xOffsets[idx], y: yOffsets[idx], scale: 0.82 };
      }
      const x = isTablet ? 250 : 325;
      const y = (idx - 1.5) * 70;
      return { x, y, scale: 1.0 };
    }

    if (currentPage === 1) {
      // Page 2: Equations placed safely ABOVE screen2Img so they NEVER block the screenshot!
      // In screen2Img:
      // Left side has 4 × 6 = 24 and 24 ÷ 6 = 4
      // Right side has 6 × 4 = 24 and 24 ÷ 4 = 6
      // We align the preserved equations above their respective sides of the diagram:
      if (isMobile) {
        const yPos = -140;
        switch (eqId) {
          case 'eq-2': return { x: -125, y: yPos, scale: 0.72 };
          case 'eq-3': return { x: -42, y: yPos, scale: 0.72 };
          case 'eq-1': return { x: 42, y: yPos, scale: 0.72 };
          case 'eq-4': return { x: 125, y: yPos, scale: 0.72 };
          default: return { x: 0, y: yPos, scale: 0.72 };
        }
      }

      // Desktop & Tablet: Placed neatly above screen2Img in 2 matched pairs
      const yPos = isTablet ? -145 : -150;
      const xOuter = isTablet ? 250 : 290;
      const xInner = isTablet ? 85 : 100;

      switch (eqId) {
        case 'eq-2': // 4 × 6 = 24 (Left pair 1st)
          return { x: -xOuter, y: yPos, scale: 0.95 };
        case 'eq-3': // 24 ÷ 6 = 4 (Left pair 2nd)
          return { x: -xInner, y: yPos, scale: 0.95 };
        case 'eq-1': // 6 × 4 = 24 (Right pair 1st)
          return { x: xInner, y: yPos, scale: 0.95 };
        case 'eq-4': // 24 ÷ 4 = 6 (Right pair 2nd)
          return { x: xOuter, y: yPos, scale: 0.95 };
        default:
          return { x: 0, y: yPos, scale: 0.95 };
      }
    }

    return { x: 0, y: 0, scale: 1.0 };
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#f8fafc] via-[#f1f5f9] to-[#e2e8f0] flex flex-col justify-between select-none">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.035] bg-[radial-gradient(#0f172a_1px,transparent_1px)] [background-size:20px_20px]" />

      {/* Main Content Workspace */}
      <main className="relative flex-1 w-full max-w-7xl mx-auto px-4 py-3 sm:px-6 flex flex-col justify-between items-center overflow-hidden">
        
        {/* ========================================================================= */}
        {/* PAGE 1: 截屏1 + 提问: 根据这幅图，你能说说每个算式的意思吗？ + 4 Equations */}
        {/* ========================================================================= */}
        <motion.div
          className="absolute inset-0 px-4 py-4 sm:px-8 flex flex-col justify-between"
          animate={{
            opacity: currentPage === 0 ? 1 : 0,
          }}
          transition={pageTransition}
          style={{
            pointerEvents: currentPage === 0 ? 'auto' : 'none',
            zIndex: currentPage === 0 ? 10 : 0,
          }}
        >
          {/* Top: 智慧老人 + Question Button */}
          <div className="flex items-center gap-4 sm:gap-6 shrink-0 max-w-4xl mx-auto w-full pt-1">
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
              className="shrink-0"
            >
              <img
                src={oldImg}
                alt=""
                className="h-20 sm:h-24 md:h-28 w-auto object-contain drop-shadow-md"
                draggable={false}
              />
            </motion.div>

            {/* Question as interactive speech button */}
            <button
              onClick={() => setSelectedEqIndex((prev) => (prev === null ? 0 : null))}
              className="group relative flex-1 text-left bg-white/95 backdrop-blur border border-amber-200 shadow-md hover:shadow-lg rounded-2xl p-4 sm:p-5 transition-all active:scale-[0.99] cursor-pointer"
            >
              <span className="text-lg sm:text-2xl font-bold text-slate-800 tracking-wide block">
                根据这幅图，你能说说每个算式的意思吗？
              </span>
              <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-0 h-0 border-y-8 border-y-transparent border-r-8 border-r-white/95" />
            </button>
          </div>

          {/* Center: Screenshot 1 Stage */}
          <div className="flex-1 flex items-center justify-center my-auto w-full max-w-6xl mx-auto">
            <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-center">
              {/* Left Column: Screenshot 1 Container (Enlarged for better legibility) */}
              <div className="md:col-span-8 flex justify-center items-center">
                <div className="relative bg-white rounded-3xl p-4 sm:p-5 shadow-2xl border border-slate-200/90 max-w-xl lg:max-w-2xl w-full">
                  <img
                    src={screen1Img}
                    alt=""
                    className="w-full max-h-[300px] sm:max-h-[340px] md:max-h-[360px] lg:max-h-[380px] object-contain rounded-2xl select-none"
                    draggable={false}
                  />
                </div>
              </div>

              {/* Right Column: Placeholder space where shared equations sit on Page 1 */}
              <div className="hidden md:block md:col-span-4 h-[300px]" />
            </div>
          </div>

          {/* Bottom: Necessary Interactive Feedback Box */}
          <div className="min-h-[76px] flex items-center justify-center shrink-0 w-full max-w-4xl mx-auto mb-2">
            <AnimatePresence mode="wait">
              {selectedEqIndex !== null && currentPage === 0 && (
                <motion.div
                  key={selectedEqIndex}
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.98 }}
                  transition={{ duration: 0.25 }}
                  className="w-full bg-white/95 backdrop-blur border-2 border-amber-400 shadow-xl rounded-2xl p-4 text-center"
                >
                  <p className="text-base sm:text-xl font-bold text-slate-800 tracking-wide">
                    {EQUATIONS[selectedEqIndex].meaning}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>


        {/* ========================================================================= */}
        {/* SHARED / CROSS-PAGE PRESERVED EQUATIONS (跨页保留算式)                     */}
        {/* "保持原色彩，并在跨页过程中从原页位置平移到新页所指定位置（速度要慢快慢）" */}
        {/* Positioned safely on Page 2 ABOVE screen2Img to never block the screenshot */}
        {/* ========================================================================= */}
        <div
          className="absolute inset-0 pointer-events-none z-20 flex items-center justify-center px-4"
          style={{
            display: currentPage === 2 ? 'none' : 'flex',
          }}
        >
          <div className="w-full max-w-6xl mx-auto relative h-[400px]">
            {EQUATIONS.map((eq, idx) => {
              const coords = getEquationCoordinates(eq.id, idx);
              const isSelectedPage1 = selectedEqIndex === idx && currentPage === 0;
              const isSelectedPage2 =
                currentPage === 1 && (activePair === eq.pair || showRelation);

              return (
                <motion.div
                  key={eq.id}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                  animate={{
                    x: coords.x,
                    y: coords.y,
                    scale: coords.scale,
                    opacity: 1, // 保持原色彩, zero opacity fading between Page 1 and Page 2
                  }}
                  transition={{
                    duration: 2.0, // 2s时间
                    ease: [0.42, 0, 0.58, 1], // 慢快慢
                  }}
                  style={{
                    pointerEvents: currentPage === 0 || currentPage === 1 ? 'auto' : 'none',
                  }}
                >
                  <button
                    onClick={() => {
                      if (currentPage === 0) {
                        setSelectedEqIndex((prev) => (prev === idx ? null : idx));
                      } else if (currentPage === 1) {
                        setActivePair((prev) => (prev === eq.pair ? null : eq.pair));
                      }
                    }}
                    className={`px-4 sm:px-5 py-2 sm:py-3 rounded-2xl font-mono text-base sm:text-xl font-extrabold tracking-wider shadow-md transition-all border-2 flex items-center gap-1.5 select-none active:scale-95 cursor-pointer ${
                      isSelectedPage1
                        ? 'bg-amber-50 border-amber-500 shadow-amber-300/60 ring-4 ring-amber-300/50 scale-105'
                        : isSelectedPage2
                        ? 'bg-sky-50 border-sky-500 shadow-sky-300/60 ring-4 ring-sky-300/50 scale-105'
                        : 'bg-white hover:bg-slate-50 border-slate-200 hover:border-slate-300 shadow-slate-300/30'
                    }`}
                  >
                    {currentPage === 0 && (
                      <span className="text-xs sm:text-sm font-sans mr-0.5">{eq.num}</span>
                    )}
                    <span className={eq.leftColor}>{eq.leftNum}</span>
                    <span className="text-slate-800">{eq.op}</span>
                    <span className={eq.midColor}>{eq.midNum}</span>
                    <span className="text-slate-800">{eq.eq}</span>
                    <span className={eq.resColor}>{eq.result}</span>
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>


        {/* ========================================================================= */}
        {/* PAGE 2: 提问: 你知道乘法和除法之间的关系吗？ + 截屏2 + 点击按钮显示“乘除是互逆的关系” */}
        {/* ========================================================================= */}
        <motion.div
          className="absolute inset-0 px-4 py-4 sm:px-8 flex flex-col justify-between"
          animate={{
            opacity: currentPage === 1 ? 1 : 0,
          }}
          transition={pageTransition}
          style={{
            pointerEvents: currentPage === 1 ? 'auto' : 'none',
            zIndex: currentPage === 1 ? 10 : 0,
          }}
        >
          {/* Top: 奇思 + Question Button */}
          <div className="flex items-center gap-4 sm:gap-6 shrink-0 max-w-4xl mx-auto w-full pt-1">
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
              className="shrink-0"
            >
              <img
                src={boy2Img}
                alt=""
                className="h-20 sm:h-24 md:h-28 w-auto object-contain drop-shadow-md"
                draggable={false}
              />
            </motion.div>

            {/* Question as interactive button */}
            <button
              onClick={() => setShowRelation((prev) => !prev)}
              className="group relative flex-1 text-left bg-white/95 backdrop-blur border border-sky-200 shadow-md hover:shadow-lg rounded-2xl p-4 sm:p-5 transition-all active:scale-[0.99] cursor-pointer"
            >
              <span className="text-lg sm:text-2xl font-bold text-slate-800 tracking-wide block">
                你知道乘法和除法之间的关系吗？
              </span>
              <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-0 h-0 border-y-8 border-y-transparent border-r-8 border-r-white/95" />
            </button>
          </div>

          {/* Center Stage: Screenshot 2 Display (Clean, completely unobstructed with ample top margin for preserved equations) */}
          <div className="flex-1 flex flex-col items-center justify-center my-auto w-full max-w-4xl mx-auto pt-16 sm:pt-20">
            <div className="relative bg-white rounded-3xl p-3 sm:p-4 shadow-xl border border-slate-200/90 max-w-2xl w-full flex flex-col items-center justify-center">
              <img
                src={screen2Img}
                alt=""
                className="w-full max-h-[190px] sm:max-h-[220px] md:max-h-[240px] object-contain rounded-xl select-none"
                draggable={false}
              />
            </div>
          </div>

          {/* Bottom: Button to reveal "乘除是互逆的关系" and Interactive Feedback */}
          <div className="flex flex-col items-center justify-center shrink-0 w-full max-w-3xl mx-auto gap-2.5 min-h-[96px] mb-2">
            <button
              onClick={() => setShowRelation((prev) => !prev)}
              className={`px-8 py-3 rounded-2xl text-lg sm:text-xl font-bold shadow-lg transition-all cursor-pointer flex items-center gap-2 active:scale-95 ${
                showRelation
                  ? 'bg-emerald-600 text-white shadow-emerald-400/40 ring-4 ring-emerald-300/40'
                  : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-indigo-400/30 hover:brightness-110'
              }`}
            >
              <Sparkles className="w-5 h-5" />
              <span>乘除关系</span>
            </button>

            <AnimatePresence>
              {showRelation && currentPage === 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className="w-full bg-emerald-50/95 backdrop-blur border-2 border-emerald-400 shadow-xl rounded-2xl p-3.5 text-center"
                >
                  <p className="text-xl sm:text-2xl font-extrabold text-emerald-800 tracking-wider">
                    乘除是互逆的关系
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>


        {/* ========================================================================= */}
        {/* PAGE 3: 展示截3 + 提问: 你能说说这个故事吗？ + 点击按钮显示故事文字 & 算式 */}
        {/* ========================================================================= */}
        <motion.div
          className="absolute inset-0 px-4 py-4 sm:px-8 flex flex-col justify-between"
          animate={{
            opacity: currentPage === 2 ? 1 : 0,
          }}
          transition={pageTransition}
          style={{
            pointerEvents: currentPage === 2 ? 'auto' : 'none',
            zIndex: currentPage === 2 ? 10 : 0,
          }}
        >
          {/* Top: 笑笑 & 淘气 + Question Button */}
          <div className="flex items-center gap-4 sm:gap-6 shrink-0 max-w-5xl mx-auto w-full pt-1">
            <div className="flex items-center -space-x-3 shrink-0">
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
                className="shrink-0"
              >
                <img
                  src={boyStandImg}
                  alt=""
                  className="h-20 sm:h-24 md:h-28 w-auto object-contain drop-shadow-md"
                  draggable={false}
                />
              </motion.div>
              <motion.div
                animate={{ y: [-4, 0, -4] }}
                transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
                className="shrink-0"
              >
                <img
                  src={girlStandImg}
                  alt=""
                  className="h-20 sm:h-24 md:h-28 w-auto object-contain drop-shadow-md"
                  draggable={false}
                />
              </motion.div>
            </div>

            {/* Question as interactive speech button */}
            <button
              onClick={() => setShowStory((prev) => !prev)}
              className="group relative flex-1 text-left bg-white/95 backdrop-blur border border-rose-200 shadow-md hover:shadow-lg rounded-2xl p-4 sm:p-5 transition-all active:scale-[0.99] cursor-pointer"
            >
              <span className="text-lg sm:text-2xl font-bold text-slate-800 tracking-wide block">
                你能说说这个故事吗？
              </span>
              <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-0 h-0 border-y-8 border-y-transparent border-r-8 border-r-white/95" />
            </button>
          </div>

          {/* Center Stage: Screenshot 3 (3 comic panels) */}
          <div className="flex-1 flex flex-col items-center justify-center my-auto w-full max-w-5xl mx-auto">
            <div className="relative bg-white rounded-3xl p-3 sm:p-4 shadow-xl border border-slate-200/90 max-w-3xl w-full flex flex-col items-center justify-center">
              <img
                src={screen3Img}
                alt=""
                className="w-full max-h-[220px] sm:max-h-[260px] object-contain rounded-xl select-none"
                draggable={false}
              />
            </div>
          </div>

          {/* Bottom: Interactive Story Buttons & Feedback */}
          <div className="flex flex-col items-center justify-center shrink-0 w-full max-w-4xl mx-auto gap-2.5 min-h-[110px] mb-2">
            {/* Buttons strictly containing text or emojis */}
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <button
                onClick={() => {
                  setShowStory((prev) => !prev);
                  setSelectedPanel(null);
                }}
                className={`px-6 py-2.5 rounded-2xl text-base sm:text-lg font-bold shadow-md transition-all cursor-pointer flex items-center gap-2 active:scale-95 ${
                  showStory
                    ? 'bg-rose-600 text-white ring-4 ring-rose-300/40 shadow-rose-400/30'
                    : 'bg-white hover:bg-slate-50 text-slate-800 border-2 border-slate-200'
                }`}
              >
                <span>故事内容</span>
              </button>

              <button
                onClick={() => {
                  setSelectedPanel((prev) => (prev === 1 ? null : 1));
                  setShowStory(false);
                }}
                className={`px-4 py-2.5 rounded-2xl font-bold transition-all cursor-pointer select-none active:scale-95 ${
                  selectedPanel === 1
                    ? 'bg-amber-500 text-white ring-4 ring-amber-300/40'
                    : 'bg-white hover:bg-slate-50 text-slate-700 border-2 border-slate-200'
                }`}
              >
                1️⃣
              </button>
              <button
                onClick={() => {
                  setSelectedPanel((prev) => (prev === 2 ? null : 2));
                  setShowStory(false);
                }}
                className={`px-4 py-2.5 rounded-2xl font-bold transition-all cursor-pointer select-none active:scale-95 ${
                  selectedPanel === 2
                    ? 'bg-amber-500 text-white ring-4 ring-amber-300/40'
                    : 'bg-white hover:bg-slate-50 text-slate-700 border-2 border-slate-200'
                }`}
              >
                2️⃣
              </button>
              <button
                onClick={() => {
                  setSelectedPanel((prev) => (prev === 3 ? null : 3));
                  setShowStory(false);
                }}
                className={`px-4 py-2.5 rounded-2xl font-bold transition-all cursor-pointer select-none active:scale-95 ${
                  selectedPanel === 3
                    ? 'bg-amber-500 text-white ring-4 ring-amber-300/40'
                    : 'bg-white hover:bg-slate-50 text-slate-700 border-2 border-slate-200'
                }`}
              >
                3️⃣
              </button>

              <button
                onClick={() => setShowStoryMath((prev) => !prev)}
                className={`px-5 py-2.5 rounded-2xl font-mono text-base sm:text-lg font-bold shadow-md transition-all cursor-pointer active:scale-95 ${
                  showStoryMath
                    ? 'bg-blue-600 text-white ring-4 ring-blue-300/40 shadow-blue-400/30'
                    : 'bg-white hover:bg-slate-50 text-slate-800 border-2 border-slate-200'
                }`}
              >
                12 ÷ 2 = 6
              </button>
            </div>

            {/* Necessary Interactive Feedback Box */}
            <AnimatePresence>
              {showStory && currentPage === 2 && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.98 }}
                  transition={{ duration: 0.25 }}
                  className="w-full bg-rose-50/95 backdrop-blur border-2 border-rose-300 shadow-xl rounded-2xl p-3.5 sm:p-4 text-center"
                >
                  <p className="text-base sm:text-lg md:text-xl font-bold text-slate-800 leading-relaxed tracking-wide">
                    “机灵狗的鱼缸里有 12 条鱼，它在观赏鱼的时候不小心把鱼缸打碎了，笑笑和淘气分别拿来了一个鱼缸把鱼装进去，求平均每个鱼缸里有几条鱼。”
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {showStoryMath && currentPage === 2 && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.98 }}
                  transition={{ duration: 0.25 }}
                  className="w-full bg-blue-50/95 backdrop-blur border-2 border-blue-400 shadow-xl rounded-2xl p-3 text-center"
                >
                  <p className="text-lg sm:text-xl font-extrabold text-blue-900 tracking-wide">
                    平均每个鱼缸里有 6 条鱼。
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {selectedPanel !== null && currentPage === 2 && !showStory && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.98 }}
                  transition={{ duration: 0.25 }}
                  className="w-full bg-amber-50/95 backdrop-blur border-2 border-amber-400 shadow-xl rounded-2xl p-3 text-center"
                >
                  <p className="text-base sm:text-lg font-bold text-slate-800">
                    {selectedPanel === 1 && '机灵狗的鱼缸里有 12 条鱼。'}
                    {selectedPanel === 2 && '机灵狗观赏鱼时不小心把鱼缸打碎了。'}
                    {selectedPanel === 3 && '笑笑和淘气分别拿来一个鱼缸把鱼装进去，平均每个鱼缸里有几条鱼？'}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </main>

      {/* ========================================================================= */}
      {/* Floating Bottom Navigation Controller                                      */}
      {/* Exclusively contains button elements with numeric/icon labels              */}
      {/* ========================================================================= */}
      <footer className="shrink-0 w-full pb-4 px-4 flex justify-center items-center z-30">
        <div className="bg-white/95 backdrop-blur-md border border-slate-300 shadow-2xl rounded-full px-4 py-2 flex items-center gap-2 sm:gap-3">
          {/* Previous Page Button */}
          <button
            onClick={prevPage}
            disabled={currentPage === 0}
            className={`p-2.5 rounded-full transition-all active:scale-90 cursor-pointer ${
              currentPage === 0
                ? 'text-slate-300 cursor-not-allowed'
                : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Page 1 Button */}
          <button
            onClick={() => goToPage(0)}
            className={`w-10 h-10 rounded-full font-bold text-base transition-all cursor-pointer active:scale-95 ${
              currentPage === 0
                ? 'bg-slate-900 text-white shadow-md shadow-slate-900/30 ring-2 ring-slate-900'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            1
          </button>

          {/* Page 2 Button */}
          <button
            onClick={() => goToPage(1)}
            className={`w-10 h-10 rounded-full font-bold text-base transition-all cursor-pointer active:scale-95 ${
              currentPage === 1
                ? 'bg-slate-900 text-white shadow-md shadow-slate-900/30 ring-2 ring-slate-900'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            2
          </button>

          {/* Page 3 Button */}
          <button
            onClick={() => goToPage(2)}
            className={`w-10 h-10 rounded-full font-bold text-base transition-all cursor-pointer active:scale-95 ${
              currentPage === 2
                ? 'bg-slate-900 text-white shadow-md shadow-slate-900/30 ring-2 ring-slate-900'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            3
          </button>

          {/* Next Page Button */}
          <button
            onClick={nextPage}
            disabled={currentPage === 2}
            className={`p-2.5 rounded-full transition-all active:scale-90 cursor-pointer ${
              currentPage === 2
                ? 'text-slate-300 cursor-not-allowed'
                : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="w-px h-6 bg-slate-200 mx-1" />

          {/* Sound Toggle Button */}
          <button
            onClick={() => {
              setSoundEnabled((prev) => !prev);
              playTurnSound();
            }}
            className={`p-2.5 rounded-full transition-all active:scale-90 cursor-pointer ${
              soundEnabled
                ? 'text-amber-600 hover:bg-amber-50'
                : 'text-slate-400 hover:bg-slate-100'
            }`}
          >
            {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          </button>

          {/* Reset / Restart Demo Button */}
          <button
            onClick={resetAll}
            className="p-2.5 rounded-full text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-all active:scale-90 cursor-pointer"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>
      </footer>
    </div>
  );
}
