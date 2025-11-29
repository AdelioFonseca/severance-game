import React from 'react';

const Document = ({ data }) => {
  if (!data) return <div className="document-placeholder">NO DATA LOADED</div>;

  return (
    <div className="document-card">
      <div className="doc-header">
        <span>LUMON DATA FILE</span>
        <span>{data.id}</span>
      </div>
      <div className="doc-body">
        <div className="doc-row">
          <span className="label">DEPT:</span>
          <span className="value">{data.department}</span>
        </div>
        <div className="doc-row">
          <span className="label">CLASS:</span>
          <span className="value">{data.dataClass}</span>
        </div>
        <div className="doc-row">
          <span className="label">SEC LVL:</span>
          <span className="value">{data.securityLevel}</span>
        </div>
        <div className="doc-row">
          <span className="label">EXPIRY:</span>
          <span className="value">{data.expiryDate}</span>
        </div>
        <div className="doc-content">
          <div className="content-label">DATA STREAM:</div>
          <div className="content-grid">
            {data.content}
          </div>
        </div>

        <div className="doc-stamp" style={{ borderColor: data.department === data.stamp ? 'var(--lumon-text)' : 'var(--lumon-alert)' }}>
          <div className="stamp-label">OFFICIAL SEAL</div>
          <div className="stamp-value">{data.stamp}</div>
        </div>
      </div>
      <style>{`
        .document-card {
          border: 2px solid var(--lumon-text);
          padding: 20px;
          width: 300px;
          background: rgba(0, 20, 0, 0.8);
          box-shadow: 0 0 10px rgba(100, 255, 100, 0.2);
          margin: 0 auto;
          position: relative;
        }
        .doc-header {
          border-bottom: 1px solid var(--lumon-text);
          padding-bottom: 10px;
          margin-bottom: 15px;
          display: flex;
          justify-content: space-between;
          font-weight: bold;
        }
        .doc-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 8px;
        }
        .label {
          color: var(--lumon-text-dim);
        }
        .doc-content {
          margin-top: 20px;
          border-top: 1px dashed var(--lumon-text-dim);
          padding-top: 10px;
        }
        .content-grid {
          font-family: monospace;
          letter-spacing: 2px;
          margin-top: 5px;
          word-break: break-all;
        }
        .doc-stamp {
            margin-top: 20px;
            border: 3px double;
            padding: 5px;
            text-align: center;
            transform: rotate(-5deg);
            opacity: 0.8;
            width: 100px;
            margin-left: auto;
        }
        .stamp-label {
            font-size: 0.6rem;
            text-transform: uppercase;
        }
        .stamp-value {
            font-weight: bold;
            font-size: 1.2rem;
        }
      `}</style>
    </div>
  );
};

export default Document;
