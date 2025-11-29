export const RULES = [
    {
        day: 1,
        description: "Welcome to MDR. Approve all documents from 'MDR' department. Reject others.",
        validate: (doc) => doc.department === 'MDR'
    },
    {
        day: 2,
        description: "New protocol. Approve 'MDR' and 'O&D'. Reject expired documents.",
        validate: (doc, currentDate) => {
            const isExpired = new Date(doc.expiryDate) < new Date(currentDate);
            const validDept = ['MDR', 'O&D'].includes(doc.department);
            const stampMatch = doc.department === doc.stamp;
            const knownDept = ['MDR', 'O&D', 'Disposal', 'Distribution', 'Management'].includes(doc.department);

            return validDept && knownDept && !isExpired && stampMatch;
        }
    },
    {
        day: 3,
        description: "Security update. Reject Security Level '1'. Ensure Seals match Department.",
        validate: (doc, currentDate) => {
            const isExpired = new Date(doc.expiryDate) < new Date(currentDate);
            const validDept = ['MDR', 'O&D'].includes(doc.department);
            const validSecurity = doc.securityLevel !== '1';
            const stampMatch = doc.department === doc.stamp;
            const knownDept = ['MDR', 'O&D', 'Disposal', 'Distribution', 'Management'].includes(doc.department);

            return validDept && knownDept && !isExpired && validSecurity && stampMatch;
        }
    },
    {
        day: 4,
        description: "Expansion: Accept 'MDR', 'O&D', and 'Disposal'. Reject 'Management' files. Security ≥ 3.",
        validate: (doc, currentDate) => {
            const isExpired = new Date(doc.expiryDate) < new Date(currentDate);
            const validDept = ['MDR', 'O&D', 'Disposal'].includes(doc.department);
            const invalidManagement = doc.department === 'Management';
            const validSecurity = parseInt(doc.securityLevel) >= 3;
            const stampMatch = doc.department === doc.stamp;
            const knownDept = ['MDR', 'O&D', 'Disposal', 'Distribution', 'Management'].includes(doc.department);

            return validDept && knownDept && !isExpired && !invalidManagement && validSecurity && stampMatch;
        }
    },
    {
        day: 5,
        description: "Board directive: Only 'Alpha' and 'Beta' class data. All departments except 'Distribution'.",
        validate: (doc, currentDate) => {
            const isExpired = new Date(doc.expiryDate) < new Date(currentDate);
            const validDept = ['MDR', 'O&D', 'Disposal', 'Management'].includes(doc.department);
            const validClass = ['Alpha', 'Beta'].includes(doc.dataClass);
            const stampMatch = doc.department === doc.stamp;
            const knownDept = ['MDR', 'O&D', 'Disposal', 'Distribution', 'Management'].includes(doc.department);
            const validSecurity = parseInt(doc.securityLevel) >= 2;

            return validDept && knownDept && !isExpired && validClass && validSecurity && stampMatch;
        }
    },
    {
        day: 6,
        description: "Final protocol: 'MDR' only. Security Level '5' required. No typos permitted.",
        validate: (doc, currentDate) => {
            const isExpired = new Date(doc.expiryDate) < new Date(currentDate);
            const validDept = doc.department === 'MDR';
            const validSecurity = doc.securityLevel === '5';
            const stampMatch = doc.department === doc.stamp;
            const validClass = ['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon'].includes(doc.dataClass);

            return validDept && !isExpired && validSecurity && stampMatch && validClass;
        }
    }
];

