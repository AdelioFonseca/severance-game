// Room definitions for exploration mode
export const ROOMS = {
    mdr_office: {
        id: 'mdr_office',
        name: 'MDR Office',
        description: 'Your workspace. Rows of identical desks with green terminals glow in the dim light. The air is still and silent.',
        exits: {
            north: 'hallway_1',
            east: 'break_room'
        },
        objects: ['terminal', 'desk_photo']
    },

    hallway_1: {
        id: 'hallway_1',
        name: 'Main Hallway',
        description: 'A sterile white corridor stretches endlessly. Fluorescent lights hum overhead. Everything is perfectly clean.',
        exits: {
            south: 'mdr_office',
            north: 'perpetuity_wing',
            east: 'museum',
            west: 'stairwell'
        },
        objects: ['lumon_poster', 'security_camera']
    },

    break_room: {
        id: 'break_room',
        name: 'Break Room',
        description: 'A sparse room with a few tables. A waffle bar sits in the corner. Faded melon party decorations hang from the ceiling.',
        exits: {
            west: 'mdr_office'
        },
        objects: ['waffle_bar', 'melon_decorations', 'vending_machine', 'arcade_machine']
    },

    perpetuity_wing: {
        id: 'perpetuity_wing',
        name: 'Perpetuity Wing',
        description: 'A gallery of paintings. Portraits of Kier Eagan line the walls, his stern gaze following you. The air feels heavy here.',
        exits: {
            south: 'hallway_1'
        },
        objects: ['kier_portrait_1', 'kier_portrait_2', 'you_you_are_painting', 'four_tempers']
    },

    museum: {
        id: 'museum',
        name: 'Lumon Museum',
        description: 'Glass display cases showcase Lumon\'s history. Company artifacts and propaganda fill the room.',
        exits: {
            west: 'hallway_1'
        },
        objects: ['severance_chip', 'lumon_history', 'kier_statue']
    },

    stairwell: {
        id: 'stairwell',
        name: 'Stairwell',
        description: 'Concrete stairs descend into darkness. A sign reads "AUTHORIZED PERSONNEL ONLY". You hear distant echoes.',
        exits: {
            east: 'hallway_1',
            down: 'storage_room' // Unlocked after Day 3
        },
        objects: ['warning_sign', 'mysterious_door']
    },

    storage_room: {
        id: 'storage_room',
        name: 'Storage Room',
        description: 'Dusty shelves filled with old files and boxes. This room feels forgotten. Something important might be hidden here.',
        exits: {
            up: 'stairwell'
        },
        objects: ['hidden_memo', 'old_files', 'mysterious_box'],
        locked: true,
        unlockDay: 3
    },

    wellness_center: {
        id: 'wellness_center',
        name: 'Wellness Center',
        description: 'A minimalist therapy room. A single chair faces a blank wall. The silence is oppressive.',
        exits: {
            south: 'hallway_1'
        },
        objects: ['therapy_chair', 'ms_casey_note'],
        locked: true,
        unlockDay: 5
    }
};

// Helper to get room by ID
export const getRoom = (roomId) => {
    return ROOMS[roomId] || ROOMS.mdr_office;
};

// Check if room is accessible on current day
export const isRoomUnlocked = (roomId, currentDay) => {
    const room = ROOMS[roomId];
    if (!room) return false;
    if (!room.locked) return true;
    return currentDay >= room.unlockDay;
};
