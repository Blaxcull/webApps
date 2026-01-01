// LeftVertical.tsx
import { useState, useEffect, useRef } from 'react';
import { isKeyPressed } from './keyState';

const LeftVertical = () => {
  const divRef = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState(0);
  const animationRef = useRef<number | undefined>(undefined);
  const lastTimeRef = useRef<number>(0);

  // Center paddle on mount and resize
  useEffect(() => {
    const child = divRef.current;
    const parent = child?.parentElement;
    if (!parent || !child) return;

    const resizeObserver = new ResizeObserver(() => {
      const centeredTop = (parent.clientHeight - child.clientHeight) / 2;
      setTop(Math.max(0, centeredTop));
    });

    resizeObserver.observe(parent);
    const centeredTop = (parent.clientHeight - child.clientHeight) / 2;
    setTop(Math.max(0, centeredTop));

    return () => resizeObserver.disconnect();
  }, []);

  // Smooth animation loop
  useEffect(() => {
    const animate = (timestamp: number) => {
      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const deltaTime = timestamp - lastTimeRef.current;
      lastTimeRef.current = timestamp;

      const child = divRef.current;
      const parent = child?.parentElement;
      if (!parent || !child) {
        animationRef.current = requestAnimationFrame(animate);
        return;
      }

      const maxTop = Math.max(0, parent.clientHeight - child.clientHeight);
      const speed = 0.3; // pixels per millisecond
      const movement = speed * deltaTime;

      setTop(prevTop => {
        let newTop = prevTop;

        if (isKeyPressed('w') || isKeyPressed('W')) {
          newTop = Math.max(0, newTop - movement);
        }
        if (isKeyPressed('s') || isKeyPressed('S')) {
          newTop = Math.min(maxTop, newTop + movement);
        }

        return newTop;
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={divRef}
      className="w-4 h-32 absolute rounded-lg bg-black dark:bg-white shadow-lg"
      style={{ 
        top: `${top}px`, 
        left: '32px',
      }}
      id="leftVertical"
    />
  );
};

export default LeftVertical;
