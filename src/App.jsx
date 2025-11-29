import React, { useState } from 'react';
import CRTWrapper from './components/Terminal/CRTWrapper';
import Desktop from './components/Terminal/Desktop';
import Email from './components/Game/Email';
import ExplorationMode from './components/Exploration/ExplorationMode';
import { sounds } from './utils/sound';
import { EMAILS } from './utils/narrative';
import './index.css';
import './animations.css';
import './pixel-art.css';

function App() {
  const [gameState, setGameState] = useState('START'); // START, PLAYING, LEVEL_COMPLETE, END, VICTORY
  const [day, setDay] = useState(1);
  const [totalScore, setTotalScore] = useState(0);

  const [showEmail, setShowEmail] = useState(false);
  const [currentEmail, setCurrentEmail] = useState(null);

  // Phase 1: Strikes system
  const [strikes, setStrikes] = useState(3);

  // Phase 1: Global Statistics
  const [sessionStats, setSessionStats] = useState({
    processed: 0,
    correct: 0,
    incorrect: 0,
    highestStreak: 0
  });

  // Phase 1: Random Events
  const [glitchIntensity, setGlitchIntensity] = useState(null);

  // Phase 1: Ambient Audio
  const [stopAmbient, setStopAmbient] = useState(null);

  // Exploration mode
  const [discoveredItems, setDiscoveredItems] = useState([]);

  const MAX_DAY = 6;

  const handleLevelComplete = (dayScore) => {
    setTotalScore(s => s + dayScore);
    setGameState('LEVEL_COMPLETE');
    sounds.levelComplete();
  };

  const handleStrikeUsed = () => {
    const newStrikes = strikes - 1;
    setStrikes(newStrikes);

    if (newStrikes <= 0) {
      setTimeout(() => {
        setGameState('END');
        sounds.gameOver();
      }, 1500); // Delay to show the violation before game over
    }
  };

  const handleStatsUpdate = (isCorrect, currentStreak) => {
    setSessionStats(prev => ({
      processed: prev.processed + 1,
      correct: prev.correct + (isCorrect ? 1 : 0),
      incorrect: prev.incorrect + (isCorrect ? 0 : 1),
      highestStreak: Math.max(prev.highestStreak, currentStreak)
    }));
  };

  const triggerGlitch = (intensity, duration) => {
    setGlitchIntensity(intensity);
    setTimeout(() => {
      setGlitchIntensity(null);
    }, duration);
  };

  const startNextDay = () => {
    const nextDay = day + 1;

    // Check if game is completed
    if (nextDay > MAX_DAY) {
      setGameState('VICTORY');
      sounds.victory();
      return;
    }

    // Check if there's an email for the upcoming day
    const email = EMAILS[nextDay];

    if (email) {
      setCurrentEmail(email);
      setShowEmail(true);
    } else {
      proceedToDay(nextDay);
    }
  };

  const proceedToDay = (nextDay) => {
    setDay(nextDay);
    setGameState('PLAYING');
    setShowEmail(false);
    setStrikes(3); // Reset strikes for new day
    sounds.boot();
  };

  return (
    <CRTWrapper glitchIntensity={glitchIntensity}>
      <div className="full-screen flex-center">
        {showEmail && (
          <Email
            email={currentEmail}
            onClose={() => proceedToDay(day + 1)}
          />
        )}

        {gameState === 'START' && (
          <div className="text-center">
            <h1 className="text-glow" style={{ fontSize: '3rem', marginBottom: '2rem' }}>
              LUMON INDUSTRIES
            </h1>
            <h2 style={{ marginBottom: '3rem' }}>DATA COMPLIANCE DIVISION</h2>
            <button onClick={() => {
              // Check for Day 1 email
              const email = EMAILS[1];
              if (email) {
                setCurrentEmail(email);
                setShowEmail(true);
                setGameState('PLAYING'); // Pre-set to playing so it's ready behind email

                // Start ambient
                if (!stopAmbient) {
                  const stopFn = sounds.startAmbientDrone();
                  setStopAmbient(() => stopFn);
                }
              } else {
                setGameState('PLAYING');
                sounds.boot();

                // Start ambient
                if (!stopAmbient) {
                  const stopFn = sounds.startAmbientDrone();
                  setStopAmbient(() => stopFn);
                }
              }
            }}>
              INITIATE WORK SESSION
            </button>
          </div>
        )}

        {gameState === 'PLAYING' && !showEmail && (
          <div className="full-screen">
            <Desktop
              day={day}
              onGameOver={() => {
                setGameState('END');
                sounds.error();
              }}
              onLevelComplete={handleLevelComplete}
              strikes={strikes}
              onStrikeUsed={handleStrikeUsed}
              onUpdateStats={handleStatsUpdate}
              onTriggerGlitch={triggerGlitch}
            />
          </div>
        )}

        {gameState === 'LEVEL_COMPLETE' && (
          <div className="text-center">
            <h2>DAY {day} COMPLETE</h2>
            <p>QUOTA MET. PRAISE KIER.</p>
            <p>TOTAL SCORE: {totalScore}</p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem' }}>
              <button onClick={() => setGameState('EXPLORATION')}>
                TAKE A BREAK
              </button>
              <button onClick={startNextDay}>
                {day < MAX_DAY ? `PROCEED TO DAY ${day + 1}` : 'COMPLETE TRAINING'}
              </button>
            </div>
          </div>
        )}

        {gameState === 'EXPLORATION' && (
          <ExplorationMode
            currentDay={day}
            discoveredItems={discoveredItems}
            onUpdateDiscoveries={setDiscoveredItems}
            onExit={() => setGameState('LEVEL_COMPLETE')}
          />
        )}

        {gameState === 'VICTORY' && (
          <div className="text-center">
            <h1 className="text-glow" style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>
              REFINEMENT COMPLETE
            </h1>
            <p style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>EXEMPLARY PERFORMANCE</p>
            <p>FINAL SCORE: {totalScore}</p>
            <p style={{ marginTop: '2rem', color: 'var(--lumon-highlight)', maxWidth: '500px', margin: '2rem auto' }}>
              You have demonstrated exceptional refinement capabilities.
              <br /><br />
              The work is mysterious. The work is important.
              <br /><br />
              Your outie will never know what you have accomplished here.
            </p>

            <div className="stats-summary" style={{ border: '1px solid var(--lumon-highlight)', padding: '1rem', margin: '2rem auto', maxWidth: '400px' }}>
              <h3>PERFORMANCE METRICS</h3>
              <p>DOCUMENTS PROCESSED: {sessionStats.processed}</p>
              <p>ACCURACY: {sessionStats.processed > 0 ? Math.round((sessionStats.correct / sessionStats.processed) * 100) : 0}%</p>
              <p>HIGHEST STREAK: {sessionStats.highestStreak}</p>
            </div>

            <p style={{ marginTop: '2rem', fontStyle: 'italic' }}>Praise Kier.</p>
            <button onClick={() => window.location.reload()} style={{ marginTop: '3rem' }}>
              RESET TERMINAL
            </button>
          </div>
        )}

        {gameState === 'END' && (
          <div className="text-center">
            <h2 style={{ color: 'var(--lumon-alert)' }}>TERMINATION IMMINENT</h2>
            <p>YOUR PERFORMANCE HAS FAILED TO MEET MINIMUM STANDARDS.</p>

            <div className="stats-summary" style={{ border: '1px solid var(--lumon-alert)', padding: '1rem', margin: '2rem auto', maxWidth: '400px', color: 'var(--lumon-alert)' }}>
              <p>DOCUMENTS PROCESSED: {sessionStats.processed}</p>
              <p>ACCURACY: {sessionStats.processed > 0 ? Math.round((sessionStats.correct / sessionStats.processed) * 100) : 0}%</p>
            </div>

            <p>PLEASE REPORT TO THE BREAK ROOM IMMEDIATELY.</p>
            <button onClick={() => window.location.reload()} style={{ marginTop: '2rem', borderColor: 'var(--lumon-alert)', color: 'var(--lumon-alert)' }}>
              RESET TERMINAL
            </button>
          </div>
        )}
      </div>
    </CRTWrapper>
  );
}

export default App;
