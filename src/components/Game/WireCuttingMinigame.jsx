import React, { useState, useEffect } from 'react';
import { sounds } from '../../utils/sound';
import '../../pixel-art.css';

const WireCuttingMinigame = ({ onDecrypt, onFailure }) => {
    const [wires, setWires] = useState([]);
    const [correctSequence, setCorrectSequence] = useState([]);
    const [cutWires, setCutWires] = useState([]);
    const [timeLeft, setTimeLeft] = useState(15);
    const [gameOver, setGameOver] = useState(false);

    useEffect(() => {
        // Generate 6 wires with labels
        const wireLabels = ['ALPHA', 'BETA', 'GAMMA', 'DELTA', 'EPSILON', 'ZETA'];

        // Shuffle wires for display
        const shuffled = [...wireLabels].sort(() => Math.random() - 0.5);
        setWires(shuffled);

        // Correct sequence is alphabetical order
        const correct = [...wireLabels].sort();
        setCorrectSequence(correct);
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
            const wireLabels = ['ALPHA', 'BETA', 'GAMMA', 'DELTA', 'EPSILON', 'ZETA'];
            const shuffled = [...wireLabels].sort(() => Math.random() - 0.5);
            setWires(shuffled);
            setCutWires([]);
            setTimeLeft(15);
            setGameOver(false);
        }, 2000);
    };

    const handleCutWire = (wire) => {
        if (gameOver || cutWires.includes(wire)) return;

        sounds.click();

        const newCutWires = [...cutWires, wire];
        setCutWires(newCutWires);

        // Check if this is the correct next wire in sequence
        const expectedWire = correctSequence[cutWires.length];

        if (wire !== expectedWire) {
            // Wrong wire - time penalty
            sounds.reject();
            setTimeLeft(prev => Math.max(0, prev - 3));
        } else {
            // Correct wire
            sounds.approve();

            // Check if all wires cut in correct order
            if (newCutWires.length === correctSequence.length) {
                // Win!
                setGameOver(true);
                sounds.approve();
                setTimeout(onDecrypt, 500);
            }
        }
    };

    return (
        <div className="wire-cutting-overlay">
            <div className="wire-cutting-header">
                <span className="pixel-text">SECURITY BYPASS REQUIRED</span>
                <span
                    className={`timer pixel-text ${timeLeft < 5 ? 'pixel-blink' : ''}`}
                    style={{ color: timeLeft < 5 ? 'var(--lumon-alert)' : 'var(--lumon-text)' }}
                >
                    00:{timeLeft.toString().padStart(2, '0')}
                </span>
            </div>

            <div className="instruction pixel-text">CUT WIRES IN ALPHABETICAL ORDER</div>

            <div className="wires-container">
                {wires.map((wire, index) => {
                    const isCut = cutWires.includes(wire);
                    const cutIndex = cutWires.indexOf(wire);
                    const isCorrectlyCut = cutIndex !== -1 && cutWires[cutIndex] === correctSequence[cutIndex];

                    return (
                        <div key={index} className="wire-row">
                            <button
                                className={`wire-button pixel-button ${isCut ? 'wire-cut' : ''}`}
                                onClick={() => handleCutWire(wire)}
                                disabled={isCut || gameOver}
                                style={{
                                    borderColor: isCut
                                        ? (isCorrectlyCut ? 'var(--pixel-medium)' : 'var(--lumon-alert)')
                                        : 'var(--pixel-bright)',
                                    opacity: isCut ? 0.3 : 1
                                }}
                            >
                                <div className="wire-visual">
                                    <div className={`wire-line ${isCut ? 'cut' : ''}`}></div>
                                    <span className="wire-label pixel-text">{wire}</span>
                                </div>
                            </button>
                            {isCut && (
                                <span className="cut-indicator pixel-text" style={{
                                    color: isCorrectlyCut ? 'var(--pixel-medium)' : 'var(--lumon-alert)'
                                }}>
                                    {isCorrectlyCut ? '✓' : '✗'}
                                </span>
                            )}
                        </div>
                    );
                })}
            </div>

            <style>{`
        .wire-cutting-overlay {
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
        
        .wire-cutting-header {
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
          margin-bottom: 25px;
          font-size: 0.9rem;
        }
        
        .wires-container {
          display: flex;
          flex-direction: column;
          gap: 12px;
          width: 80%;
          max-width: 400px;
        }
        
        .wire-row {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        
        .wire-button {
          flex: 1;
          padding: 12px;
          background: var(--pixel-black);
          border: 2px solid var(--pixel-bright);
          cursor: pointer;
          transition: all 0.1s;
        }
        
        .wire-button:hover:not(:disabled) {
          background: var(--pixel-dim);
          transform: translateX(2px);
        }
        
        .wire-button:disabled {
          cursor: not-allowed;
        }
        
        .wire-button.wire-cut {
          background: var(--pixel-dark);
        }
        
        .wire-visual {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        
        .wire-line {
          flex: 1;
          height: 4px;
          background: repeating-linear-gradient(
            90deg,
            var(--pixel-bright) 0px,
            var(--pixel-bright) 8px,
            var(--pixel-medium) 8px,
            var(--pixel-medium) 16px
          );
          position: relative;
        }
        
        .wire-line.cut {
          background: var(--pixel-dark);
          opacity: 0.3;
        }
        
        .wire-line.cut::after {
          content: '✂';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          color: var(--lumon-alert);
          font-size: 1.2rem;
        }
        
        .wire-label {
          font-weight: bold;
          color: var(--pixel-bright);
          min-width: 80px;
          text-align: left;
        }
        
        .cut-indicator {
          font-size: 1.2rem;
          font-weight: bold;
          min-width: 20px;
        }
      `}</style>
        </div>
    );
};

export default WireCuttingMinigame;
