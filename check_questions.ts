
import { CSE_QUESTIONS } from './constants';
import { ALL_FETCHED_QUESTIONS } from './fetched_questions';

const ids = new Set(CSE_QUESTIONS.map(q => q.id));

if (ids.size !== CSE_QUESTIONS.length) {
    const seen = new Set();
    CSE_QUESTIONS.forEach(q => {
        seen.add(q.id);
    });
}
