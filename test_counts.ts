
import { CSE_QUESTIONS } from './constants';

const counts: Record<string, number> = {};
const levelCounts: Record<string, number> = {};

CSE_QUESTIONS.forEach(q => {
    const key = `${q.category} (${q.level})`;
    counts[key] = (counts[key] || 0) + 1;
    
    levelCounts[q.level] = (levelCounts[q.level] || 0) + 1;
});

// Simulate the filter logic
const professionalPool = CSE_QUESTIONS.filter(q => 
    (q.level === 'Professional' || q.level === 'Both')
);

const subProfessionalPool = CSE_QUESTIONS.filter(q => 
    (q.level === 'Sub-Professional' || q.level === 'Both')
);

// Check if any single category has < 20 items
const cats = ['Numerical', 'Verbal', 'Analytical', 'General Info', 'Clerical Ability'];
cats.forEach(cat => {
    const catPool = CSE_QUESTIONS.filter(q => q.category === cat);
});
