
import { CSE_QUESTIONS } from './constants.ts';

const seen = new Set();
const duplicates = [];

CSE_QUESTIONS.forEach((q, index) => {
    // Normalize text to catch slight variations
    const normalized = q.question.toLowerCase().trim().replace(/\s+/g, ' ');
    if (seen.has(normalized)) {
        duplicates.push({ index, id: q.id, question: q.question });
    } else {
        seen.add(normalized);
    }
});
