import React from 'react';
import '../../pixel-art.css';

const DiscoveryModal = ({ discovery, onClose }) => {
    if (!discovery) return null;

    const getTypeIcon = (type) => {
        switch (type) {
            case 'painting': return '🖼️';
            case 'document': return '📄';
            case 'artifact': return '📦';
            case 'object': return '🔍';
            default: return '❓';
        }
    };

    return (
        <div className="discovery-modal-overlay" onClick={onClose}>
            <div className="discovery-modal pixel-art" onClick={(e) => e.stopPropagation()}>
                <div className="discovery-header pixel-text">
                    <span className="discovery-icon">{getTypeIcon(discovery.type)}</span>
                    <span className="discovery-title">{discovery.name}</span>
                </div>

                <div className="discovery-content pixel-text">
                    <p>{discovery.description}</p>
                </div>

                <div className="discovery-footer">
                    <button className="pixel-button" onClick={onClose}>
                        CLOSE
                    </button>
                </div>
            </div>

            <style>{`
        .discovery-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.9);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 100;
          animation: fadeIn 0.3s ease;
        }

        .discovery-modal {
          background: var(--pixel-black);
          border: 3px solid var(--pixel-bright);
          padding: 30px;
          max-width: 500px;
          width: 90%;
          box-shadow: 0 0 20px var(--pixel-bright);
          animation: slideIn 0.3s ease;
        }

        .discovery-header {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 20px;
          padding-bottom: 15px;
          border-bottom: 2px solid var(--pixel-dim);
        }

        .discovery-icon {
          font-size: 2rem;
        }

        .discovery-title {
          font-size: 1.3rem;
          font-weight: bold;
          color: var(--pixel-bright);
        }

        .discovery-content {
          margin-bottom: 25px;
          line-height: 1.6;
          color: var(--lumon-text);
          font-size: 1rem;
        }

        .discovery-footer {
          display: flex;
          justify-content: center;
        }

        .discovery-footer .pixel-button {
          padding: 10px 30px;
          font-size: 1rem;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideIn {
          from {
            transform: translateY(-50px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
      `}</style>
        </div>
    );
};

export default DiscoveryModal;
