import React, { useState, useEffect } from 'react';
import Document from '../Game/Document';
import Tools from '../Game/Tools';
import ProgressBar from '../UI/ProgressBar';
import StreakIndicator from '../UI/StreakIndicator';
import StrikesDisplay from '../UI/StrikesDisplay';
import PixelStamp from '../UI/PixelStamp';
import { generateDocument, generateDate } from '../../utils/generator';
import { RULES } from '../../utils/rules';
import { sounds } from '../../utils/sound';
import { checkForEvent, EVENT_TYPES } from '../../utils/events';
import DecryptionMinigame from '../Game/DecryptionMinigame';
import WireCuttingMinigame from '../Game/WireCuttingMinigame';
import PatternMatchingMinigame from '../Game/PatternMatchingMinigame';
import CodeBreakingMinigame from '../Game/CodeBreakingMinigame';
import Handbook from '../UI/Handbook';

const Desktop = ({ day = 1, onGameOver, onLevelComplete, strikes = 3, onStrikeUsed, onUpdateStats, onTriggerGlitch }) => {
  const [currentDoc, setCurrentDoc] = useState(null);
  const [score, setScore] = useState(0);
  const [quota, setQuota] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [gameDate] = useState(generateDate());

  const [animClass, setAnimClass] = useState('doc-enter');
  const [decisionStamp, setDecisionStamp] = useState(null);

  // Phase 1: Streak system
  const [currentStreak, setCurrentStreak] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);
  const [streakBonus, setStreakBonus] = useState(null);

  // Phase 1: Statistics
  const [stats, setStats] = useState({
    documentsProcessed: 0,
    correctDecisions: 0,
    incorrectDecisions: 0,
  });

  // Encrypted Documents
  const [isDocLocked, setIsDocLocked] = useState(false);
  const [minigameType, setMinigameType] = useState('decryption'); // 'decryption', 'wireCutting', 'patternMatching'
  const [showHandbook, setShowHandbook] = useState(false);

  const QUOTA_TARGET = 5;
  const currentRule = RULES.find(r => r.day === day) || RULES[0];

  useEffect(() => {
    loadNextDocument();
  }, []);

  // Phase 1: Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      // Don't trigger if user is in an input field or email is showing
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (decisionStamp) return; // Don't allow if already decided
      if (isDocLocked) return; // Don't allow if locked

      const key = e.key.toLowerCase();
      if (key === 'a') handleDecision(true);
      if (key === 'r') handleDecision(false);
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentDoc, decisionStamp, isDocLocked]);

  // Phase 1: Random Events
  useEffect(() => {
    if (day === 1) return; // No events on day 1 (tutorial)

    const eventInterval = setInterval(() => {
      const event = checkForEvent();
      if (event) {
        handleEvent(event);
      }
    }, 5000); // Check every 5 seconds

    return () => clearInterval(eventInterval);
  }, [day]);

  const handleEvent = (event) => {
    if (event.type === EVENT_TYPES.GLITCH) {
      if (onTriggerGlitch) {
        onTriggerGlitch(event.intensity, event.duration);
        sounds.error(); // Glitch sound
      }
    } else if (event.type === EVENT_TYPES.MESSAGE) {
      setFeedback({ type: 'error', msg: event.text });
      sounds.warning();
      setTimeout(() => setFeedback(null), event.duration);
    }
  };

  const loadNextDocument = () => {
    setFeedback(null);
    setDecisionStamp(null);
    setStreakBonus(null);
    setAnimClass('doc-enter');
    sounds.paperSlide();

    const newDoc = generateDocument(gameDate, day);
    setCurrentDoc(newDoc);
    setIsDocLocked(!!newDoc.isEncrypted);

    // Randomly select mini-game type for encrypted documents
    if (newDoc.isEncrypted) {
      const minigames = ['decryption', 'wireCutting', 'patternMatching', 'codeBreaking'];
      const randomType = minigames[Math.floor(Math.random() * minigames.length)];
      setMinigameType(randomType);
    }
  };

  const calculateStreakBonus = (streak) => {
    if (streak >= 10) return { amount: 25, message: "KIER'S BLESSING" };
    if (streak >= 5) return { amount: 10, message: 'EXEMPLARY' };
    if (streak >= 3) return { amount: 5, message: 'COMPLIANT' };
    return null;
  };

  const handleDecision = (approved) => {
    if (!currentDoc || decisionStamp || isDocLocked) return;

    sounds.keyPress();
    setDecisionStamp(approved ? 'APPROVED' : 'REJECTED');

    // Stamp sound effect
    setTimeout(() => sounds.stampSound(), 200);

    const shouldApprove = currentRule.validate(currentDoc, gameDate);
    const isCorrect = approved === shouldApprove;

    // Update statistics
    setStats(prev => ({
      documentsProcessed: prev.documentsProcessed + 1,
      correctDecisions: prev.correctDecisions + (isCorrect ? 1 : 0),
      incorrectDecisions: prev.incorrectDecisions + (isCorrect ? 0 : 1),
    }));

    // Update global stats
    if (onUpdateStats) {
      // We calculate the new streak here to pass it up, 
      // but we also rely on the state update for the next render.
      // Since state updates are batched/async, we calculate it manually for the prop call.
      const currentStreakVal = isCorrect ? currentStreak + 1 : 0;
      onUpdateStats(isCorrect, currentStreakVal);
    }

    let totalPoints = 0;

    if (isCorrect) {
      // Base points
      totalPoints += 10;

      // Update streak
      const newStreak = currentStreak + 1;
      setCurrentStreak(newStreak);

      if (newStreak > longestStreak) {
        setLongestStreak(newStreak);
      }

      // Check for streak bonus
      const bonus = calculateStreakBonus(newStreak);
      if (bonus && newStreak % 3 === 0) { // Only show bonus at milestones
        setStreakBonus(bonus);
        totalPoints += bonus.amount;

        // Different sounds for different streak levels
        if (newStreak >= 10) {
          sounds.streakLegendary();
        } else if (newStreak >= 5) {
          sounds.streakExemplary();
        } else if (newStreak >= 3) {
          sounds.streakMilestone();
        }
      }

      setScore(s => s + totalPoints);
      setQuota(q => q + 1);
      sounds.quotaIncrement(); // Quota progress sound
      setFeedback({ type: 'success', msg: 'COMPLIANT' });
      sounds.approve();
    } else {
      // Reset streak on error
      const hadStreak = currentStreak > 0;
      setCurrentStreak(0);

      if (hadStreak && currentStreak >= 3) {
        sounds.streakBroken(); // Streak broken sound
      }

      setScore(s => s - 5);
      setFeedback({ type: 'error', msg: 'VIOLATION' });
      sounds.error();

      // Strike warning sounds based on remaining strikes
      if (strikes === 2) {
        setTimeout(() => sounds.warning(), 500);
      } else if (strikes === 1) {
        setTimeout(() => sounds.criticalWarning(), 500);
      }

      // Use a strike
      if (onStrikeUsed) {
        onStrikeUsed();
      }
    }

    // Delay for animation
    setTimeout(() => {
      if (quota + (isCorrect ? 1 : 0) >= QUOTA_TARGET && isCorrect) {
        onLevelComplete(score + totalPoints);
      } else {
        loadNextDocument();
      }
    }, 1000);
  };

  const accuracy = stats.documentsProcessed > 0
    ? Math.round((stats.correctDecisions / stats.documentsProcessed) * 100)
    : 0;

  return (
    <div className="desktop-layout">
      <div className="sidebar">
        <div className="panel">
          <h3>DAY {day}</h3>
          <div className="date-display">{gameDate}</div>
        </div>

        <StrikesDisplay strikes={strikes} maxStrikes={3} />

        <StreakIndicator streak={currentStreak} longestStreak={longestStreak} />

        <div className="panel rule-book">
          <h4>PROTOCOL</h4>
          <p>{currentRule.description}</p>
        </div>

        <div className="panel stats">
          <ProgressBar
            current={quota}
            max={QUOTA_TARGET}
            label="QUOTA"
            color="var(--lumon-text)"
          />
          <ProgressBar
            current={score}
            max={500}
            label="SCORE"
            color="var(--lumon-highlight)"
          />
          {stats.documentsProcessed > 0 && (
            <ProgressBar
              current={accuracy}
              max={100}
              label="ACCURACY"
              color={accuracy >= 80 ? 'var(--lumon-text)' : 'var(--lumon-alert)'}
              showPercentage={true}
            />
          )}
        </div>

        <div className="panel">
          <button
            className="pixel-button"
            style={{ width: '100%', marginBottom: '10px' }}
            onClick={() => setShowHandbook(true)}
          >
            HANDBOOK
          </button>
        </div>
      </div>

      <div className="workspace">
        <div className="feedback-area">
          {feedback && (
            <span className={feedback.type === 'error' ? 'blink-red' : 'blink-green'}>
              {feedback.msg}
            </span>
          )}
          {streakBonus && (
            <div className="streak-bonus">
              +{streakBonus.amount} {streakBonus.message}!
            </div>
          )}
        </div>

        <div className={`doc-container ${animClass}`} style={{ position: 'relative' }}>
          <Document data={currentDoc} />
          {isDocLocked && (
            <>
              {minigameType === 'decryption' && (
                <DecryptionMinigame
                  onDecrypt={() => setIsDocLocked(false)}
                  onFailure={() => {
                    setScore(s => Math.max(0, s - 10));
                    setFeedback({ type: 'error', msg: 'DECRYPTION FAILED' });
                  }}
                />
              )}
              {minigameType === 'wireCutting' && (
                <WireCuttingMinigame
                  onDecrypt={() => setIsDocLocked(false)}
                  onFailure={() => {
                    setScore(s => Math.max(0, s - 10));
                    setFeedback({ type: 'error', msg: 'BYPASS FAILED' });
                  }}
                />
              )}
              {minigameType === 'patternMatching' && (
                <PatternMatchingMinigame
                  onDecrypt={() => setIsDocLocked(false)}
                  onFailure={() => {
                    setScore(s => Math.max(0, s - 10));
                    setFeedback({ type: 'error', msg: 'VERIFICATION FAILED' });
                  }}
                />
              )}
              {minigameType === 'codeBreaking' && (
                <CodeBreakingMinigame
                  onDecrypt={() => setIsDocLocked(false)}
                  onFailure={() => {
                    setScore(s => Math.max(0, s - 10));
                    setFeedback({ type: 'error', msg: 'DECRYPTION FAILED' });
                  }}
                />
              )}
            </>
          )}
          {decisionStamp && (
            <PixelStamp type={decisionStamp} />
          )}
        </div>

        <Tools
          onApprove={() => handleDecision(true)}
          onReject={() => handleDecision(false)}
          disabled={!!decisionStamp || isDocLocked}
        />
      </div>

      {showHandbook && (
        <Handbook onClose={() => setShowHandbook(false)} />
      )}

      <style>{`
        .desktop-layout {
          display: flex;
          height: 100%;
          padding: 20px;
          gap: 40px;
        }
        .sidebar {
          width: 250px;
          border-right: 1px solid var(--lumon-text-dim);
          padding-right: 20px;
        }
        .workspace {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }
        .panel {
          margin-bottom: 30px;
        }
        .rule-book {
          font-size: 0.9rem;
          line-height: 1.4;
          color: var(--lumon-highlight);
        }
        .feedback-area {
          height: 50px;
          margin-bottom: 20px;
          font-weight: bold;
          font-size: 1.2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 5px;
        }
        .blink-red {
          color: var(--lumon-alert);
          animation: blink 0.2s 3;
        }
        .blink-green {
          color: var(--lumon-text);
        }
        .streak-bonus {
          color: var(--lumon-highlight);
          font-size: 1rem;
          animation: slideDown 0.5s ease;
          text-shadow: 0 0 10px var(--lumon-text);
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes slideDown {
          from {
            transform: translateY(-20px);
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

export default Desktop;
