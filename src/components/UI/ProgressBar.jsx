import React from 'react';

const ProgressBar = ({ current = 0, max = 100, label = '', color = 'var(--lumon-text)', showPercentage = false }) => {
    const percentage = max > 0 ? (current / max) * 100 : 0;
    const displayPercentage = Math.min(100, Math.max(0, percentage));

    return (
        <div className="progress-bar-container">
            <div className="progress-bar-label">
                {label && <span>{label}:</span>}
                <span className="progress-bar-values">
                    {current} / {max}
                    {showPercentage && ` (${Math.round(displayPercentage)}%)`}
                </span>
            </div>
            <div className="progress-bar-track">
                <div
                    className="progress-bar-fill"
                    style={{
                        width: `${displayPercentage}%`,
                        backgroundColor: color
                    }}
                />
            </div>

            <style>{`
        .progress-bar-container {
          margin-bottom: 15px;
        }
        .progress-bar-label {
          display: flex;
          justify-content: space-between;
          margin-bottom: 5px;
          font-size: 0.9rem;
          color: var(--lumon-text-dim);
        }
        .progress-bar-values {
          color: var(--lumon-text);
          font-weight: bold;
        }
        .progress-bar-track {
          height: 12px;
          background: rgba(51, 136, 51, 0.3);
          border: 1px solid var(--lumon-text-dim);
          position: relative;
          overflow: hidden;
        }
        .progress-bar-fill {
          height: 100%;
          background: var(--lumon-text);
          transition: width 0.3s ease;
          box-shadow: 0 0 10px currentColor;
        }
      `}</style>
        </div>
    );
};

export default ProgressBar;
