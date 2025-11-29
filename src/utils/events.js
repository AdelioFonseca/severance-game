export const EVENT_TYPES = {
    GLITCH: 'GLITCH',
    MESSAGE: 'MESSAGE',
    SOUND: 'SOUND'
};

export const RANDOM_EVENTS = [
    {
        id: 'glitch_minor',
        type: EVENT_TYPES.GLITCH,
        intensity: 'low',
        duration: 500,
        probability: 0.05 // 5% chance per check
    },
    {
        id: 'glitch_major',
        type: EVENT_TYPES.GLITCH,
        intensity: 'high',
        duration: 1000,
        probability: 0.01
    },
    {
        id: 'msg_watching',
        type: EVENT_TYPES.MESSAGE,
        text: "THE BOARD IS WATCHING",
        duration: 3000,
        probability: 0.02
    },
    {
        id: 'msg_numbers',
        type: EVENT_TYPES.MESSAGE,
        text: "THE NUMBERS ARE SCARY",
        duration: 3000,
        probability: 0.01
    },
    {
        id: 'msg_praise',
        type: EVENT_TYPES.MESSAGE,
        text: "PRAISE KIER",
        duration: 2000,
        probability: 0.03
    }
];

export const checkForEvent = () => {
    const rand = Math.random();
    let cumulativeProbability = 0;

    for (const event of RANDOM_EVENTS) {
        cumulativeProbability += event.probability;
        if (rand < cumulativeProbability) {
            return event;
        }
    }
    return null;
};
