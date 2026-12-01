import React, { useEffect, useRef, useState, useMemo } from 'react';
import { DragonflySprite, ButterflySprite, BirdSprite, BeeSprite } from './AnimalSprites';

export type AnimalType = 'dragonfly' | 'butterfly' | 'bird' | 'bee';

export interface AnimalItem {
  id: string;
  type: AnimalType;
  index: number;
  baseX: number;
  baseY: number;
  rX1: number;
  rX2: number;
  rY1: number;
  rY2: number;
  w1: number;
  w2: number;
  w3: number;
  w4: number;
  p1: number;
  p2: number;
  p3: number;
  p4: number;
  startX: number;
  startY: number;
  delay: number;
  size: number;
}

// Generate the 52 animals with mathematically diverse, organic smooth curves
export function createAnimalSwarm(): AnimalItem[] {
  const items: AnimalItem[] = [];

  // 12 蜻蜓 (Dragonflies) - Middle and upper park, hovering gently
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2;
    items.push({
      id: `df-${i}`,
      type: 'dragonfly',
      index: i,
      baseX: 30 + (i % 6) * 11 + Math.sin(angle) * 8,
      baseY: 22 + Math.floor(i / 6) * 22 + Math.cos(angle) * 6,
      rX1: 9 + (i % 3) * 3,
      rX2: 4 + (i % 2) * 3,
      rY1: 7 + (i % 4) * 2.5,
      rY2: 5 + (i % 3) * 2,
      w1: 0.75 + (i % 5) * 0.08,
      w2: 1.1 + (i % 3) * 0.1,
      w3: 0.85 + (i % 4) * 0.07,
      w4: 1.25 + (i % 3) * 0.09,
      p1: (i * 1.3) % (Math.PI * 2),
      p2: (i * 2.1) % (Math.PI * 2),
      p3: (i * 0.9) % (Math.PI * 2),
      p4: (i * 1.7) % (Math.PI * 2),
      startX: 10 + i * 7,
      startY: -15 - (i % 4) * 8,
      delay: 0.1 + i * 0.08,
      size: 40,
    });
  }

  // 4 蝴蝶 (Butterflies) - Lower lawn and flower areas, graceful fluttering
  for (let i = 0; i < 4; i++) {
    items.push({
      id: `bf-${i}`,
      type: 'butterfly',
      index: i,
      baseX: 22 + i * 18,
      baseY: 58 + (i % 2) * 14,
      rX1: 12 + i * 2,
      rX2: 6 + (i % 2) * 3,
      rY1: 9 + (i % 3) * 3,
      rY2: 6 + i * 2,
      w1: 0.65 + i * 0.1,
      w2: 1.05 + i * 0.08,
      w3: 0.7 + i * 0.09,
      w4: 1.15 + i * 0.07,
      p1: (i * 1.7) % (Math.PI * 2),
      p2: (i * 2.9) % (Math.PI * 2),
      p3: (i * 0.8) % (Math.PI * 2),
      p4: (i * 2.3) % (Math.PI * 2),
      startX: 5 + i * 22,
      startY: -20 - i * 5,
      delay: 0.3 + i * 0.15,
      size: 44,
    });
  }

  // 9 小鸟 (Birds) - Upper sky and canopy, majestic sweeping paths
  for (let i = 0; i < 9; i++) {
    items.push({
      id: `bird-${i}`,
      type: 'bird',
      index: i,
      baseX: 18 + (i % 5) * 16,
      baseY: 15 + Math.floor(i / 5) * 18,
      rX1: 14 + (i % 4) * 3,
      rX2: 8 + (i % 3) * 2,
      rY1: 10 + (i % 3) * 3,
      rY2: 7 + (i % 2) * 2,
      w1: 0.55 + (i % 4) * 0.06,
      w2: 0.95 + (i % 3) * 0.08,
      w3: 0.6 + (i % 3) * 0.07,
      w4: 1.05 + (i % 4) * 0.06,
      p1: (i * 1.5) % (Math.PI * 2),
      p2: (i * 2.7) % (Math.PI * 2),
      p3: (i * 1.1) % (Math.PI * 2),
      p4: (i * 2.0) % (Math.PI * 2),
      startX: 85 - i * 9,
      startY: -25 - (i % 3) * 10,
      delay: 0.2 + i * 0.1,
      size: 48,
    });
  }

  // 27 蜜蜂 (Bees) - Buzzing across middle & tree regions, active flight
  for (let i = 0; i < 27; i++) {
    const ring = Math.floor(i / 9);
    const ringAngle = ((i % 9) / 9) * Math.PI * 2;
    items.push({
      id: `bee-${i}`,
      type: 'bee',
      index: i,
      baseX: 52 + Math.cos(ringAngle) * (14 + ring * 10) + (i % 3) * 4,
      baseY: 34 + Math.sin(ringAngle) * (10 + ring * 8) + (i % 2) * 4,
      rX1: 8 + (i % 4) * 2.5,
      rX2: 5 + (i % 3) * 2,
      rY1: 7 + (i % 3) * 2.5,
      rY2: 4 + (i % 4) * 1.8,
      w1: 1.1 + (i % 6) * 0.12,
      w2: 1.7 + (i % 4) * 0.15,
      w3: 1.2 + (i % 5) * 0.11,
      w4: 1.8 + (i % 3) * 0.14,
      p1: (i * 0.8) % (Math.PI * 2),
      p2: (i * 1.9) % (Math.PI * 2),
      p3: (i * 2.5) % (Math.PI * 2),
      p4: (i * 1.2) % (Math.PI * 2),
      startX: 30 + (i % 9) * 6,
      startY: -12 - Math.floor(i / 9) * 8,
      delay: 0.15 + i * 0.045,
      size: 32,
    });
  }

  return items;
}

interface AnimalsSwarmProps {
  mode: 'flyIn' | 'running' | 'paused';
  hivePos: { x: number; y: number };
  onFlyInComplete?: () => void;
  onBeesReturnedToHive?: () => void;
  frozenSnapshot?: Record<string, { x: number; y: number; scale: number; opacity: number; angle: number }> | null;
  onUpdateSnapshot?: (snapshot: Record<string, { x: number; y: number; scale: number; opacity: number; angle: number }>) => void;
}

export const AnimalsSwarm: React.FC<AnimalsSwarmProps> = ({
  mode,
  hivePos,
  onFlyInComplete,
  onBeesReturnedToHive,
  frozenSnapshot,
  onUpdateSnapshot,
}) => {
  const swarm = useMemo(() => createAnimalSwarm(), []);
  const [positions, setPositions] = useState<
    Record<string, { x: number; y: number; scale: number; opacity: number; angle: number; isHidden?: boolean }>
  >({});

  const animStateRef = useRef({
    startTime: performance.now(),
    pauseStartTime: 0,
    hasNotifiedFlyIn: false,
    hasNotifiedBeesHome: false,
    frozenPos: {} as Record<string, { x: number; y: number; scale: number; opacity: number; angle: number }>,
  });

  // Track mode transitions
  useEffect(() => {
    if (mode === 'paused') {
      animStateRef.current.pauseStartTime = performance.now();
      animStateRef.current.hasNotifiedBeesHome = false;
    }
  }, [mode]);

  useEffect(() => {
    // If external frozen snapshot is provided (e.g. Page 3 book perspective freeze)
    if (frozenSnapshot && Object.keys(frozenSnapshot).length > 0) {
      setPositions(frozenSnapshot);
      return;
    }

    let rafId: number;

    const tick = () => {
      const now = performance.now();
      const elapsed = (now - animStateRef.current.startTime) / 1000;
      const nextPositions: Record<
        string,
        { x: number; y: number; scale: number; opacity: number; angle: number; isHidden?: boolean }
      > = {};

      if (mode === 'flyIn') {
        let allCompleted = true;

        for (const item of swarm) {
          const itemElapsed = Math.max(0, elapsed - item.delay);
          const duration = 2.6;
          const p = Math.min(1, itemElapsed / duration);

          if (p < 1) {
            allCompleted = false;
          }

          // Smooth cubic ease-out
          const ease = 1 - Math.pow(1 - p, 3);

          // Target position on curve
          const t = elapsed;
          const targetX =
            item.baseX +
            item.rX1 * Math.cos(item.w1 * t + item.p1) +
            item.rX2 * Math.sin(item.w2 * t + item.p2);
          const targetY =
            item.baseY +
            item.rY1 * Math.sin(item.w3 * t + item.p3) +
            item.rY2 * Math.cos(item.w4 * t + item.p4);

          const curX = item.startX + (targetX - item.startX) * ease;
          const curY = item.startY + (targetY - item.startY) * ease;
          const scale = 0.15 + 0.85 * ease;
          const opacity = 0.1 + 0.9 * ease;

          // Velocity angle for facing direction
          const vx =
            -item.rX1 * item.w1 * Math.sin(item.w1 * t + item.p1) +
            item.rX2 * item.w2 * Math.cos(item.w2 * t + item.p2);
          const angle = vx < 0 ? 180 : 0;

          nextPositions[item.id] = { x: curX, y: curY, scale, opacity, angle };
        }

        if (allCompleted && !animStateRef.current.hasNotifiedFlyIn) {
          animStateRef.current.hasNotifiedFlyIn = true;
          if (onFlyInComplete) onFlyInComplete();
        }
      } else if (mode === 'running') {
        const t = elapsed;

        for (const item of swarm) {
          const curX =
            item.baseX +
            item.rX1 * Math.cos(item.w1 * t + item.p1) +
            item.rX2 * Math.sin(item.w2 * t + item.p2);
          const curY =
            item.baseY +
            item.rY1 * Math.sin(item.w3 * t + item.p3) +
            item.rY2 * Math.cos(item.w4 * t + item.p4);

          // Velocity for facing direction
          const vx =
            -item.rX1 * item.w1 * Math.sin(item.w1 * t + item.p1) +
            item.rX2 * item.w2 * Math.cos(item.w2 * t + item.p2);
          const angle = vx < 0 ? 180 : 0;

          nextPositions[item.id] = {
            x: curX,
            y: curY,
            scale: 1,
            opacity: 1,
            angle,
          };
        }

        // Cache positions in case of pause
        animStateRef.current.frozenPos = { ...nextPositions };
        if (onUpdateSnapshot) {
          onUpdateSnapshot(nextPositions);
        }
      } else if (mode === 'paused') {
        const pauseElapsed = Math.max(0, (now - animStateRef.current.pauseStartTime) / 1000);
        const frozen = animStateRef.current.frozenPos;
        let allBeesIn = true;

        for (const item of swarm) {
          const freezePos = frozen[item.id] || {
            x: item.baseX,
            y: item.baseY,
            scale: 1,
            opacity: 1,
            angle: 0,
          };

          if (item.type !== 'bee') {
            // Dragonflies, butterflies, birds freeze completely in mid-air
            nextPositions[item.id] = { ...freezePos };
          } else {
            // Bees fly back to the beehive entrance over 1.8s
            const beeStagger = item.index * 0.035;
            const beeElapsed = Math.max(0, pauseElapsed - beeStagger);
            const duration = 1.6;
            const p = Math.min(1, beeElapsed / duration);

            if (p < 1) {
              allBeesIn = false;
            }

            // Smooth S-curve easing
            const ease = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;

            const targetX = hivePos.x;
            const targetY = hivePos.y;

            // Bee 0 is the one that peeks its head out of the hive hole
            if (item.index === 0) {
              const curX = freezePos.x + (targetX - freezePos.x) * ease;
              const curY = freezePos.y + (targetY - freezePos.y) * ease;
              // Bee 0 reaches hive and peeking sprite takes over
              const isHome = p >= 1;
              nextPositions[item.id] = {
                x: curX,
                y: curY,
                scale: isHome ? 0 : 1 - ease * 0.3,
                opacity: isHome ? 0 : 1,
                angle: targetX < freezePos.x ? 180 : 0,
                isHidden: isHome,
              };
            } else {
              // The other 26 bees fly in, shrink, and vanish inside the hole
              const curX = freezePos.x + (targetX - freezePos.x) * ease;
              const curY = freezePos.y + (targetY - freezePos.y) * ease;
              const scale = Math.max(0, 1 - ease * 0.85);
              const opacity = Math.max(0, 1 - ease * 1.1);

              nextPositions[item.id] = {
                x: curX,
                y: curY,
                scale,
                opacity,
                angle: targetX < freezePos.x ? 180 : 0,
                isHidden: p >= 1,
              };
            }
          }
        }

        if (allBeesIn && !animStateRef.current.hasNotifiedBeesHome) {
          animStateRef.current.hasNotifiedBeesHome = true;
          if (onBeesReturnedToHive) onBeesReturnedToHive();
        }
      }

      setPositions(nextPositions);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [mode, swarm, hivePos, onFlyInComplete, onBeesReturnedToHive, frozenSnapshot, onUpdateSnapshot]);

  return (
    <div className="absolute inset-0 pointer-events-none select-none z-20 overflow-hidden">
      {swarm.map((item) => {
        const pos = positions[item.id];
        if (!pos || pos.isHidden) return null;

        return (
          <div
            key={item.id}
            className="absolute transition-transform duration-75 will-change-transform"
            style={{
              left: `${pos.x}%`,
              top: `${pos.y}%`,
              transform: `translate(-50%, -50%) scale(${pos.scale}) scaleX(${pos.angle === 180 ? -1 : 1})`,
              opacity: pos.opacity,
            }}
          >
            {item.type === 'dragonfly' && <DragonflySprite size={item.size} />}
            {item.type === 'butterfly' && <ButterflySprite size={item.size} />}
            {item.type === 'bird' && <BirdSprite size={item.size} />}
            {item.type === 'bee' && <BeeSprite size={item.size} />}
          </div>
        );
      })}
    </div>
  );
};
