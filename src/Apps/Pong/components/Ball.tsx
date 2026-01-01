// Ball.tsx
import { useEffect, useRef, useState, useCallback } from "react";
import { Button } from "@/components/ui/button";

interface BallProps {
  isPaused: boolean;
  onScoreUpdate?: (score: { left: number; right: number }) => void;
  onGameStarted?: (started: boolean) => void;
}

const Ball = ({ isPaused, onScoreUpdate, onGameStarted }: BallProps) => {
  const ballRef = useRef<HTMLDivElement>(null);
  const [score, setScore] = useState({ left: 0, right: 0 });
  const [gameStarted, setGameStarted] = useState(false);

  const triggerScreenShake = useCallback(() => {
    const gameWindow = document.getElementById("gameWindow");
    if (gameWindow) {
      // Add shake class
      gameWindow.classList.add("shake");
      
      // Remove shake class after animation completes
      setTimeout(() => {
        gameWindow.classList.remove("shake");
      }, 500);
    }
  }, []);

  // Check for winner and update parent
  useEffect(() => {
    // Notify parent of score updates
    if (onScoreUpdate) {
      onScoreUpdate(score);
    }
  }, [score, onScoreUpdate]);

  // Check for winner (derived state)
  const winner = score.left >= 10 ? "Left Player Wins!" : 
                 score.right >= 10 ? "Right Player Wins!" : null;

  const ballAnimationRef = useRef<number | undefined>(undefined);
  const ballStateRef = useRef({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    currentSpeed: 0.3,
    lastTime: 0
  });

  useEffect(() => {
    const ball = ballRef.current;
    const container = document.getElementById("gameWindow");
    
    if (!ball || !container) return;

    // Reset ball state when game starts/stops
    const initialX = container.offsetWidth / 2 - 10;
    const initialY = container.offsetHeight / 2 - 10;
    
    ballStateRef.current = {
      x: initialX,
      y: initialY,
      vx: 0,
      vy: 0,
      currentSpeed: 0.3,
      lastTime: 0
    };

    // Set initial position immediately
    ball.style.left = `${initialX}px`;
    ball.style.top = `${initialY}px`;

    const BALL_SIZE = 20; // matches w-5 h-5 (5 * 4 = 20px in Tailwind)
    const MAX_SPEED = 0.5;
    const SPEED_INCREMENT = 0.02;

    const animate = (timestamp: number) => {
      if (!ballStateRef.current.lastTime) ballStateRef.current.lastTime = timestamp;
      const deltaTime = Math.min(timestamp - ballStateRef.current.lastTime, 32); // Cap at 30fps equivalent
      ballStateRef.current.lastTime = timestamp;

      const state = ballStateRef.current;
      
      // Keep ball centered if game not active or paused
      if (!gameStarted || winner || isPaused) {
        state.x = container.offsetWidth / 2 - BALL_SIZE / 2;
        state.y = container.offsetHeight / 2 - BALL_SIZE / 2;
        state.vx = 0;
        state.vy = 0;
        state.currentSpeed = 0.3;
      } else {
        // Initialize velocity on first frame after start
        if (state.vx === 0 && state.vy === 0) {
          state.vx = (Math.random() > 0.5 ? 1 : -1) * 0.3;
          state.vy = 0;
        }

        // Move ball with delta time
        state.x += state.vx * deltaTime;
        state.y += state.vy * deltaTime;

        const containerWidth = container.offsetWidth;
        const containerHeight = container.offsetHeight;

        // Wall bounces with small buffer
        if (state.y <= 0) {
          state.y = 1; // Small buffer to prevent sticking
          state.vy = Math.abs(state.vy);
        } else if (state.y + BALL_SIZE >= containerHeight) {
          state.y = containerHeight - BALL_SIZE - 1; // Small buffer
          state.vy = -Math.abs(state.vy);
        }

        // Get paddle elements
        const left = document.getElementById("leftVertical");
        const right = document.getElementById("rightVertical");
        
        if (left && right) {
           // Paddle positions
          const leftRect = left.getBoundingClientRect();
          const rightRect = right.getBoundingClientRect();
          const containerRect = container.getBoundingClientRect();

          const leftPaddle = {
            left: leftRect.left - containerRect.left,
            right: leftRect.left - containerRect.left + left.offsetWidth,
            top: leftRect.top - containerRect.top,
            bottom: leftRect.top - containerRect.top + left.offsetHeight,
          };

          const rightPaddle = {
            left: rightRect.left - containerRect.left,
            right: rightRect.left - containerRect.left + right.offsetWidth,
            top: rightRect.top - containerRect.top,
            bottom: rightRect.top - containerRect.top + right.offsetHeight,
          };



          const ballBox = {
            left: state.x,
            right: state.x + BALL_SIZE,
            top: state.y,
            bottom: state.y + BALL_SIZE,
          };

           // LEFT PADDLE HIT
          if (
            state.vx < 0 &&
            ballBox.left <= leftPaddle.right &&
            ballBox.right >= leftPaddle.left &&
            ballBox.bottom >= leftPaddle.top &&
            ballBox.top <= leftPaddle.bottom
          ) {
            state.currentSpeed = Math.min(state.currentSpeed + SPEED_INCREMENT, MAX_SPEED);
            const impact = (ballBox.top + BALL_SIZE / 2 - leftPaddle.top) / (leftPaddle.bottom - leftPaddle.top);
            const angle = (impact - 0.5) * 2;
            state.vx = state.currentSpeed;
            state.vy = angle * (state.currentSpeed / 2);
            state.x = leftPaddle.right;
          }

           // RIGHT PADDLE HIT
          if (
            state.vx > 0 &&
            ballBox.right >= rightPaddle.left &&
            ballBox.left <= rightPaddle.right &&
            ballBox.bottom >= rightPaddle.top &&
            ballBox.top <= rightPaddle.bottom
          ) {
            state.currentSpeed = Math.min(state.currentSpeed + SPEED_INCREMENT, MAX_SPEED);
            const impact = (ballBox.top + BALL_SIZE / 2 - rightPaddle.top) / (rightPaddle.bottom - rightPaddle.top);
            const angle = (impact - 0.5) * 2;
            state.vx = -state.currentSpeed;
            state.vy = angle * (state.currentSpeed / 2);
            state.x = rightPaddle.left - BALL_SIZE;
          }
        }

        // Scoring - only score if ball is moving in that direction
        if (state.x <= 0 && state.vx < 0) {
          // Ball passed left side while moving left
          setScore(prev => ({ ...prev, right: prev.right + 1 }));
          triggerScreenShake();
          // Reset ball position
          state.x = container.offsetWidth / 2 - BALL_SIZE / 2;
          state.y = container.offsetHeight / 2 - BALL_SIZE / 2;
          state.vx = 0;
          state.vy = 0;
          state.currentSpeed = 0.3;
        } else if (state.x + BALL_SIZE >= containerWidth && state.vx > 0) {
          // Ball passed right side while moving right
          setScore(prev => ({ ...prev, left: prev.left + 1 }));
          triggerScreenShake();
          state.x = container.offsetWidth / 2 - BALL_SIZE / 2;
          state.y = container.offsetHeight / 2 - BALL_SIZE / 2;
          state.vx = 0;
          state.vy = 0;
          state.currentSpeed = 0.3;
        }
      }

      // Update ball position - use left/top for proper layout positioning
      ball.style.left = `${state.x}px`;
      ball.style.top = `${state.y}px`;

      ballAnimationRef.current = requestAnimationFrame(animate);
    };

    ballAnimationRef.current = requestAnimationFrame(animate);

    return () => {
      if (ballAnimationRef.current) {
        cancelAnimationFrame(ballAnimationRef.current);
      }
    };
  }, [gameStarted, winner, isPaused, triggerScreenShake]);

  const startGame = () => {
    setScore({ left: 0, right: 0 });
    setGameStarted(true);
    if (onGameStarted) {
      onGameStarted(true);
    }
  };




  return (
    <>
      <div 
        ref={ballRef} 
        className="absolute w-5 h-5 rounded-full bg-black dark:bg-white shadow-lg"
        style={{ left: '0px', top: '0px' }}
      />
      
      {/* Score Display */}
      <div className="absolute top-4 sm:top-6 left-1/2 -translate-x-1/2 flex items-center gap-4 sm:gap-8">
        <div className="flex flex-col items-center">
          <div className="text-[10px] sm:text-xs text-foreground uppercase tracking-wider">LEFT</div>
          <div className="text-3xl sm:text-5xl font-bold text-foreground">
            {score.left}
          </div>
        </div>
        <div className="text-xl sm:text-2xl text-foreground font-bold">:</div>
        <div className="flex flex-col items-center">
          <div className="text-[10px] sm:text-xs text-foreground uppercase tracking-wider">RIGHT</div>
          <div className="text-3xl sm:text-5xl font-bold text-foreground">
            {score.right}
          </div>
        </div>
      </div>

      {/* Start Screen */}
      {!gameStarted && !winner && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm fade-in">
          <div className="text-foreground text-2xl sm:text-4xl font-bold mb-6 sm:mb-8 tracking-wider">PONG</div>
          <div className="text-foreground/90 text-sm sm:text-lg mb-1 sm:mb-2">Use W/S keys for left paddle</div>
          <div className="text-foreground/90 text-sm sm:text-lg mb-6 sm:mb-8">Use ↑/↓ arrows for right paddle</div>
          <Button
            onClick={startGame}
            size="lg"
            className="px-8 py-6 text-lg font-bold bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            START GAME
          </Button>
        </div>
      )}

      {/* Winner Screen */}
      {winner && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/90 backdrop-blur-sm fade-in">
          <div className="text-foreground text-3xl sm:text-5xl font-bold mb-4 sm:mb-6">
            {winner}
          </div>
          <div className="text-foreground/80 text-base sm:text-xl mb-6 sm:mb-8">Final Score: {score.left} - {score.right}</div>
          <Button
            onClick={startGame}
            size="lg"
            variant="secondary"
            className="px-8 py-6 text-lg font-bold shadow-lg hover:shadow-xl transition-all duration-300"
          >
            PLAY AGAIN
          </Button>
        </div>
      )}
    </>
  );
};

export default Ball;
