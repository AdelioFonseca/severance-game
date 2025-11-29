import React, { useState } from 'react';
import '../../pixel-art.css';
import { sounds } from '../../utils/sound';

const Handbook = ({ onClose }) => {
    const [activeSection, setActiveSection] = useState('general');

    const handleSectionChange = (section) => {
        sounds.click();
        setActiveSection(section);
    };

    const handleClose = () => {
        sounds.click();
        onClose();
    };

    return (
        <div className="handbook-overlay" onClick={handleClose}>
            <div className="handbook-container pixel-art" onClick={(e) => e.stopPropagation()}>
                <div className="handbook-header">
                    <h2 className="pixel-text">REFINER'S HANDBOOK</h2>
                    <button className="pixel-button close-btn" onClick={handleClose}>X</button>
                </div>

                <div className="handbook-body">
                    <div className="handbook-sidebar">
                        <button
                            className={`pixel-button nav-btn ${activeSection === 'general' ? 'active' : ''}`}
                            onClick={() => handleSectionChange('general')}
                        >
                            PROTOCOL
                        </button>
                        <button
                            className={`pixel-button nav-btn ${activeSection === 'decryption' ? 'active' : ''}`}
                            onClick={() => handleSectionChange('decryption')}
                        >
                            DECRYPTION
                        </button>
                        <button
                            className={`pixel-button nav-btn ${activeSection === 'wire' ? 'active' : ''}`}
                            onClick={() => handleSectionChange('wire')}
                        >
                            WIRE BYPASS
                        </button>
                        <button
                            className={`pixel-button nav-btn ${activeSection === 'pattern' ? 'active' : ''}`}
                            onClick={() => handleSectionChange('pattern')}
                        >
                            PATTERN VER.
                        </button>
                        <button
                            className={`pixel-button nav-btn ${activeSection === 'cipher' ? 'active' : ''}`}
                            onClick={() => handleSectionChange('cipher')}
                        >
                            CIPHER
                        </button>
                    </div>

                    <div className="handbook-content pixel-text">
                        {activeSection === 'general' && (
                            <div className="section-content">
                                <h3>GENERAL PROTOCOL</h3>
                                <p>As a Macro Data Refiner, your duty is to categorize data according to the daily protocol.</p>
                                <ul>
                                    <li><strong>EXAMINE:</strong> Check Department, Security Level, and Expiry Date.</li>
                                    <li><strong>VERIFY:</strong> Ensure the Official Seal matches the Department.</li>
                                    <li><strong>CONSULT:</strong> Refer to the daily rules in your sidebar.</li>
                                    <li><strong>ACTION:</strong> Stamp APPROVED or REJECTED.</li>
                                </ul>
                                <p className="quote">"The work is mysterious and important."</p>
                            </div>
                        )}

                        {activeSection === 'decryption' && (
                            <div className="section-content">
                                <h3>SIGNAL DECRYPTION</h3>
                                <p><strong>Threat:</strong> Encrypted Data Cluster</p>
                                <p><strong>Protocol:</strong> Sort the data stream in ascending order.</p>
                                <ul>
                                    <li>Identify numbers 1 through 9.</li>
                                    <li>Select them in order: 1, 2, 3... up to 9.</li>
                                    <li><strong>WARNING:</strong> Incorrect selection causes data corruption (Time Penalty).</li>
                                </ul>
                            </div>
                        )}

                        {activeSection === 'wire' && (
                            <div className="section-content">
                                <h3>WIRE BYPASS</h3>
                                <p><strong>Threat:</strong> Hardware Lockout</p>
                                <p><strong>Protocol:</strong> Sever connections in alphabetical sequence.</p>
                                <ul>
                                    <li>Observe wire labels (ALPHA, BETA, GAMMA, etc.).</li>
                                    <li>Cut wires in alphabetical order.</li>
                                    <li><strong>Example:</strong> ALPHA → BETA → GAMMA...</li>
                                </ul>
                            </div>
                        )}

                        {activeSection === 'pattern' && (
                            <div className="section-content">
                                <h3>PATTERN VERIFICATION</h3>
                                <p><strong>Threat:</strong> Visual Anomaly</p>
                                <p><strong>Protocol:</strong> Replicate the reference pattern.</p>
                                <ul>
                                    <li><strong>OBSERVE:</strong> Memorize the highlighted grid cells (3 seconds).</li>
                                    <li><strong>REPLICATE:</strong> Select the same cells on your grid.</li>
                                    <li><strong>WARNING:</strong> Memory errors result in immediate reset.</li>
                                </ul>
                            </div>
                        )}

                        {activeSection === 'cipher' && (
                            <div className="section-content">
                                <h3>CIPHER DECRYPTION</h3>
                                <p><strong>Threat:</strong> Unstable Transmission</p>
                                <p><strong>Protocol:</strong> Tune frequency to stabilize signal.</p>
                                <ul>
                                    <li>Use arrow keys to tune the signal frequency.</li>
                                    <li>Signal is unstable and will drift over time.</li>
                                    <li>Watch for readable words (e.g., "PRAISE", "KIER").</li>
                                    <li><strong>WARNING:</strong> Signal loss causes data corruption. Act quickly.</li>
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <style>{`
        .handbook-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.85);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 50;
          animation: fadeIn 0.2s ease;
        }

        .handbook-container {
          width: 800px;
          height: 600px;
          background: var(--pixel-black);
          border: 4px solid var(--pixel-bright);
          display: flex;
          flex-direction: column;
          box-shadow: 0 0 30px var(--pixel-dim);
        }

        .handbook-header {
          padding: 20px;
          border-bottom: 2px solid var(--pixel-bright);
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: var(--pixel-dark);
        }

        .handbook-header h2 {
          margin: 0;
          color: var(--pixel-bright);
          font-size: 1.5rem;
        }

        .close-btn {
          padding: 5px 15px;
          border-color: var(--lumon-alert);
          color: var(--lumon-alert);
        }

        .close-btn:hover {
          background: var(--lumon-alert);
          color: var(--pixel-black);
        }

        .handbook-body {
          display: flex;
          flex: 1;
          overflow: hidden;
        }

        .handbook-sidebar {
          width: 200px;
          border-right: 2px solid var(--pixel-bright);
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          background: rgba(0, 20, 0, 0.3);
        }

        .nav-btn {
          text-align: left;
          font-size: 0.9rem;
          padding: 12px;
        }

        .nav-btn.active {
          background: var(--pixel-bright);
          color: var(--pixel-black);
        }

        .handbook-content {
          flex: 1;
          padding: 40px;
          overflow-y: auto;
          color: var(--lumon-text);
        }

        .section-content h3 {
          color: var(--pixel-bright);
          border-bottom: 1px solid var(--pixel-dim);
          padding-bottom: 10px;
          margin-top: 0;
        }

        .section-content ul {
          line-height: 1.8;
        }

        .section-content li {
          margin-bottom: 10px;
        }

        .quote {
          font-style: italic;
          color: var(--pixel-dim);
          margin-top: 30px;
          text-align: center;
          border-top: 1px solid var(--pixel-dark);
          padding-top: 20px;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
        </div>
    );
};

export default Handbook;
