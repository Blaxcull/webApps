// Ball.tsx
import { useEffect, useRef, useState } from "react";

const Ball = () => {
  const ballRef = useRef<HTMLDivElement>(null);
  const [score, setScore] = useState({ left: 0, right: 0 });
  const [gameStarted, setGameStarted] = useState(false);
  const [winner, setWinner] = useState<string | null>(null);

  // Check for winner
  useEffect(() => {
    if (score.left >= 10) {
      setWinner("Left Player Wins!");
    } else if (score.right >= 10) {
      setWinner("Right Player Wins!");
    }
  }, [score]);

  useEffect(() => {
    const ball = ballRef.current;
    const left = document.getElementById("leftVertical");
    const right = document.getElementById("rightVertical");
    const container = document.getElementById("gameWindow");

    if (!ball || !left || !right || !container) return;

    const BALL_SIZE = 20;
    const BASE_SPEED = 5;
    const MAX_SPEED = 7;
    const SPEED_INCREMENT = 1;

    // Use let so values can be updated
    let x = container.offsetWidth / 2 - BALL_SIZE / 2;
    let y = container.offsetHeight / 2 - BALL_SIZE / 2;
    let vx = 0;
    let vy = 0;
    let currentSpeed = BASE_SPEED;

    let animationId: number;

    const animate = () => {
      // Keep ball centered if game not active
      if (!gameStarted || winner) {
        x = container.offsetWidth / 2 - BALL_SIZE / 2;
        y = container.offsetHeight / 2 - BALL_SIZE / 2;
        vx = 0;
        vy = 0;
        currentSpeed = BASE_SPEED;
      } else {
        // 🔥 Initialize velocity on first frame after start
        if (vx === 0 && vy === 0) {
          vx = (Math.random() > 0.5 ? 1 : -1) * BASE_SPEED;
          vy = 0;
          currentSpeed = BASE_SPEED;
        }

        // Move ball
        x += vx;
        y += vy;

        const containerWidth = container.offsetWidth;
        const containerHeight = container.offsetHeight;

        // Wall bounces
        if (y <= 0) {
          y = 0;
          vy = Math.abs(vy || 1);
        } else if (y + BALL_SIZE >= containerHeight) {
          y = containerHeight - BALL_SIZE;
          vy = -Math.abs(vy || 1);
        }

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
          left: x,
          right: x + BALL_SIZE,
          top: y,
          bottom: y + BALL_SIZE,
        };

        // LEFT PADDLE HIT
        if (
          vx < 0 &&
          ballBox.left <= leftPaddle.right &&
          ballBox.right >= leftPaddle.left &&
          ballBox.bottom >= leftPaddle.top &&
          ballBox.top <= leftPaddle.bottom
        ) {
          currentSpeed = Math.min(currentSpeed + SPEED_INCREMENT, MAX_SPEED);
          const impact = (ballBox.top + BALL_SIZE / 2 - leftPaddle.top) / (leftPaddle.bottom - leftPaddle.top);
          const angle = (impact - 0.5) * 2;
          vx = currentSpeed;
          vy = angle * (currentSpeed / 2);
          if (Math.abs(vy) < 1) vy = Math.sign(vy) || 1;
          x = leftPaddle.right;
        }

        // RIGHT PADDLE HIT
        if (
          vx > 0 &&
          ballBox.right >= rightPaddle.left &&
          ballBox.left <= rightPaddle.right &&
          ballBox.bottom >= rightPaddle.top &&
          ballBox.top <= rightPaddle.bottom
        ) {
          currentSpeed = Math.min(currentSpeed + SPEED_INCREMENT, MAX_SPEED);
          const impact = (ballBox.top + BALL_SIZE / 2 - rightPaddle.top) / (rightPaddle.bottom - rightPaddle.top);
          const angle = (impact - 0.5) * 2;
          vx = -currentSpeed;
          vy = angle * (currentSpeed / 2);
          if (Math.abs(vy) < 1) vy = Math.sign(vy) || 1;
          x = rightPaddle.left - BALL_SIZE;
        }

        // Scoring
        if (ballBox.left <= 0) {
          setScore(prev => ({ ...prev, right: prev.right + 1 }));
          // Reset ball position (speed persists)
          x = container.offsetWidth / 2 - BALL_SIZE / 2;
          y = container.offsetHeight / 2 - BALL_SIZE / 2;
          vx = 0;
          vy = 0;
        } else if (ballBox.right >= containerWidth) {
          setScore(prev => ({ ...prev, left: prev.left + 1 }));
          x = container.offsetWidth / 2 - BALL_SIZE / 2;
          y = container.offsetHeight / 2 - BALL_SIZE / 2;
          vx = 0;
          vy = 0;
        }
      }

      // Always update ball position
      ball.style.left = `${x}px`;
      ball.style.top = `${y}px`;

      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationId);
  }, [gameStarted, winner]);

  const startGame = () => {
    setScore({ left: 0, right: 0 });
    setWinner(null);
    if (!winner) {
      setGameStarted(true);
    }
  };


  return (
    <>
      <div ref={ballRef} className="absolute w-5 h-5 rounded-full bg-gray-500" />
      
      {/* Score */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 text-black font-bold text-xl">
        {score.left} : {score.right}
      </div>

      {/* Start Screen */}
      {!gameStarted && !winner && (
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <button
            onClick={startGame}
            className="px-6 py-3 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition"
          >
            START GAME
          </button>
        </div>
      )}

      {/* Winner Screen */}
      {winner && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-70">
          <div className="text-white text-3xl font-bold mb-6">{winner}</div>
          <button
          onClick={startGame}
            className="px-6 py-3 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition"
          >
            PLAY AGAIN
          </button>
        </div>
      )}
    </>
  );
};

export default Ball;
