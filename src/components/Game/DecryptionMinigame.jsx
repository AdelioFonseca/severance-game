import React, { useState, useEffect } from 'react';
import { sounds } from '../../utils/sound';

const DecryptionMinigame = ({ onDecrypt, onFailure }) => {
    const [grid, setGrid] = useState([]);
    const [target, setTarget] = useState(1);
    const [timeLeft, setTimeLeft] = useState(10);
    const [gameOver, setGameOver] = useState(false);

    useEffect(() => {
        // Generate 3x3 grid with numbers 1-9 scattered
        const numbers = Array.from({ length: 9 }, (_, i) => i + 1);
        // Shuffle
        for (let i = numbers.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
        }
        setGrid(numbers);
    }, []);

    useEffect(() => {
        if (gameOver) return;
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    clearInterval(timer);
                    handleFailure();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, [gameOver]);

    const handleFailure = () => {
        setGameOver(true);
        sounds.error();
        if (onFailure) onFailure();

        // Auto-reset after 2 seconds
        setTimeout(() => {
            // Reshuffle grid
            const numbers = Array.from({ length: 9 }, (_, i) => i + 1);
            for (let i = numbers.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
            }
            setGrid(numbers);
            setTarget(1);
            setTimeLeft(10);
            setGameOver(false);
        }, 2000);
    };

    const handleClick = (num) => {
        if (gameOver) return;

        if (num === target) {
            sounds.click();
            if (target === 9) {
                // Win
                setGameOver(true);
                sounds.approve();
                setTimeout(onDecrypt, 500);
            } else {
                setTarget(prev => prev + 1);
            }
        } else {
            // Wrong number
            sounds.reject();
            setTimeLeft(prev => Math.max(0, prev - 2)); // Penalty
        }
    };

    return (
        <div className="decryption-overlay">
            <div className="decryption-header">
                <span>ENCRYPTED SIGNAL DETECTED</span>
                <span className="timer" style={{ color: timeLeft < 5 ? 'var(--lumon-alert)' : 'var(--lumon-text)' }}>
                    00:{timeLeft.toString().padStart(2, '0')}
                </span>
            </div>
            <div className="instruction">SEQUENCE REQUIRED: ASCENDING</div>

            <div className="grid-container">
                {grid.map((num, i) => (
                    <button
                        key={i}
                        className={`grid-btn ${num < target ? 'completed' : ''}`}
                        onClick={() => handleClick(num)}
                        disabled={num < target || gameOver}
                    >
                        {num}
                    </button>
                ))}
            </div>

            <style>{`
        .decryption-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 10, 0, 0.95);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          z-index: 20;
          border: 2px solid var(--lumon-alert);
        }
        .decryption-header {
          width: 80%;
          display: flex;
          justify-content: space-between;
          color: var(--lumon-alert);
          font-weight: bold;
          margin-bottom: 10px;
          font-size: 1.2rem;
          animation: blink 1s infinite;
        }
        .instruction {
          color: var(--lumon-text-dim);
          margin-bottom: 20px;
          font-size: 0.9rem;
        }
        .grid-container {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
        }
        .grid-btn {
          width: 60px;
          height: 60px;
          font-size: 1.5rem;
          background: transparent;
          border: 2px solid var(--lumon-text);
          color: var(--lumon-text);
          cursor: pointer;
          transition: all 0.1s;
        }
        .grid-btn:hover:not(:disabled) {
          background: var(--lumon-text);
          color: var(--lumon-bg);
          transform: scale(1.1);
        }
        .grid-btn.completed {
          border-color: var(--lumon-text-dim);
          color: var(--lumon-text-dim);
          opacity: 0.3;
        }
        .grid-btn:active {
          transform: scale(0.95);
        }
      `}</style>
        </div>
    );
};

export default DecryptionMinigame;
