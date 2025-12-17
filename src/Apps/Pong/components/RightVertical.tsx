// RightVertical.tsx
import { useState, useEffect, useRef } from 'react';
import { isKeyPressed } from './keyState';

const RightVertical = () => {
  const divRef = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState(0);

  useEffect(() => {
    let animationFrameId: number;

    const updatePosition = () => {
      const child = divRef.current;
      const parent = child?.parentElement;
      if (!parent || !child) return;

      const maxTop = Math.max(0, parent.clientHeight - child.clientHeight);
      const step = 4;

      let newTop = top;

      if (isKeyPressed('arrowup')) {
        newTop = Math.max(0, newTop - step);
      }
      if (isKeyPressed('arrowdown')) {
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

  // Auto-center on resize (same as left)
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
      style={{ top: `${top}px`, right: '0px' }}
    />
  );
};

export default RightVertical;
