import React from 'react';

const Email = ({ email, onClose }) => {
  if (!email) return null;

  return (
    <div className="email-overlay">
      <div className="email-window">
        <div className="email-header">
          <div className="email-row">
            <span className="label">FROM:</span> {email.sender}
          </div>
          <div className="email-row">
            <span className="label">SUBJECT:</span> {email.subject}
          </div>
        </div>
        <div className="email-body">
          {email.body.split('\n').map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>
        <div className="email-footer">
          <button onClick={onClose}>ACKNOWLEDGE & PROCEED</button>
        </div>
      </div>
      <style>{`
        .email-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.85);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 50;
          padding: 20px;
          box-sizing: border-box;
        }
        .email-window {
          width: 100%;
          max-width: 600px;
          max-height: 90vh;
          background: var(--lumon-bg);
          border: 2px solid var(--lumon-text);
          box-shadow: 0 0 20px var(--lumon-text-dim);
          padding: 30px;
          display: flex;
          flex-direction: column;
        }
        .email-header {
          border-bottom: 1px solid var(--lumon-text-dim);
          padding-bottom: 20px;
          margin-bottom: 20px;
          flex-shrink: 0;
        }
        .email-row {
          margin-bottom: 10px;
        }
        .label {
          color: var(--lumon-text-dim);
          font-weight: bold;
          margin-right: 10px;
        }
        .email-body {
          font-family: var(--font-main);
          line-height: 1.6;
          margin-bottom: 30px;
          white-space: pre-wrap;
          overflow-y: auto;
          flex-grow: 1;
          padding-right: 10px; /* Space for scrollbar */
        }
        /* Custom scrollbar for webkit */
        .email-body::-webkit-scrollbar {
          width: 8px;
        }
        .email-body::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.3);
        }
        .email-body::-webkit-scrollbar-thumb {
          background: var(--lumon-text-dim);
        }
        .email-body::-webkit-scrollbar-thumb:hover {
          background: var(--lumon-text);
        }
        .email-footer {
          display: flex;
          justify-content: flex-end;
          flex-shrink: 0;
          padding-top: 20px;
          border-top: 1px solid rgba(51, 136, 51, 0.3);
        }
      `}</style>
    </div >
  );
};

export default Email;
