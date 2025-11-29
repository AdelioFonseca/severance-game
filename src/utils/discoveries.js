// Discoverable objects and their lore
export const DISCOVERIES = {
    // MDR Office
    terminal: {
        id: 'terminal',
        name: 'Your Terminal',
        type: 'object',
        description: 'The green screen flickers. You spend your days staring at this machine, but you never remember what you do.',
        discovered: false
    },

    desk_photo: {
        id: 'desk_photo',
        name: 'Desk Photograph',
        type: 'artifact',
        description: 'A photo of someone you don\'t recognize. Is this your outie? You feel nothing looking at it.',
        discovered: false
    },

    // Hallway
    lumon_poster: {
        id: 'lumon_poster',
        name: 'Lumon Motivational Poster',
        type: 'document',
        description: '"THE WORK IS MYSTERIOUS. THE WORK IS IMPORTANT." The words repeat endlessly in your mind.',
        discovered: false
    },

    security_camera: {
        id: 'security_camera',
        name: 'Security Camera',
        type: 'object',
        description: 'A camera watches from the ceiling. You wonder who is watching you. The Board? Someone else?',
        discovered: false
    },

    // Break Room
    waffle_bar: {
        id: 'waffle_bar',
        name: 'Waffle Bar',
        type: 'object',
        description: 'A waffle party is the highest reward. You\'ve never had one. Maybe if you work harder...',
        discovered: false
    },

    melon_decorations: {
        id: 'melon_decorations',
        name: 'Melon Party Decorations',
        type: 'artifact',
        description: 'Faded paper melons hang from the ceiling. Someone had a party here once. The memory feels distant.',
        discovered: false
    },

    vending_machine: {
        id: 'vending_machine',
        name: 'Vending Machine',
        type: 'object',
        description: 'Lumon-branded snacks. Everything here is Lumon. Even the food.',
        discovered: false
    },

    arcade_machine: {
        id: 'arcade_machine',
        name: 'Lumon Arcade Console',
        type: 'object',
        description: 'A retro console for testing spatial reasoning. Approved for break time usage.',
        discovered: false
    },

    // Perpetuity Wing
    kier_portrait_1: {
        id: 'kier_portrait_1',
        name: 'Portrait of Kier Eagan',
        type: 'painting',
        description: 'Kier Eagan, founder of Lumon Industries. His eyes seem to judge you. "Praise Kier," you whisper automatically.',
        discovered: false
    },

    kier_portrait_2: {
        id: 'kier_portrait_2',
        name: 'Young Kier Portrait',
        type: 'painting',
        description: 'A younger Kier, before Lumon became what it is. He looks almost human here. Almost.',
        discovered: false
    },

    you_you_are_painting: {
        id: 'you_you_are_painting',
        name: '"The You You Are"',
        type: 'painting',
        description: 'An abstract painting. Shapes that might be a person, split in two. One half bright, one half dark. You feel uneasy.',
        discovered: false
    },

    four_tempers: {
        id: 'four_tempers',
        name: 'The Four Tempers',
        type: 'painting',
        description: 'Woe, Frolic, Dread, and Malice. The four tempers that must be balanced. You don\'t understand, but you feel it\'s important.',
        discovered: false
    },

    // Museum
    severance_chip: {
        id: 'severance_chip',
        name: 'Severance Chip Display',
        type: 'artifact',
        description: 'A small chip behind glass. This is what separates you from your outie. This is what makes you... you?',
        discovered: false
    },

    lumon_history: {
        id: 'lumon_history',
        name: 'Lumon History Exhibit',
        type: 'document',
        description: 'Lumon Industries, founded 1865. Over 150 years of "progress". What have they been doing all this time?',
        discovered: false
    },

    kier_statue: {
        id: 'kier_statue',
        name: 'Kier Eagan Statue',
        type: 'artifact',
        description: 'A bronze statue of Kier. His hand is raised, as if blessing you. Or warning you.',
        discovered: false
    },

    // Stairwell
    warning_sign: {
        id: 'warning_sign',
        name: 'Warning Sign',
        type: 'document',
        description: '"AUTHORIZED PERSONNEL ONLY - VIOLATORS WILL BE SENT TO THE BREAK ROOM". You shudder.',
        discovered: false
    },

    mysterious_door: {
        id: 'mysterious_door',
        name: 'Locked Door',
        type: 'object',
        description: 'A heavy door with no handle. You hear something behind it. Breathing? Machinery? You can\'t tell.',
        discovered: false
    },

    // Storage Room
    hidden_memo: {
        id: 'hidden_memo',
        name: 'Hidden Memo',
        type: 'document',
        description: '"To: All Innies - The severance procedure is permanent. Do not attempt to contact your outie. Do not attempt to remember." The paper is old.',
        discovered: false
    },

    old_files: {
        id: 'old_files',
        name: 'Old Employee Files',
        type: 'document',
        description: 'Files of former employees. All marked "TERMINATED". You recognize none of the names. Where did they go?',
        discovered: false
    },

    mysterious_box: {
        id: 'mysterious_box',
        name: 'Mysterious Box',
        type: 'artifact',
        description: 'A locked box with no key. Something rattles inside. You feel like you shouldn\'t open it. But you want to.',
        discovered: false
    },

    // Wellness Center
    therapy_chair: {
        id: 'therapy_chair',
        name: 'Therapy Chair',
        type: 'object',
        description: 'The chair where Ms. Casey conducts wellness sessions. You\'ve sat here before. You don\'t remember what happened.',
        discovered: false
    },

    ms_casey_note: {
        id: 'ms_casey_note',
        name: 'Ms. Casey\'s Note',
        type: 'document',
        description: '"You are whole. You are good. You are loved." The words feel hollow. Who wrote this? For whom?',
        discovered: false
    }
};

// Helper to get discovery by ID
export const getDiscovery = (discoveryId) => {
    return DISCOVERIES[discoveryId];
};

// Get all discoveries in a room
export const getRoomDiscoveries = (roomObjects) => {
    return roomObjects.map(objId => DISCOVERIES[objId]).filter(Boolean);
};
