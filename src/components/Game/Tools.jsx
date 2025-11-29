import React from 'react';
import { sounds } from '../../utils/sound';

const Tools = ({ onApprove, onReject, disabled }) => {
  return (
    <div className="tools-container">
      <button
        className="btn-reject"
        onClick={onReject}
        onMouseEnter={() => !disabled && sounds.hover()}
        disabled={disabled}
      >
        REJECT <span className="key-hint">[R]</span>
      </button>
      <button
        className="btn-approve"
        onClick={onApprove}
        onMouseEnter={() => !disabled && sounds.hover()}
        disabled={disabled}
      >
        APPROVE <span className="key-hint">[A]</span>
      </button>

      <style>{`
        .tools-container {
          display: flex;
          gap: 20px;
          justify-content: center;
          margin-top: 20px;
        }
        .key-hint {
          font-size: 0.8rem;
          opacity: 0.7;
          margin-left: 5px;
        }
        .btn-reject {
          border-color: var(--lumon-alert);
          color: var(--lumon-alert);
        }
        .btn-reject:hover {
          background: var(--lumon-alert);
          color: #000;
          box-shadow: 0 0 15px var(--lumon-alert);
        }
        .btn-approve {
          border-color: var(--lumon-text);
          color: var(--lumon-text);
        }
      `}</style>
    </div>
  );
};

export default Tools;
