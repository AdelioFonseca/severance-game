import React, { useState } from 'react';
import Room from './Room';
import DiscoveryModal from './DiscoveryModal';
import MazeMinigame from '../Game/MazeMinigame';
import { getRoom, isRoomUnlocked } from '../../utils/rooms';
import { sounds } from '../../utils/sound';
import '../../pixel-art.css';

const ExplorationMode = ({ currentDay, discoveredItems = [], onUpdateDiscoveries, onExit }) => {
    const [currentRoomId, setCurrentRoomId] = useState('mdr_office');
    const [selectedDiscovery, setSelectedDiscovery] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [showMaze, setShowMaze] = useState(false);

    const currentRoom = getRoom(currentRoomId);

    const handleNavigate = (targetRoomId, direction) => {
        // Check if room is unlocked
        if (!isRoomUnlocked(targetRoomId, currentDay)) {
            sounds.error();
            return;
        }

        sounds.click();
        setCurrentRoomId(targetRoomId);
    };

    const handleInteract = (discovery) => {
        sounds.click();

        // Mark as discovered if not already
        if (!discoveredItems.includes(discovery.id)) {
            const newDiscoveries = [...discoveredItems, discovery.id];
            if (onUpdateDiscoveries) {
                onUpdateDiscoveries(newDiscoveries);
            }
            sounds.approve(); // Special sound for new discovery
        }

        if (discovery.id === 'arcade_machine') {
            setShowMaze(true);
        } else {
            setSelectedDiscovery(discovery);
            setShowModal(true);
        }
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setSelectedDiscovery(null);
    };

    const handleExit = () => {
        sounds.click();
        if (onExit) {
            onExit();
        }
    };

    return (
        <div className="exploration-mode">
            <div className="exploration-header pixel-text">
                <h1>BREAK TIME - EXPLORE LUMON INDUSTRIES</h1>
                <div className="exploration-stats">
                    <span>Day {currentDay}</span>
                    <span>|</span>
                    <span>Discoveries: {discoveredItems.length}</span>
                </div>
            </div>

            <Room
                room={currentRoom}
                onNavigate={handleNavigate}
                onInteract={handleInteract}
                discoveredItems={discoveredItems}
                currentDay={currentDay}
            />

            <div className="exploration-footer">
                <button className="pixel-button exit-btn" onClick={handleExit}>
                    RETURN TO WORK
                </button>
            </div>

            {showModal && (
                <DiscoveryModal
                    discovery={selectedDiscovery}
                    onClose={handleCloseModal}
                />
            )}

            {showMaze && (
                <MazeMinigame
                    onClose={() => setShowMaze(false)}
                    onWin={() => {
                        // Optional: Add reward or stat tracking here
                        setShowMaze(false);
                    }}
                />
            )}

            <style>{`
        .exploration-mode {
          width: 100%;
          min-height: 100vh;
          background: var(--lumon-bg);
          padding: 20px;
          display: flex;
          flex-direction: column;
        }

        .exploration-header {
          text-align: center;
          margin-bottom: 30px;
          padding-bottom: 20px;
          border-bottom: 3px solid var(--pixel-bright);
        }

        .exploration-header h1 {
          font-size: 1.8rem;
          color: var(--pixel-bright);
          margin: 0 0 15px 0;
          text-shadow: 0 0 10px var(--pixel-bright);
        }

        .exploration-stats {
          color: var(--lumon-text-dim);
          font-size: 1rem;
          display: flex;
          gap: 10px;
          justify-content: center;
        }

        .exploration-footer {
          margin-top: 40px;
          padding-top: 20px;
          border-top: 2px solid var(--pixel-dim);
          display: flex;
          justify-content: center;
        }

        .exit-btn {
          padding: 15px 40px;
          font-size: 1.1rem;
          border-color: var(--lumon-alert);
          color: var(--lumon-alert);
        }

        .exit-btn:hover {
          background: var(--lumon-alert);
          color: var(--lumon-bg);
        }
      `}</style>
        </div>
    );
};

export default ExplorationMode;
