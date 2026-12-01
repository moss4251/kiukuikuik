import React, { useState, useEffect, useRef } from 'react';
import { preloadAudio, playTurnSound, playChime } from './utils/audio';
import { HouseScene } from './components/HouseScene';
import { ParkBackground } from './components/ParkBackground';
import { AnimalsSwarm } from './components/AnimalsSwarm';
import { AnimalCardsDock } from './components/AnimalCardsDock';
import { BookScene } from './components/BookScene';

type SceneStage = 'step1-house' | 'step2-flyin' | 'step3-active' | 'page2-pause' | 'page3-book';

export default function App() {
  const [stage, setStage] = useState<SceneStage>('step1-house');
  const [isHouseFadingOut, setIsHouseFadingOut] = useState(false);

  // Hive coordinates in percentage
  const hivePos = { x: 78, y: 34 };

  // Page 2 interactive pause & peeking bee states
  const [isSwarmPaused, setIsSwarmPaused] = useState(false);
  const [isOneBeePeeking, setIsOneBeePeeking] = useState(false);

  // Cached positions snapshot for freezing on Page 3
  const [frozenSnapshot, setFrozenSnapshot] = useState<
    Record<string, { x: number; y: number; scale: number; opacity: number; angle: number }>
  >({});

  const currentSwarmSnapshotRef = useRef<
    Record<string, { x: number; y: number; scale: number; opacity: number; angle: number }>
  >({});

  // Preload turn.mp3 immediately for instant zero-latency playback
  useEffect(() => {
    preloadAudio();

    const handleFirstGesture = () => {
      preloadAudio();
      window.removeEventListener('click', handleFirstGesture);
      window.removeEventListener('touchstart', handleFirstGesture);
    };

    window.addEventListener('click', handleFirstGesture);
    window.addEventListener('touchstart', handleFirstGesture);

    return () => {
      window.removeEventListener('click', handleFirstGesture);
      window.removeEventListener('touchstart', handleFirstGesture);
    };
  }, []);

  // Step 1 -> Step 2 transition:
  // turn.mp3 优先播放，无滞后；2s淡入淡出，跨页保留人物色彩和平移
  const handleStartTrip = () => {
    playTurnSound();
    setIsHouseFadingOut(true);

    setTimeout(() => {
      setStage('step2-flyin');
      setIsHouseFadingOut(false);
    }, 2000);
  };

  // Step 2 Fly-in completed -> Step 3
  const handleFlyInComplete = () => {
    if (stage === 'step2-flyin') {
      setStage('step3-active');
    }
  };

  // Step 3 -> Page 2:
  // 跨页保留上一幅图的第三点（保持运动状态，色彩完全保留，速度慢快慢）
  const handleGoToPage2 = () => {
    playTurnSound();
    setStage('page2-pause');
  };

  // Toggle pause on Page 2
  const handleTogglePause = () => {
    playChime(587.33, 0.2);
    if (!isSwarmPaused) {
      setIsSwarmPaused(true);
    } else {
      setIsSwarmPaused(false);
      setIsOneBeePeeking(false);
    }
  };

  // Bees return home callback
  const handleBeesReturnedHome = () => {
    setIsOneBeePeeking(true);
  };

  // Page 2 -> Page 3:
  // 冷冻本页全部内容，并进行跨页保留（分镜技巧：页面从面前拉远并最终附着到已粘贴的书面上）
  const handleGoToPage3 = () => {
    playTurnSound();
    setFrozenSnapshot({ ...currentSwarmSnapshotRef.current });
    setStage('page3-book');
  };

  // Restart to beginning
  const handleRestart = () => {
    playTurnSound();
    setIsSwarmPaused(false);
    setIsOneBeePeeking(false);
    setFrozenSnapshot({});
    setStage('step1-house');
  };

  // Reusable Park View (Used in active scenes and as frozen book content)
  const renderParkView = (isFrozen = false) => {
    return (
      <div className="relative w-full h-full overflow-hidden select-none">
        {/* Park Scenery: Grass, Tree, Hive */}
        <ParkBackground hivePos={hivePos} isOneBeePeeking={isOneBeePeeking} />

        {/* 淘气 & 笑笑 on the Park Lawn */}
        <div className="absolute bottom-16 left-[16%] flex items-end gap-8 sm:gap-14 z-10 pointer-events-none">
          <div className="flex flex-col items-center">
            <img
              src="/assets/boy-stand.png"
              alt="淘气"
              className="w-28 sm:w-36 h-auto drop-shadow-xl select-none pointer-events-none"
            />
          </div>
          <div className="flex flex-col items-center">
            <img
              src="/assets/girl-stand.png"
              alt="笑笑"
              className="w-28 sm:w-36 h-auto drop-shadow-xl select-none pointer-events-none"
            />
          </div>
        </div>

        {/* 52 Flying Animals (12 Dragonfly, 4 Butterfly, 9 Bird, 27 Bee) */}
        <AnimalsSwarm
          mode={
            isFrozen
              ? 'paused'
              : stage === 'step2-flyin'
              ? 'flyIn'
              : isSwarmPaused
              ? 'paused'
              : 'running'
          }
          hivePos={hivePos}
          onFlyInComplete={handleFlyInComplete}
          onBeesReturnedToHive={handleBeesReturnedHome}
          frozenSnapshot={isFrozen ? frozenSnapshot : null}
          onUpdateSnapshot={(snap) => {
            currentSwarmSnapshotRef.current = snap;
          }}
        />

        {/* Animal Cards Dock on Page 2 when paused */}
        {stage === 'page2-pause' && isSwarmPaused && !isFrozen && <AnimalCardsDock />}
      </div>
    );
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-slate-900 select-none">
      {/* STAGE 1: House Scene (with 2s fade out to park) */}
      {(stage === 'step1-house' || isHouseFadingOut) && (
        <div
          className={`absolute inset-0 z-30 transition-opacity duration-2000 ease-slow-fast-slow ${
            isHouseFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <HouseScene onStartTrip={handleStartTrip} />
        </div>
      )}

      {/* STAGE 2 & STAGE 3 & PAGE 2: Park Scene (Cross-page retained in full color and motion) */}
      {(stage === 'step2-flyin' || stage === 'step3-active' || stage === 'page2-pause' || isHouseFadingOut) && (
        <div className="absolute inset-0 z-10">
          {renderParkView(false)}

          {/* Page 1 Button to advance to Page 2 (跨页保留) */}
          {(stage === 'step2-flyin' || stage === 'step3-active') && (
            <div className="absolute bottom-8 right-12 z-40 transition-all duration-500">
              <button
                onClick={handleGoToPage2}
                className="group px-7 py-3 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white font-bold text-lg rounded-full shadow-xl hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center gap-2 border-2 border-white/50"
              >
                <span>下一页</span>
                <span className="text-xl transition-transform group-hover:translate-x-1">→</span>
              </button>
            </div>
          )}

          {/* Page 2 Controls: 暂停 / 继续 & 提问 Button */}
          {stage === 'page2-pause' && (
            <div className="absolute top-6 right-6 z-40 flex items-center gap-4 animate-[fadeIn_0.5s_ease-out]">
              {/* 暂停 / 继续 */}
              <button
                onClick={handleTogglePause}
                className={`px-6 py-3 rounded-full font-black text-lg shadow-xl border-2 transition-all cursor-pointer flex items-center gap-2 ${
                  isSwarmPaused
                    ? 'bg-amber-500 hover:bg-amber-600 text-white border-white/60 ring-4 ring-amber-300/50'
                    : 'bg-white hover:bg-amber-50 text-amber-600 border-amber-300 hover:scale-105 active:scale-95'
                }`}
              >
                <span>{isSwarmPaused ? '继续' : '暂停'}</span>
                <span>{isSwarmPaused ? '▶' : '⏸'}</span>
              </button>

              {/* 提问 Button (triggers freeze and zoom-out book scene) */}
              {isSwarmPaused && (
                <button
                  onClick={handleGoToPage3}
                  className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold text-lg rounded-full shadow-xl border-2 border-white/50 hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center gap-2 animate-[pulse_2s_infinite]"
                >
                  <span>提问</span>
                  <span className="text-xl">📖</span>
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* PAGE 3: Cinematic pullback onto book spread with Math Information */}
      {stage === 'page3-book' && (
        <div className="absolute inset-0 z-40">
          <BookScene onRestart={handleRestart} />
        </div>
      )}
    </div>
  );
}
