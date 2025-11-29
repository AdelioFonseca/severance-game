import React from 'react';

const StreakIndicator = ({ streak = 0, longestStreak = 0 }) => {
    const getStreakLevel = () => {
        if (streak >= 10) return 'legendary';
        if (streak >= 5) return 'exemplary';
        if (streak >= 3) return 'compliant';
        return 'normal';
    };

    const level = getStreakLevel();

    return (
        <div className={`streak-indicator streak-${level}`}>
            <div className="streak-header">STREAK</div>
            <div className="streak-value">{streak}</div>
            {longestStreak > 0 && (
                <div className="streak-best">Best: {longestStreak}</div>
            )}
            {streak >= 3 && (
                <div className="streak-status">
                    {level === 'legendary' && "KIER'S BLESSING"}
                    {level === 'exemplary' && 'EXEMPLARY'}
                    {level === 'compliant' && 'COMPLIANT'}
                </div>
            )}

            <style>{`
        .streak-indicator {
          border: 1px solid var(--lumon-text-dim);
          padding: 10px;
          text-align: center;
          margin-bottom: 15px;
          transition: all 0.3s ease;
        }
        .streak-header {
          font-size: 0.7rem;
          color: var(--lumon-text-dim);
          margin-bottom: 5px;
        }
        .streak-value {
          font-size: 2rem;
          font-weight: bold;
          color: var(--lumon-text);
          line-height: 1;
          margin: 5px 0;
        }
        .streak-best {
          font-size: 0.7rem;
          color: var(--lumon-text-dim);
          margin-top: 5px;
        }
        .streak-status {
          margin-top: 8px;
          font-size: 0.8rem;
          font-weight: bold;
          color: var(--lumon-highlight);
          text-shadow: 0 0 5px var(--lumon-text);
        }
        
        /* Streak levels */
        .streak-compliant {
          border-color: var(--lumon-text);
          box-shadow: 0 0 5px rgba(102, 255, 102, 0.3);
        }
        .streak-exemplary {
          border-color: var(--lumon-highlight);
          box-shadow: 0 0 10px rgba(102, 255, 102, 0.5);
          animation: pulse 1s infinite;
        }
        .streak-legendary {
          border-color: var(--lumon-highlight);
          box-shadow: 0 0 15px rgba(102, 255, 102, 0.8);
          animation: pulse 0.5s infinite;
        }
        
        @keyframes pulse {
          0%, 100% { 
            transform: scale(1);
            box-shadow: 0 0 15px rgba(102, 255, 102, 0.8);
          }
          50% { 
            transform: scale(1.05);
            box-shadow: 0 0 25px rgba(102, 255, 102, 1);
          }
        }
      `}</style>
        </div>
    );
};

export default StreakIndicator;
