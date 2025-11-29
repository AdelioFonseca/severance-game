import React, { useState, useEffect } from 'react';
import { sounds } from '../../utils/sound';
import '../../pixel-art.css';

const PatternMatchingMinigame = ({ onDecrypt, onFailure }) => {
    const [targetPattern, setTargetPattern] = useState([]);
    const [playerPattern, setPlayerPattern] = useState([]);
    const [showPattern, setShowPattern] = useState(true);
    const [timeLeft, setTimeLeft] = useState(20);
    const [gameOver, setGameOver] = useState(false);
    const [patternShownTime, setPatternShownTime] = useState(3);

    const GRID_SIZE = 16; // 4x4 grid

    useEffect(() => {
        // Generate random pattern (5-7 cells)
        const patternSize = 5 + Math.floor(Math.random() * 3);
        const pattern = [];

        while (pattern.length < patternSize) {
            const cell = Math.floor(Math.random() * GRID_SIZE);
            if (!pattern.includes(cell)) {
                pattern.push(cell);
            }
        }

        setTargetPattern(pattern);
        setPlayerPattern([]);
    }, []);

    // Hide pattern after 3 seconds
    useEffect(() => {
        if (patternShownTime <= 0) {
            setShowPattern(false);
            return;
        }

        const timer = setInterval(() => {
            setPatternShownTime(prev => {
                if (prev <= 1) {
                    clearInterval(timer);
                    setShowPattern(false);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    // Main countdown timer
    useEffect(() => {
        if (gameOver || showPattern) return;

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
    }, [gameOver, showPattern]);

    const handleFailure = () => {
        setGameOver(true);
        sounds.error();
        if (onFailure) onFailure();

        // Auto-reset after 2 seconds
        setTimeout(() => {
            const patternSize = 5 + Math.floor(Math.random() * 3);
            const pattern = [];

            while (pattern.length < patternSize) {
                const cell = Math.floor(Math.random() * GRID_SIZE);
                if (!pattern.includes(cell)) {
                    pattern.push(cell);
                }
            }

            setTargetPattern(pattern);
            setPlayerPattern([]);
            setShowPattern(true);
            setPatternShownTime(3);
            setTimeLeft(20);
            setGameOver(false);
        }, 2000);
    };

    const handleCellClick = (index) => {
        if (gameOver || showPattern) return;

        sounds.click();

        let newPattern;
        if (playerPattern.includes(index)) {
            // Deselect
            newPattern = playerPattern.filter(i => i !== index);
        } else {
            // Select
            newPattern = [...playerPattern, index];
        }

        setPlayerPattern(newPattern);

        // Check if pattern is complete and correct
        if (newPattern.length === targetPattern.length) {
            // Sort both arrays to compare
            const sortedPlayer = [...newPattern].sort((a, b) => a - b);
            const sortedTarget = [...targetPattern].sort((a, b) => a - b);

            const isCorrect = sortedPlayer.every((val, idx) => val === sortedTarget[idx]);

            if (isCorrect) {
                // Win!
                setGameOver(true);
                sounds.approve();
                setTimeout(onDecrypt, 500);
            } else {
                // Wrong pattern - clear and penalty
                sounds.reject();
                setPlayerPattern([]);
                setTimeLeft(prev => Math.max(0, prev - 3));
            }
        }
    };

    return (
        <div className="pattern-matching-overlay">
            <div className="pattern-matching-header">
                <span className="pixel-text">MEMORY PATTERN VERIFICATION</span>
                {showPattern ? (
                    <span className="timer pixel-text" style={{ color: 'var(--lumon-highlight)' }}>
                        MEMORIZE: {patternShownTime}s
                    </span>
                ) : (
                    <span
                        className={`timer pixel-text ${timeLeft < 5 ? 'pixel-blink' : ''}`}
                        style={{ color: timeLeft < 5 ? 'var(--lumon-alert)' : 'var(--lumon-text)' }}
                    >
                        00:{timeLeft.toString().padStart(2, '0')}
                    </span>
                )}
            </div>

            <div className="instruction pixel-text">
                {showPattern ? 'OBSERVE THE PATTERN' : 'REPLICATE THE PATTERN'}
            </div>

            <div className="pattern-grid">
                {Array.from({ length: GRID_SIZE }).map((_, index) => {
                    const isTarget = targetPattern.includes(index);
                    const isSelected = playerPattern.includes(index);

                    return (
                        <button
                            key={index}
                            className={`pixel-cell ${isSelected ? 'active' : ''} ${showPattern && isTarget ? 'target' : ''}`}
                            onClick={() => handleCellClick(index)}
                            disabled={gameOver || showPattern}
                        >
                            {showPattern && isTarget && '█'}
                            {!showPattern && isSelected && '█'}
                        </button>
                    );
                })}
            </div>

            <div className="pattern-info pixel-text">
                {!showPattern && (
                    <span>
                        Selected: {playerPattern.length} / {targetPattern.length}
                    </span>
                )}
            </div>

            <style>{`
        .pattern-matching-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 10, 0, 0.98);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          z-index: 20;
          border: 3px solid var(--lumon-alert);
          padding: 20px;
        }

        .pattern-matching-header {
          width: 90%;
          display: flex;
          justify-content: space-between;
          color: var(--lumon-alert);
          font-weight: bold;
          margin-bottom: 15px;
          font-size: 1.1rem;
        }

        .instruction {
          color: var(--lumon-text-dim);
          margin-bottom: 20px;
          font-size: 0.9rem;
        }

        .pattern-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 8px;
          max-width: 300px;
          margin-bottom: 15px;
        }

        .pixel-cell {
          width: 60px;
          height: 60px;
          font-size: 2rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .pixel-cell.target {
          background: var(--pixel-bright);
          color: var(--pixel-black);
          animation: pulse 0.5s ease-in-out infinite;
        }

        .pixel-cell.active {
          background: var(--pixel-bright);
          color: var(--pixel-black);
        }

        .pattern-info {
          color: var(--lumon-text);
          font-size: 0.9rem;
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.6;
          }
        }
      `}</style>
        </div>
    );
};

export default PatternMatchingMinigame;
