import React from 'react';
import '../../pixel-art.css';

const PixelStamp = ({ type = 'APPROVED', className = '' }) => {
  const isApproved = type === 'APPROVED';
  
  return (
    <div className={`pixel-stamp-container ${className}`}>
      <svg 
        width="200" 
        height="80" 
        viewBox="0 0 200 80" 
        className="pixel-art pixel-glow"
        style={{ 
          filter: `drop-shadow(0 0 8px ${isApproved ? 'var(--lumon-text)' : 'var(--lumon-alert)'})`
        }}
      >
        {/* Border rectangle */}
        <rect 
          x="10" 
          y="10" 
          width="180" 
          height="60" 
          fill="none" 
          stroke={isApproved ? 'var(--lumon-text)' : 'var(--lumon-alert)'} 
          strokeWidth="4"
        />
        
        {/* Inner rectangle */}
        <rect 
          x="18" 
          y="18" 
          width="164" 
          height="44" 
          fill="none" 
          stroke={isApproved ? 'var(--lumon-text)' : 'var(--lumon-alert)'} 
          strokeWidth="2"
        />
        
        {/* Text */}
        <text 
          x="100" 
          y="48" 
          textAnchor="middle" 
          fill={isApproved ? 'var(--lumon-text)' : 'var(--lumon-alert)'}
          fontSize="24"
          fontFamily="monospace"
          fontWeight="bold"
          letterSpacing="2"
        >
          {type}
        </text>
        
        {/* Pixel decoration corners */}
        <rect x="14" y="14" width="8" height="8" fill={isApproved ? 'var(--lumon-text)' : 'var(--lumon-alert)'} />
        <rect x="178" y="14" width="8" height="8" fill={isApproved ? 'var(--lumon-text)' : 'var(--lumon-alert)'} />
        <rect x="14" y="58" width="8" height="8" fill={isApproved ? 'var(--lumon-text)' : 'var(--lumon-alert)'} />
        <rect x="178" y="58" width="8" height="8" fill={isApproved ? 'var(--lumon-text)' : 'var(--lumon-alert)'} />
      </svg>
      
      <style>{`
        .pixel-stamp-container {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%) rotate(-15deg);
          z-index: 10;
          animation: stampAppear 0.3s ease-out;
        }
        
        @keyframes stampAppear {
          0% {
            transform: translate(-50%, -50%) rotate(-15deg) scale(0);
            opacity: 0;
          }
          50% {
            transform: translate(-50%, -50%) rotate(-15deg) scale(1.2);
          }
          100% {
            transform: translate(-50%, -50%) rotate(-15deg) scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default PixelStamp;
