import React from 'react';
import { getRoomDiscoveries } from '../../utils/discoveries';
import '../../pixel-art.css';

const Room = ({ room, onNavigate, onInteract, discoveredItems, currentDay }) => {
    const discoveries = getRoomDiscoveries(room.objects);

    const handleObjectClick = (discovery) => {
        if (onInteract) {
            onInteract(discovery);
        }
    };

    const isDiscovered = (discoveryId) => {
        return discoveredItems.includes(discoveryId);
    };

    return (
        <div className="room-container">
            <div className="room-header pixel-text">
                <h2>{room.name}</h2>
            </div>

            <div className="room-description pixel-text">
                <p>{room.description}</p>
            </div>

            <div className="room-objects">
                <h3 className="pixel-text">Examine:</h3>
                <div className="objects-grid">
                    {discoveries.map((discovery) => (
                        <button
                            key={discovery.id}
                            className={`object-button pixel-button ${isDiscovered(discovery.id) ? 'discovered' : 'undiscovered'}`}
                            onClick={() => handleObjectClick(discovery)}
                        >
                            {isDiscovered(discovery.id) ? '✓ ' : ''}
                            {discovery.name}
                        </button>
                    ))}
                </div>
            </div>

            <div className="room-exits">
                <h3 className="pixel-text">Exits:</h3>
                <div className="exits-grid">
                    {Object.entries(room.exits).map(([direction, targetRoomId]) => (
                        <button
                            key={direction}
                            className="exit-button pixel-button"
                            onClick={() => onNavigate(targetRoomId, direction)}
                        >
                            {direction.toUpperCase()}
                        </button>
                    ))}
                </div>
            </div>

            <style>{`
        .room-container {
          width: 100%;
          max-width: 800px;
          margin: 0 auto;
          padding: 20px;
        }

        .room-header {
          text-align: center;
          margin-bottom: 20px;
          padding-bottom: 15px;
          border-bottom: 2px solid var(--pixel-bright);
        }

        .room-header h2 {
          font-size: 2rem;
          color: var(--pixel-bright);
          margin: 0;
          text-shadow: 0 0 10px var(--pixel-bright);
        }

        .room-description {
          background: var(--pixel-black);
          border: 2px solid var(--pixel-dim);
          padding: 20px;
          margin-bottom: 30px;
          line-height: 1.6;
        }

        .room-description p {
          margin: 0;
          color: var(--lumon-text);
        }

        .room-objects,
        .room-exits {
          margin-bottom: 30px;
        }

        .room-objects h3,
        .room-exits h3 {
          color: var(--pixel-medium);
          margin-bottom: 15px;
          font-size: 1.2rem;
        }

        .objects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 10px;
        }

        .object-button {
          padding: 12px;
          text-align: left;
          font-size: 0.9rem;
        }

        .object-button.discovered {
          border-color: var(--pixel-medium);
          color: var(--pixel-medium);
        }

        .object-button.undiscovered {
          border-color: var(--pixel-bright);
          color: var(--pixel-bright);
          animation: pulse 2s infinite;
        }

        .exits-grid {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .exit-button {
          padding: 12px 24px;
          font-size: 1rem;
          min-width: 100px;
        }

        @keyframes pulse {
          0%, 100% {
            box-shadow: 0 0 5px var(--pixel-bright);
          }
          50% {
            box-shadow: 0 0 15px var(--pixel-bright);
          }
        }
      `}</style>
        </div>
    );
};

export default Room;
