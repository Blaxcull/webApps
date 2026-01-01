import { useEffect, useRef, useState } from "react";
import Window from "@/components/window";
import LeftVertical from "./components/LeftVertical";
import RightVertical from "./components/RightVertical";
import Ball from "./components/Ball";
import GameControls from "./components/GameControls";


interface PongProps {
  onClose?: () => void;
}

const Pong = ({ onClose }: PongProps) => {
  const verticalRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [score, setScore] = useState({ left: 0, right: 0 });
  const [gameStarted, setGameStarted] = useState(false);
  const [restartKey, setRestartKey] = useState(0);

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
      titleBarContent={
        <div className="flex items-center justify-between w-full px-4">
          <div className="text-white font-medium">Pong</div>
          <div className="flex items-center gap-4">
            <div className="text-white/80 text-sm">
              {score.left} - {score.right}
            </div>
            {onClose && (
              <button
                onClick={onClose}
                className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 transition-colors flex items-center justify-center"
                aria-label="Close window"
                title="Close window"
              >
                <span className="text-white text-[8px] font-bold">×</span>
              </button>
            )}
          </div>
        </div>
      }
    >
      <div
        ref={containerRef}
        className="flex items-center justify-center w-full h-[calc(100%-1.5rem)] overflow-hidden bg-gradient-to-br from-background to-muted p-4"
      >
        <div
          className="relative w-full h-full max-w-4xl max-h-[80vh] aspect-[3/2] flex flex-col items-start justify-center bg-gradient-to-b from-card to-card/80 shadow-2xl rounded-lg border border-border/50 mx-auto"
          role="application"
          aria-label="Pong game court"
          aria-describedby="gameInstructions"

          style={{
            width: boxSize * 1.5,
            height: boxSize,
          }}
          id="gameWindow"
          onClick={handleWindowClick}
          tabIndex={0}
          onKeyDown={(e) => {
            // Allow keyboard navigation within game
            if (e.key === 'Escape') {
              setIsPaused(!isPaused);
            }
          }}
        >
          <div id="gameInstructions" className="sr-only">
            Pong game. Left player uses W and S keys to move paddle up and down.
            Right player uses up and down arrow keys to move paddle.
            Press Escape to pause or resume the game.
          </div>
          {/* Court Lines */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-full bg-gradient-to-b from-transparent via-border/30 to-transparent"></div>
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-border/30 to-transparent"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border-2 border-border/30"></div>
          
          <LeftVertical />
          <Ball 
            key={restartKey}
            isPaused={isPaused} 
            onScoreUpdate={setScore}
            onGameStarted={setGameStarted}
          />
          <RightVertical />
          
          {/* Only show GameControls when game is started */}
          {gameStarted && (
            <GameControls
              isPaused={isPaused}
              onPauseToggle={() => setIsPaused(!isPaused)}
              onRestart={() => {
                setScore({ left: 0, right: 0 });
                setIsPaused(false);
                setGameStarted(false);
                setRestartKey(prev => prev + 1);
              }}
              onSettingsOpen={() => {
                // Settings panel would open here
                console.log("Open settings");
              }}
            />
          )}
        </div>
      </div>
    </Window>
  );
};

export default Pong;
