// Enhanced synth for retro UI sounds
const AudioContext = window.AudioContext || window.webkitAudioContext;
const ctx = new AudioContext();

const playTone = (freq, type, duration, vol = 0.1) => {
    if (ctx.state === 'suspended') ctx.resume();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    gain.gain.setValueAtTime(vol, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration);
};

const playChord = (frequencies, type, duration, vol = 0.1) => {
    if (ctx.state === 'suspended') ctx.resume();

    frequencies.forEach(freq => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        gain.gain.setValueAtTime(vol / frequencies.length, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + duration);
    });
};

const playNoise = (duration, vol = 0.1) => {
    if (ctx.state === 'suspended') ctx.resume();

    const bufferSize = ctx.sampleRate * duration;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(vol, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

    noise.connect(gain);
    gain.connect(ctx.destination);
    noise.start();
};

const playSweep = (startFreq, endFreq, duration, vol = 0.1) => {
    if (ctx.state === 'suspended') ctx.resume();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(startFreq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(endFreq, ctx.currentTime + duration);

    gain.gain.setValueAtTime(vol, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration);
};

export const sounds = {
    // Basic UI sounds
    click: () => playTone(800, 'square', 0.05, 0.05),

    hover: () => playTone(600, 'sine', 0.03, 0.03),

    // Decision sounds
    approve: () => {
        playTone(1200, 'sine', 0.1, 0.1);
        setTimeout(() => playTone(1800, 'sine', 0.2, 0.1), 100);
    },

    reject: () => {
        playTone(150, 'sawtooth', 0.3, 0.15);
    },

    // Error and warning sounds
    error: () => {
        playTone(100, 'sawtooth', 0.1, 0.2);
        setTimeout(() => playTone(100, 'sawtooth', 0.1, 0.2), 150);
    },

    warning: () => {
        playTone(200, 'square', 0.15, 0.15);
        setTimeout(() => playTone(250, 'square', 0.15, 0.15), 200);
    },

    criticalWarning: () => {
        // Urgent alarm sound
        playTone(300, 'sawtooth', 0.1, 0.2);
        setTimeout(() => playTone(250, 'sawtooth', 0.1, 0.2), 120);
        setTimeout(() => playTone(300, 'sawtooth', 0.1, 0.2), 240);
    },

    // Streak milestone sounds
    streakMilestone: () => {
        // Pleasant ascending chime
        playTone(800, 'sine', 0.15, 0.12);
        setTimeout(() => playTone(1000, 'sine', 0.15, 0.12), 100);
        setTimeout(() => playTone(1200, 'sine', 0.2, 0.12), 200);
    },

    streakExemplary: () => {
        // More elaborate chime
        playChord([800, 1000, 1200], 'sine', 0.25, 0.15);
        setTimeout(() => playChord([1000, 1200, 1500], 'sine', 0.3, 0.15), 150);
    },

    streakLegendary: () => {
        // Triumphant fanfare
        playChord([600, 800, 1000], 'sine', 0.2, 0.15);
        setTimeout(() => playChord([800, 1000, 1200], 'sine', 0.2, 0.15), 150);
        setTimeout(() => playChord([1000, 1200, 1600], 'sine', 0.3, 0.15), 300);
        setTimeout(() => playChord([1200, 1600, 2000], 'sine', 0.4, 0.15), 500);
    },

    streakBroken: () => {
        // Descending disappointed sound
        playSweep(800, 200, 0.3, 0.1);
    },

    // Document sounds
    paperSlide: () => playNoise(0.2, 0.05),

    stampSound: () => {
        // Stamp impact
        playNoise(0.08, 0.15);
        playTone(120, 'sine', 0.1, 0.1);
    },

    keyPress: () => playTone(700, 'square', 0.02, 0.02),

    // System sounds
    boot: () => {
        playTone(110, 'sine', 1.0, 0.2);
        setTimeout(() => playTone(220, 'sine', 1.0, 0.1), 200);
    },

    levelComplete: () => {
        // Victory fanfare
        playChord([600, 800, 1000], 'sine', 0.3, 0.15);
        setTimeout(() => playChord([700, 900, 1100], 'sine', 0.3, 0.15), 250);
        setTimeout(() => playChord([800, 1000, 1200], 'sine', 0.5, 0.15), 500);
    },

    gameOver: () => {
        // Ominous game over
        playTone(220, 'sawtooth', 0.3, 0.2);
        setTimeout(() => playTone(180, 'sawtooth', 0.3, 0.2), 300);
        setTimeout(() => playTone(140, 'sawtooth', 0.6, 0.2), 600);
    },

    victory: () => {
        // Grand victory theme
        playChord([523, 659, 784], 'sine', 0.4, 0.15);
        setTimeout(() => playChord([587, 740, 880], 'sine', 0.4, 0.15), 350);
        setTimeout(() => playChord([659, 784, 988], 'sine', 0.6, 0.15), 700);
    },

    // UI interaction sounds
    menuOpen: () => playSweep(400, 800, 0.15, 0.08),

    menuClose: () => playSweep(800, 400, 0.15, 0.08),

    notification: () => {
        playTone(1000, 'sine', 0.1, 0.1);
        setTimeout(() => playTone(1200, 'sine', 0.15, 0.1), 120);
    },

    // Achievement sound
    achievement: () => {
        playChord([800, 1000, 1200, 1600], 'sine', 0.3, 0.15);
        setTimeout(() => playChord([1000, 1200, 1600, 2000], 'sine', 0.4, 0.15), 250);
    },

    // Quota progress sound
    quotaIncrement: () => {
        playTone(1000 + (Math.random() * 200), 'sine', 0.08, 0.08);
    },

    // Ambient office sounds (subtle)
    ambientHum: () => {
        playTone(60, 'sine', 2.0, 0.02); // Very low volume ambient
    },

    // Typing sound
    type: () => {
        const freq = 600 + (Math.random() * 200);
        playTone(freq, 'square', 0.03, 0.03);
    },

    // Ambient Drone
    startAmbientDrone: () => {
        if (ctx.state === 'suspended') ctx.resume();

        // Create two oscillators for binaural beat/phasing
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        // Low frequencies for dark drone
        osc1.frequency.value = 55; // A1
        osc2.frequency.value = 57; // Slightly detuned

        osc1.type = 'sawtooth';
        osc2.type = 'sine';

        // Low pass filter to make it muddy/distant
        filter.type = 'lowpass';
        filter.frequency.value = 200;

        // Low volume
        gain.gain.value = 0.05;

        osc1.connect(filter);
        osc2.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        osc1.start();
        osc2.start();

        // Return stop function
        return () => {
            const now = ctx.currentTime;
            gain.gain.exponentialRampToValueAtTime(0.001, now + 2); // Fade out
            osc1.stop(now + 2);
            osc2.stop(now + 2);
        };
    }
};
