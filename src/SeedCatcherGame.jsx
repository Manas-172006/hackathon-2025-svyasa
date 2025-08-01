import React, { useState, useEffect, useCallback, useRef } from 'react';
import './SeedCatcherGame.css';

const GAME_WIDTH = 800;
const GAME_HEIGHT = 600;
const CATCHER_WIDTH = 100;
const SEED_SIZE = 20;
const SEED_SPEED = 10;
const CATCHER_SPEED = 25;

function SeedCatcherGame() {
  const [catcherX, setCatcherX] = useState((GAME_WIDTH - CATCHER_WIDTH) / 2);
  const [seeds, setSeeds] = useState([]);
  const [score, setScore] = useState(0);
  const [missed, setMissed] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  // Refs to hold the current state for use inside the game loop interval
  const catcherXRef = useRef(catcherX);
  catcherXRef.current = catcherX;

  const scoreRef = useRef(score);
  scoreRef.current = score;

  const missedRef = useRef(missed);
  missedRef.current = missed;

  const gameOverRef = useRef(gameOver);
  gameOverRef.current = gameOver;

  // Handle keyboard input to move the catcher
  const handleKeyDown = useCallback((e) => {
    if (gameOverRef.current) return; // Use the ref to check the game state

    if (e.key === 'ArrowLeft') {
      setCatcherX(prevX => Math.max(0, prevX - CATCHER_SPEED));
    } else if (e.key === 'ArrowRight') {
      setCatcherX(prevX => Math.min(GAME_WIDTH - CATCHER_WIDTH, prevX + CATCHER_SPEED));
    }
  }, []); // The dependency array is empty because the ref handles the changing state

  // Add keyboard event listener
  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // Game loop for falling seeds and new seeds
  useEffect(() => {
    const gameInterval = setInterval(() => {
      if (gameOverRef.current) return;

      // Move existing seeds down
      setSeeds(prevSeeds => prevSeeds.map(seed => ({ ...seed, y: seed.y + SEED_SPEED })).filter(seed => {
        // Check for collision with catcher using the ref
        if (seed.y > GAME_HEIGHT - 50 && seed.x > catcherXRef.current && seed.x < catcherXRef.current + CATCHER_WIDTH) {
          setScore(s => s + 1);
          return false; // Remove caught seed
        }
        // Check if seed is missed
        if (seed.y > GAME_HEIGHT) {
          setMissed(m => m + 1);
          return false; // Remove missed seed
        }
        return true;
      }));

      // Add a new seed periodically
      if (Math.random() < 0.05) { // 5% chance to add a new seed each interval
        const newSeed = {
          id: Date.now(),
          x: Math.random() * (GAME_WIDTH - SEED_SIZE),
          y: 0,
        };
        setSeeds(prevSeeds => [...prevSeeds, newSeed]);
      }
    }, 50);

    return () => clearInterval(gameInterval);
  }, []); // Empty dependency array means this effect runs only once

  // Check for game over condition
  useEffect(() => {
    if (missed >= 5) {
      setGameOver(true);
    }
  }, [missed]);

  const restartGame = () => {
    setCatcherX((GAME_WIDTH - CATCHER_WIDTH) / 2);
    setSeeds([]);
    setScore(0);
    setMissed(0);
    setGameOver(false);
  };

  return (
    <div className="game-container">
      <div className="game-header">
        <h1>Seed Catcher</h1>
        <div className="game-stats">
          <span>Score: {score}</span>
          <span>Missed: {missed} / 5</span>
        </div>
      </div>
      <div className="game-area" style={{ width: GAME_WIDTH, height: GAME_HEIGHT }}>
        <div className="catcher" style={{ left: catcherX }}></div>
        {seeds.map(seed => (
          <div key={seed.id} className="seed" style={{ left: seed.x, top: seed.y }}></div>
        ))}
        {gameOver && (
          <div className="game-over-modal">
            <h2>Game Over!</h2>
            <p>Your final score is {score}</p>
            <button onClick={restartGame}>Play Again</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default SeedCatcherGame;
