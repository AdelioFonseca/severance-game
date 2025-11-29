import React, { useState, useEffect } from 'react';
import { sounds } from '../../utils/sound';
import '../../pixel-art.css';

const CodeBreakingMinigame = ({ onDecrypt, onFailure }) => {
    const [messages] = useState([
        { encrypted: 'WKH ZRUN LV PBVWHULRXV', decrypted: 'THE WORK IS MYSTERIOUS', shift: 3 },
        { encrypted: 'SUDLVH NLHU', decrypted: 'PRAISE KIER', shift: 3 },
        { encrypted: 'FHYHUNAPH LV SHUPDQHQW', decrypted: 'SEVERANCE IS PERMANENT', shift: 3 },
        { encrypted: 'BRX DUH QRW BRXU RXWLH', decrypted: 'YOU ARE NOT YOUR OUTIE', shift: 3 },
        { encrypted: 'WKH ERDUG LV ZDWFKLQJ', decrypted: 'THE BOARD IS WATCHING', shift: 3 },
    ]);

    const [currentMessage, setCurrentMessage] = useState(null);
    const [playerInput, setPlayerInput] = useState('');
    const [shift, setShift] = useState(0);
    const [timeLeft, setTimeLeft] = useState(30);
    const [gameOver, setGameOver] = useState(false);
    const [hintsUsed, setHintsUsed] = useState(0);
    const [signalStrength, setSignalStrength] = useState(100);

    useEffect(() => {
        // Select random message
        const randomMsg = messages[Math.floor(Math.random() * messages.length)];
        setCurrentMessage(randomMsg);
    }, []);

    useEffect(() => {
        if (gameOver || !currentMessage) return;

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
    }, [gameOver, currentMessage]);

    // Signal Drift and Noise Effect
    useEffect(() => {
        if (gameOver || !currentMessage) return;

        const driftInterval = setInterval(() => {
            // Random signal fluctuation
            setSignalStrength(Math.floor(Math.random() * 40) + 60); // 60-100%

            // 40% chance to drift shift
            if (Math.random() > 0.6) {
                setShift(prev => {
                    const drift = Math.random() > 0.5 ? 1 : -1;
                    let newShift = prev + drift;
                    if (newShift < 0) newShift = 25;
                    if (newShift > 25) newShift = 0;
                    return newShift;
                });
            }
        }, 2000);

        return () => clearInterval(driftInterval);
    }, [gameOver, currentMessage]);

    // Auto-decrypt with current shift
    useEffect(() => {
        if (!currentMessage) return;
        const decrypted = caesarDecrypt(currentMessage.encrypted, shift);
        setPlayerInput(decrypted);
    }, [shift, currentMessage]);

    const caesarDecrypt = (text, shift) => {
        return text.split('').map(char => {
            if (char.match(/[A-Z]/)) {
                const code = char.charCodeAt(0);
                return String.fromCharCode(((code - 65 - shift + 26) % 26) + 65);
            }
            return char;
        }).join('');
    };

    const handleFailure = () => {
        setGameOver(true);
        sounds.error();
        if (onFailure) onFailure();

        // Auto-reset after 2 seconds
        setTimeout(() => {
            const randomMsg = messages[Math.floor(Math.random() * messages.length)];
            setCurrentMessage(randomMsg);
            setPlayerInput('');
            setShift(0);
            setTimeLeft(30);
            setGameOver(false);
            setHintsUsed(0);
        }, 2000);
    };

    const handleShiftChange = (direction) => {
        sounds.click();
        setShift(prev => {
            const newShift = prev + direction;
            if (newShift < 0) return 25;
            if (newShift > 25) return 0;
            return newShift;
        });
    };

    const handleSubmit = () => {
        if (!currentMessage || gameOver) return;

        if (playerInput === currentMessage.decrypted) {
            // Correct!
            setGameOver(true);
            sounds.approve();
            setTimeout(onDecrypt, 500);
        } else {
            // Wrong
            sounds.reject();
            setTimeLeft(prev => Math.max(0, prev - 5));
        }
    };

    const handleHint = () => {
        if (hintsUsed >= 2 || !currentMessage) return;

        sounds.warning();
        setHintsUsed(prev => prev + 1);
        setTimeLeft(prev => Math.max(0, prev - 5));

        // Give hint: show first letter's shift
        if (hintsUsed === 0) {
            // Hint 1: It's a Caesar cipher
            return;
        } else if (hintsUsed === 1) {
            // Hint 2: Show the correct shift
            setShift(currentMessage.shift);
        }
    };

    if (!currentMessage) return null;

    return (
        <div className="code-breaking-overlay">
            <div className="code-breaking-header">
                <span className="pixel-text">ENCRYPTED TRANSMISSION DETECTED</span>
                <span
                    className={`timer pixel-text ${timeLeft < 10 ? 'pixel-blink' : ''}`}
                    style={{ color: timeLeft < 10 ? 'var(--lumon-alert)' : 'var(--lumon-text)' }}
                >
                    00:{timeLeft.toString().padStart(2, '0')}
                </span>
            </div>

            <div className="instruction pixel-text">
                SIGNAL UNSTABLE - TUNE FREQUENCY
            </div>

            <div className="encrypted-message pixel-text">
                <div className="message-label">ENCRYPTED STREAM:</div>
                <div className="message-content glitch-text" style={{ opacity: signalStrength / 100 }}>
                    {currentMessage.encrypted}
                </div>
            </div>

            <div className="cipher-wheel">
                <button
                    className="pixel-button shift-btn"
                    onClick={() => handleShiftChange(-1)}
                    disabled={gameOver}
                >
                    ◄
                </button>

                <div className="shift-display pixel-text">
                    <div className="shift-label">SIGNAL</div>
                    <div className="signal-bar">
                        <div 
                            className="signal-fill" 
                            style={{ 
                                width: `${signalStrength}%`,
                                backgroundColor: signalStrength > 80 ? 'var(--pixel-bright)' : 'var(--lumon-alert)'
                            }}
                        />
                    </div>
                </div>

                <button
                    className="pixel-button shift-btn"
                    onClick={() => handleShiftChange(1)}
                    disabled={gameOver}
                >
                    ►
                </button>
            </div>

            <div className="decrypted-message pixel-text">
                <div className="message-label">DECODED OUTPUT:</div>
                <div className="message-content" style={{
                    color: playerInput === currentMessage.decrypted ? 'var(--pixel-bright)' : 'var(--lumon-text)'
                }}>
                    {playerInput || '???'}
                </div>
            </div>

            <div className="controls">
                <button
                    className="pixel-button hint-btn"
                    onClick={handleHint}
                    disabled={gameOver || hintsUsed >= 2}
                >
                    HINT ({2 - hintsUsed} LEFT)
                </button>

                <button
                    className="pixel-button submit-btn"
                    onClick={handleSubmit}
                    disabled={gameOver}
                    style={{ borderColor: 'var(--pixel-bright)', fontWeight: 'bold' }}
                >
                    SUBMIT
                </button>
            </div>

            {hintsUsed > 0 && (
                <div className="hint-text pixel-text">
                    {hintsUsed === 1 && "HINT: The signal drifts. Keep tuning until words appear."}
                    {hintsUsed === 2 && `HINT: Locking frequency to ${currentMessage.shift}.`}
                </div>
            )}

            <style>{`
        .code-breaking-overlay {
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
          gap: 15px;
        }

        .code-breaking-header {
          width: 90%;
          display: flex;
          justify-content: space-between;
          color: var(--lumon-alert);
          font-weight: bold;
          font-size: 1.1rem;
        }

        .instruction {
          color: var(--lumon-text-dim);
          font-size: 0.9rem;
          animation: pulse 2s infinite;
        }

        .encrypted-message,
        .decrypted-message {
          width: 80%;
          max-width: 500px;
          padding: 15px;
          border: 2px solid var(--pixel-bright);
          background: var(--pixel-black);
        }

        .message-label {
          font-size: 0.8rem;
          color: var(--pixel-dim);
          margin-bottom: 5px;
        }

        .message-content {
          font-size: 1.2rem;
          font-weight: bold;
          letter-spacing: 2px;
          min-height: 30px;
          transition: opacity 0.2s;
        }

        .glitch-text {
            text-shadow: 2px 0 var(--lumon-alert), -2px 0 var(--lumon-highlight);
        }

        .cipher-wheel {
          display: flex;
          align-items: center;
          gap: 20px;
          margin: 10px 0;
        }

        .shift-btn {
          width: 50px;
          height: 50px;
          font-size: 1.5rem;
        }

        .shift-display {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 5px;
          min-width: 150px;
        }

        .shift-label {
          font-size: 0.8rem;
          color: var(--pixel-dim);
        }

        .signal-bar {
            width: 100%;
            height: 20px;
            background: #111;
            border: 1px solid var(--pixel-dim);
            padding: 2px;
        }

        .signal-fill {
            height: 100%;
            transition: width 0.2s, background-color 0.2s;
        }

        .controls {
          display: flex;
          gap: 15px;
          margin-top: 10px;
        }

        .hint-btn,
        .submit-btn {
          padding: 10px 20px;
          font-size: 1rem;
        }

        .hint-btn:disabled {
          opacity: 0.3;
        }

        .hint-text {
          max-width: 80%;
          text-align: center;
          color: var(--lumon-highlight);
          font-size: 0.85rem;
          padding: 10px;
          border: 1px solid var(--lumon-highlight);
          background: rgba(0, 255, 65, 0.05);
        }

        @keyframes pulse {
            0% { opacity: 0.7; }
            50% { opacity: 1; }
            100% { opacity: 0.7; }
        }
      `}</style>
        </div>
    );
};

export default CodeBreakingMinigame;
