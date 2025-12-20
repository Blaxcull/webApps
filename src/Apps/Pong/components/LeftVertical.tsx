// LeftVertical.tsx
import { useState, useEffect, useRef } from 'react';
import { isKeyPressed } from './keyState';

const LeftVertical = () => {
  const divRef = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState(0);

  useEffect(() => {
    let animationFrameId: number;

    const updatePosition = () => {
      const child = divRef.current;
      const parent = child?.parentElement;
      if (!parent || !child) return;

      const maxTop = Math.max(0, parent.clientHeight - child.clientHeight);
      const step = 7; // smaller step for smooth movement

      let newTop = top;

      if (isKeyPressed('w') || isKeyPressed('W')) {
        newTop = Math.max(0, newTop - step);
      }
      if (isKeyPressed('s') || isKeyPressed('S')) {
        newTop = Math.min(maxTop, newTop + step);
      }

      if (newTop !== top) {
        setTop(newTop);
      }

      animationFrameId = requestAnimationFrame(updatePosition);
    };

    animationFrameId = requestAnimationFrame(updatePosition);
    return () => cancelAnimationFrame(animationFrameId);
  }, [top]);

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

  return (
    <div
      ref={divRef}
      className="bg-black w-5 h-25 absolute"
      style={{ top: `${top}px`, left: '20px' }}
      id="leftVertical"
    />
  );
};

export default LeftVertical;
