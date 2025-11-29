import React from 'react';

const StrikesDisplay = ({ strikes = 3, maxStrikes = 3 }) => {
    const getWarningLevel = () => {
        if (strikes === 0) return 'critical';
        if (strikes === 1) return 'danger';
        if (strikes === 2) return 'warning';
        return 'safe';
    };

    const getWarningMessage = () => {
        if (strikes === 2) return 'WARNING: Performance substandard';
        if (strikes === 1) return 'FINAL WARNING: Compliance required';
        return '';
    };

    const level = getWarningLevel();
    const message = getWarningMessage();

    return (
        <div className={`strikes-display strikes-${level}`}>
            <div className="strikes-header">WARNINGS REMAINING</div>
            <div className="strikes-icons">
                {[...Array(maxStrikes)].map((_, i) => (
                    <span
                        key={i}
                        className={`strike-icon ${i < strikes ? 'active' : 'lost'}`}
                    >
                        {i < strikes ? '█' : '░'}
                    </span>
                ))}
            </div>
            {message && <div className="warning-message">{message}</div>}

            <style>{`
        .strikes-display {
          border: 1px solid var(--lumon-text-dim);
          padding: 10px;
          text-align: center;
          margin-bottom: 15px;
          transition: all 0.3s ease;
        }
        .strikes-header {
          font-size: 0.7rem;
          color: var(--lumon-text-dim);
          margin-bottom: 8px;
        }
        .strikes-icons {
          display: flex;
          justify-content: center;
          gap: 8px;
          margin: 5px 0;
        }
        .strike-icon {
          font-size: 1.5rem;
          transition: all 0.3s ease;
        }
        .strike-icon.active {
          color: var(--lumon-text);
          text-shadow: 0 0 5px var(--lumon-text);
        }
        .strike-icon.lost {
          color: var(--lumon-text-dim);
          opacity: 0.3;
        }
        .warning-message {
          margin-top: 8px;
          font-size: 0.7rem;
          font-weight: bold;
          text-transform: uppercase;
          line-height: 1.2;
        }
        
        /* Warning levels */
        .strikes-safe {
          border-color: var(--lumon-text-dim);
        }
        .strikes-warning {
          border-color: var(--lumon-alert);
          box-shadow: 0 0 5px rgba(255, 51, 51, 0.3);
        }
        .strikes-warning .warning-message {
          color: var(--lumon-alert);
        }
        .strikes-danger {
          border-color: var(--lumon-alert);
          box-shadow: 0 0 10px rgba(255, 51, 51, 0.6);
          animation: shake 0.5s infinite;
        }
        .strikes-danger .warning-message {
          color: var(--lumon-alert);
          animation: blink 0.5s infinite;
        }
        .strikes-critical {
          border-color: var(--lumon-alert);
          background: rgba(255, 51, 51, 0.1);
        }
        
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-2px); }
          75% { transform: translateX(2px); }
        }
      `}</style>
        </div>
    );
};

export default StrikesDisplay;
