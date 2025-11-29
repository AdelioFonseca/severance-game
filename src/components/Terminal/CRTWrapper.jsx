import React from 'react';

const CRTWrapper = ({ children, glitchIntensity = null }) => {
  const glitchClass = glitchIntensity === 'high' ? 'glitch-high' : (glitchIntensity === 'low' ? 'glitch-low' : '');

  return (
    <div className={`crt-container ${glitchClass}`}>
      <div className="scanlines"></div>
      <div className="glow-overlay"></div>
      <div className="content-layer" style={{ position: 'relative', zIndex: 10, height: '100%' }}>
        {children}
      </div>
    </div>
  );
};

export default CRTWrapper;
