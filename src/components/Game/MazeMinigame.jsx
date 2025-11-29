import React, { useState, useEffect, useCallback } from 'react';
import { sounds } from '../../utils/sound';
import '../../pixel-art.css';

const MAZE_SIZE = 15;
const CELL_SIZE = 20;

// Simple maze layout (1 = wall, 0 = path, 2 = start, 3 = end)
const MAZE_LAYOUT = [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 2, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1],
    [1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1],
    [1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1],
    [1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1],
    [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 1],
    [1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 3, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
];

const MazeMinigame = ({ onClose, onWin }) => {
    const [playerPos, setPlayerPos] = useState({ x: 1, y: 1 });
    const [gameWon, setGameWon] = useState(false);
    const [time, setTime] = useState(0);

    useEffect(() => {
        if (gameWon) return;
        const timer = setInterval(() => setTime(t => t + 1), 1000);
        return () => clearInterval(timer);
    }, [gameWon]);

    const handleMove = useCallback((dx, dy) => {
        if (gameWon) return;

        const newX = playerPos.x + dx;
        const newY = playerPos.y + dy;

        // Check bounds and walls
        if (
            newY >= 0 && newY < MAZE_LAYOUT.length &&
            newX >= 0 && newX < MAZE_LAYOUT[0].length &&
            MAZE_LAYOUT[newY][newX] !== 1
        ) {
            setPlayerPos({ x: newX, y: newY });

            // Check win condition
            if (MAZE_LAYOUT[newY][newX] === 3) {
                setGameWon(true);
                sounds.levelComplete();
                if (onWin) onWin(time);
            } else {
                // sounds.click(); // Too noisy for movement
            }
        } else {
            sounds.reject(); // Hit wall
        }
    }, [playerPos, gameWon, time, onWin]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            switch (e.key) {
                case 'ArrowUp': case 'w': handleMove(0, -1); break;
                case 'ArrowDown': case 's': handleMove(0, 1); break;
                case 'ArrowLeft': case 'a': handleMove(-1, 0); break;
                case 'ArrowRight': case 'd': handleMove(1, 0); break;
                default: break;
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [handleMove]);

    return (
        <div className="maze-overlay" onClick={onClose}>
            <div className="maze-container pixel-art" onClick={e => e.stopPropagation()}>
                <div className="maze-header">
                    <h2 className="pixel-text">SPATIAL REASONING TEST</h2>
                    <div className="maze-stats pixel-text">
                        TIME: {time}s
                    </div>
                </div>

                <div className="maze-grid">
                    {MAZE_LAYOUT.map((row, y) => (
                        <div key={y} className="maze-row">
                            {row.map((cell, x) => {
                                const isPlayer = playerPos.x === x && playerPos.y === y;
                                let cellClass = 'maze-cell';
                                if (cell === 1) cellClass += ' wall';
                                if (cell === 3) cellClass += ' goal';
                                if (isPlayer) cellClass += ' player';

                                return (
                                    <div key={`${x}-${y}`} className={cellClass} />
                                );
                            })}
                        </div>
                    ))}
                </div>

                {gameWon && (
                    <div className="maze-win-message pixel-text">
                        <h3>TEST COMPLETE</h3>
                        <p>SPATIAL ACUITY: EXEMPLARY</p>
                        <button className="pixel-button" onClick={onClose}>EXIT CONSOLE</button>
                    </div>
                )}

                <div className="maze-controls">
                    <div className="d-pad">
                        <button className="pixel-button up" onClick={() => handleMove(0, -1)}>▲</button>
                        <div className="d-pad-row">
                            <button className="pixel-button left" onClick={() => handleMove(-1, 0)}>◄</button>
                            <button className="pixel-button right" onClick={() => handleMove(1, 0)}>►</button>
                        </div>
                        <button className="pixel-button down" onClick={() => handleMove(0, 1)}>▼</button>
                    </div>
                    <div className="instructions pixel-text">
                        <p>NAVIGATE TO THE EXIT</p>
                        <p>USE ARROW KEYS</p>
                    </div>
                </div>
            </div>

            <style>{`
        .maze-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.9);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 60;
        }

        .maze-container {
          background: var(--pixel-black);
          border: 4px solid var(--pixel-bright);
          padding: 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
          box-shadow: 0 0 30px var(--pixel-dim);
        }

        .maze-header {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 2px solid var(--pixel-dim);
          padding-bottom: 10px;
        }

        .maze-header h2 {
          margin: 0;
          color: var(--pixel-bright);
          font-size: 1.2rem;
        }

        .maze-grid {
          display: flex;
          flex-direction: column;
          border: 2px solid var(--pixel-medium);
          background: #000;
        }

        .maze-row {
          display: flex;
        }

        .maze-cell {
          width: ${CELL_SIZE}px;
          height: ${CELL_SIZE}px;
        }

        .maze-cell.wall {
          background: var(--pixel-dim);
          box-shadow: inset 0 0 5px rgba(0,0,0,0.5);
        }

        .maze-cell.goal {
          background: var(--lumon-highlight);
          animation: pulse 1s infinite;
        }

        .maze-cell.player {
          background: var(--pixel-bright);
          box-shadow: 0 0 10px var(--pixel-bright);
        }

        .maze-win-message {
          position: absolute;
          background: rgba(0, 0, 0, 0.9);
          border: 2px solid var(--pixel-bright);
          padding: 20px;
          text-align: center;
          animation: fadeIn 0.5s;
        }

        .maze-controls {
          display: flex;
          gap: 30px;
          align-items: center;
        }

        .d-pad {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 5px;
        }

        .d-pad-row {
          display: flex;
          gap: 5px;
        }

        .d-pad button {
          width: 40px;
          height: 40px;
          padding: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
        }

        .instructions {
          color: var(--lumon-text-dim);
          font-size: 0.9rem;
          text-align: center;
        }
      `}</style>
        </div>
    );
};

export default MazeMinigame;
