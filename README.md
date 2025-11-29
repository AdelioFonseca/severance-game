# 🎮 Severance: The Refinement Game

A document processing game inspired by "Papers, Please" with the aesthetic and lore of AppleTV+'s "Severance". Work as a refiner at Lumon Industries' Macro Data Refinement (MDR) division and process documents according to mysterious corporate protocols.

## 🎯 About

You are an innie at Lumon Industries. Your outie has no memory of the work you do here. Process data files according to The Board's ever-changing protocols. Meet your quota. Praise Kier.

## 🚀 Quick Start

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```
Then open http://localhost:5173 in your browser.

### Build for Production
```bash
npm run build
```

## 🎮 How to Play

### Objective
Review documents and decide whether to **APPROVE** or **REJECT** them based on the current day's protocol. Meet your quota of 5 correct decisions per day to advance.

### Game Mechanics

#### Document Fields
Each document contains:
- **ID**: Unique identifier (e.g., LUM-1234-A)
- **DEPT**: Originating department
- **CLASS**: Data classification (Alpha, Beta, Gamma, Delta, Epsilon)
- **SEC LVL**: Security clearance level (1-5)
- **EXPIRY**: Expiration date
- **OFFICIAL SEAL**: Department stamp

#### Scoring
- ✅ **Correct decision**: +10 points
- ❌ **Incorrect decision**: -5 points
- 🎯 **Quota**: 5 correct decisions to complete each day

#### Game Over
Fail to meet quota and you'll be sent to the break room...

### Validation Rules

#### Day 1: Orientation
- **Approve**: MDR department only
- **Reject**: Everything else

#### Day 2: O&D Integration  
- **Approve**: MDR and O&D departments
- **Reject**: Expired documents, stamp mismatches, invalid departments

#### Day 3: Security Protocol
- **Approve**: MDR and O&D with Security Level ≠ 1
- **Reject**: Security Level 1, expired, mismatches

#### Day 4: Disposal Expansion
- **Approve**: MDR, O&D, and Disposal with Security ≥ 3
- **Reject**: Management department, security too low

#### Day 5: Classification Directive
- **Approve**: Alpha and Beta class only, no Distribution dept
- **Reject**: Other classes, Distribution, security < 2

#### Day 6: Final Protocol
- **Approve**: MDR only, Security Level 5, perfect validation
- **Reject**: Everything that doesn't meet strict criteria

### Document Flaws to Watch For

🔍 **Common Issues**:
- Expired dates
- Department typos (character swaps)
- Stamp/Department mismatches
- Invalid security levels
- Wrong data classifications
- Unknown departments

## 🎨 Features

### Visual Design
- **CRT Monitor Effect**: Authentic retro terminal aesthetic
- **Scanline Overlay**: Classic green phosphor screen
- **Glow Effects**: Terminal text glow and flicker
- **Animations**: Smooth document transitions and stamp effects

### Audio
- **Synthesized Sound Effects**: Retro bleeps and bloops
- **Decision Feedback**: Unique sounds for approve/reject/error
- **Paper Sounds**: Document slide effects
- **Boot Sequence**: Terminal startup audio

### Narrative
- **Email System**: Receive directives from Lumon management
- **Character Voices**: Cobel, Milchick, Graner, and The Board
- **Story Progression**: Evolving narrative across 6 days
- **Multiple Endings**: Victory or termination

## 🛠️ Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Web Audio API** - Sound synthesis
- **Vanilla CSS** - Styling and animations
- **ESLint** - Code quality

## 📁 Project Structure

```
severance-game/
├── src/
│   ├── components/
│   │   ├── Game/
│   │   │   ├── Document.jsx      # Document display card
│   │   │   ├── Email.jsx         # Email system overlay
│   │   │   └── Tools.jsx         # Approve/Reject buttons
│   │   └── Terminal/
│   │       ├── CRTWrapper.jsx    # CRT visual effects
│   │       └── Desktop.jsx       # Main game interface
│   ├── utils/
│   │   ├── generator.js          # Document generation logic
│   │   ├── narrative.js          # Email content and story
│   │   ├── rules.js              # Validation rules per day
│   │   └── sound.js              # Audio synthesis
│   ├── App.jsx                   # Main app component
│   ├── index.css                 # Global styles and CRT effects
│   └── animations.css            # Keyframe animations
├── public/                       # Static assets
├── index.html                    # Entry point
└── package.json                  # Dependencies and scripts
```

## 🎯 Game Tips

1. **Read the Protocol**: Each day's rules are displayed in the sidebar
2. **Check Everything**: Verify all document fields (dept, date, stamp, security)
3. **Watch for Typos**: Subtle character swaps can invalidate departments
4. **Stamp Matching**: The official seal must match the department
5. **Email Hints**: Management emails contain clues about upcoming rule changes
6. **Take Your Time**: There's no time limit per document

## 🏆 Completion

Successfully process documents across all 6 days to complete your refinement training and see the victory screen. Can you achieve a perfect score?

## 🎨 Severance Aesthetic

This game faithfully recreates the show's visual language:
- **Green Terminal**: Retro computer terminals
- **Corporate Minimalism**: Clean, functional design
- **Lumon Branding**: Institutional language and imagery
- **Dystopian Atmosphere**: Surveillance and compliance themes

## 📝 Game States

- **START**: Initial menu screen
- **PLAYING**: Active document processing
- **LEVEL_COMPLETE**: Day quota met
- **VICTORY**: All 6 days completed
- **END**: Quota failures lead to termination

## 🎵 Sound Effects

All audio is synthesized in real-time using the Web Audio API:
- `click()` - Button press
- `approve()` - Correct decision
- `reject()` - Document rejection  
- `error()` - Incorrect decision
- `paperSlide()` - Document transition
- `boot()` - System startup

## 🐛 Known Issues

- Desktop-only (not optimized for mobile)
- No save/load functionality
- No high score tracking
- Limited to 6 days

## 🚀 Future Enhancements

Potential features for future versions:
- Tutorial mode for new players
- Save/load game progress
- Statistics and achievements
- Multiple difficulty modes
- More days and rule variations
- Background music
- Mobile responsive design
- Leaderboards

## 📜 Lore

*"The work you do here is important. The work you do here is mysterious."*

Lumon Industries has severed your consciousness. Your innie processes mysterious data files. Your outie never knows. Trust the process. Follow the protocol. 

**Praise Kier.**

## 📄 License

This is a fan-made game inspired by AppleTV+'s Severance. Not affiliated with Apple or the show creators.

## 🙏 Credits

- Inspired by **Severance** (AppleTV+)
- Game mechanics inspired by **Papers, Please** by Lucas Pope
- Built with React and Vite
- Sound synthesis using Web Audio API

---

**Remember**: The work is mysterious. The work is important. Your outie thanks your innie.

*Now initiate your work session.*
