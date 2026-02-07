
import { Question } from './types';
import { VOCAB_SOURCE_DATA, VocabSourceItem } from './vocabulary_data_source';

// Helper to shuffle array
function shuffle<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

// Helper to get random distractors
function getDistractors(
  currentWord: string,
  type: 'synonym' | 'antonym',
  count: number
): string[] {
  const distractors: string[] = [];
  const usedWords = new Set<string>([currentWord]);

  while (distractors.length < count) {
    const randomItem = VOCAB_SOURCE_DATA[Math.floor(Math.random() * VOCAB_SOURCE_DATA.length)];
    
    if (usedWords.has(randomItem.word)) continue;

    // For distractors, we can use synonyms of other words to make it challenging
    // Or just random words, but using synonyms of other words is better for "vocabulary" feel
    const sourceArray = type === 'synonym' ? randomItem.synonyms : randomItem.antonyms;
    
    if (sourceArray && sourceArray.length > 0) {
      const distractor = sourceArray[Math.floor(Math.random() * sourceArray.length)];
      if (!distractors.includes(distractor) && distractor !== currentWord) {
        distractors.push(distractor);
        usedWords.add(randomItem.word);
      }
    } else {
        // Fallback to word itself if no synonym/antonym available (rare in our data)
        if (!distractors.includes(randomItem.word)) {
             distractors.push(randomItem.word);
             usedWords.add(randomItem.word);
        }
    }
  }
  return distractors;
}

function generateVocabularyQuestions(): Question[] {
  const questions: Question[] = [];

  VOCAB_SOURCE_DATA.forEach((item, index) => {
    // 1. Synonym Question
    if (item.synonyms && item.synonyms.length > 0) {
      const correctSynonym = item.synonyms[0]; // Pick the first one as correct (or random)
      const distractors = getDistractors(item.word, 'synonym', 3);
      const options = shuffle([correctSynonym, ...distractors]);
      const correctIndex = options.indexOf(correctSynonym);

      questions.push({
        id: `gen_vocab_syn_${index}`,
        category: 'Verbal',
        level: item.level,
        language: 'English',
        question: `Synonym of "${item.word}"`,
        options: options,
        correctAnswer: correctIndex,
        explanation: `${item.word}: ${item.definition}. Synonym: ${correctSynonym}.`
      });
    }

    // 2. Antonym Question
    if (item.antonyms && item.antonyms.length > 0) {
      const correctAntonym = item.antonyms[0];
      const distractors = getDistractors(item.word, 'antonym', 3);
      const options = shuffle([correctAntonym, ...distractors]);
      const correctIndex = options.indexOf(correctAntonym);

      questions.push({
        id: `gen_vocab_ant_${index}`,
        category: 'Verbal',
        level: item.level,
        language: 'English',
        question: `Antonym of "${item.word}"`,
        options: options,
        correctAnswer: correctIndex,
        explanation: `${item.word}: ${item.definition}. Antonym: ${correctAntonym}.`
      });
    }
    
    // 3. Definition Question (Context Clue style or Direct Definition)
    // Let's add a definition question: "What is the meaning of X?"
    const distractorsDef = [];
    const usedIndices = new Set([index]);
    while(distractorsDef.length < 3) {
        const randIdx = Math.floor(Math.random() * VOCAB_SOURCE_DATA.length);
        if(!usedIndices.has(randIdx)) {
            distractorsDef.push(VOCAB_SOURCE_DATA[randIdx].definition);
            usedIndices.add(randIdx);
        }
    }
    const optionsDef = shuffle([item.definition, ...distractorsDef]);
    const correctIndexDef = optionsDef.indexOf(item.definition);
    
    questions.push({
        id: `gen_vocab_def_${index}`,
        category: 'Verbal',
        level: item.level,
        language: 'English',
        question: `What is the meaning of "${item.word}"?`,
        options: optionsDef,
        correctAnswer: correctIndexDef,
        explanation: `"${item.word}" means: ${item.definition}`
    });

  });

  return questions;
}

export const VOCABULARY_QUESTIONS: Question[] = generateVocabularyQuestions();
