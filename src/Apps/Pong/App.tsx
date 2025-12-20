import { useEffect, useRef, useState } from "react";
import Window from "@/components/window";
import LeftVertical from "./components/LeftVertical";
import RightVertical from "./components/RightVertical";
import Ball from "./components/Ball";


const Pong = () => {

    const verticalRef = useRef<HTMLDivElement>(null);

  const handleWindowClick = () => {
    verticalRef.current?.focus(); // Focus the child div
  };



const containerRef = useRef<HTMLDivElement | null>(null);
  const [boxSize, setBoxSize] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new ResizeObserver(() => {
      const { width, height } = container.getBoundingClientRect();
      setBoxSize(Math.min(width, height));
    });

    observer.observe(container);

    const { width, height } = container.getBoundingClientRect();
    setBoxSize(Math.min(width, height));

    return () => observer.disconnect();
  }, []);

  return (
    <Window 

    className="pongWindow"
    >
      <div
        ref={containerRef}
        className="flex items-center justify-center w-full h-[calc(100%-1.5rem)] overflow-hidden"
      >
        <div
          className=" relative w-full h-full min-h-30 min-w-30 flex flex-col items-start justify-center relative   border-2 border-red-500 bg-white"

          style={{
            width: boxSize*1.5,
            height: boxSize,
          }}
          id="gameWindow"

    onClick={handleWindowClick}
          >
          <LeftVertical />
          <Ball />
          <RightVertical />
        </div>
      </div>

    </Window>
  );
};

export default Pong;
