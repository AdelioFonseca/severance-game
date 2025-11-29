export const DEPARTMENTS = ['MDR', 'O&D', 'Disposal', 'Distribution', 'Management'];
export const DATA_CLASSES = ['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon'];
export const SECURITY_LEVELS = ['1', '2', '3', '4', '5'];

const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const randomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];

export const generateDate = (offsetDays = 0) => {
    const date = new Date();
    date.setDate(date.getDate() + offsetDays);
    return date.toISOString().split('T')[0]; // YYYY-MM-DD
};

export const generateDocument = (currentDate, difficulty = 1) => {
    const isExpired = Math.random() < 0.2 * difficulty;
    const isInvalidDept = Math.random() < 0.1 * difficulty;
    const hasTypo = Math.random() < 0.15 * difficulty;
    const hasStampMismatch = Math.random() < 0.15 * difficulty;

    const dateOffset = isExpired ? -randomInt(1, 30) : randomInt(0, 30);

    let department = isInvalidDept ? 'Unknown' : randomItem(DEPARTMENTS);
    let dataClass = randomItem(DATA_CLASSES);
    let securityLevel = randomItem(SECURITY_LEVELS);

    // Apply Typos
    if (hasTypo) {
        if (Math.random() > 0.5) {
            // Typo in Department
            const chars = department.split('');
            if (chars.length > 1) {
                const idx = randomInt(0, chars.length - 2);
                [chars[idx], chars[idx + 1]] = [chars[idx + 1], chars[idx]];
                department = chars.join('');
            }
        } else {
            // Typo in Data Class
            const chars = dataClass.split('');
            if (chars.length > 1) {
                const idx = randomInt(0, chars.length - 2);
                [chars[idx], chars[idx + 1]] = [chars[idx + 1], chars[idx]];
                dataClass = chars.join('');
            }
        }
    }

    // Stamp Logic
    const correctStamp = DEPARTMENTS.includes(department) ? department : randomItem(DEPARTMENTS);
    const stamp = hasStampMismatch ? randomItem(DEPARTMENTS.filter(d => d !== correctStamp)) : correctStamp;

    // Encryption Logic (Starts Day 3)
    const isEncrypted = difficulty >= 3 && Math.random() < 0.4;

    return {
        id: `LUM-${randomInt(1000, 9999)}-${randomItem(['A', 'B', 'C'])}`,
        department,
        dataClass,
        securityLevel,
        expiryDate: generateDate(dateOffset),
        stamp, // New field
        content: Array(5).fill(0).map(() => randomInt(0, 9)).join(' ') + ' ' +
            Array(5).fill(0).map(() => randomInt(0, 9)).join(' '),
        isValid: !isExpired && !isInvalidDept && !hasTypo && !hasStampMismatch,
        isEncrypted
    };
};
