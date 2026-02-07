import { Question } from './types';

// Helper to shuffle options and track correct answer
function shuffleOptions(correct: string, distractors: string[]): { options: string[], correctIndex: number } {
  const options = [correct, ...distractors];
  // Fisher-Yates shuffle
  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [options[i], options[j]] = [options[j], options[i]];
  }
  return {
    options,
    correctIndex: options.indexOf(correct)
  };
}

// Helper to get random item
function getRandomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Data for name generation
const firstNames = ["Juan", "Maria", "Jose", "Pedro", "Ana", "Luz", "Antonio", "Rosa", "Luis", "Carmen"];
const middleInitials = ["A.", "B.", "C.", "D.", "E.", "M.", "S.", "Z."];
const lastNames = ["Santos", "Reyes", "Cruz", "Bautista", "Ocampo", "Garcia", "Mendoza", "Torres", "Flores", "Rivera"];
const suffixes = ["Jr.", "Sr.", "III", "IV"];

// Generator: Alphabetical Filing (Names)
function generateFilingQuestion(id: string): Question {
  // Generate 3 similar names to sort
  const baseLast = getRandomItem(lastNames);
  const baseFirst = getRandomItem(firstNames);
  
  // Create variations
  const name1 = `${baseLast}, ${baseFirst}`;
  const name2 = `${baseLast}, ${baseFirst} ${getRandomItem(middleInitials)}`;
  const name3 = `${baseLast}, ${baseFirst} ${getRandomItem(suffixes)}`;
  
  // Logic: 
  // 1. Last Name
  // 2. First Name
  // 3. Middle Initial / Suffix (Rules vary, but generally shorter name comes first if identical prefix)
  // Standard Rule: "Nothing comes before something".
  // So: "Santos, Juan" comes before "Santos, Juan A."
  // "Santos, Juan" comes before "Santos, Juan Jr."
  
  const set = [name1, name2, name3];
  
  // Correct Order logic
  // name1 (shortest) -> name3 (suffix usually treated as part of name or after) -> name2 (middle initial)
  // Actually, simplified rule for CSE:
  // 1. Surname
  // 2. First Name
  // 3. Middle Name/Initial
  
  // Let's make it clearer. Let's compare distinct names.
  const n1 = `${getRandomItem(lastNames)}, ${getRandomItem(firstNames)}`;
  let n2 = `${getRandomItem(lastNames)}, ${getRandomItem(firstNames)}`;
  while (n2 === n1) n2 = `${getRandomItem(lastNames)}, ${getRandomItem(firstNames)}`;
  
  let n3 = `${getRandomItem(lastNames)}, ${getRandomItem(firstNames)}`;
  while (n3 === n1 || n3 === n2) n3 = `${getRandomItem(lastNames)}, ${getRandomItem(firstNames)}`;
  
  const names = [n1, n2, n3];
  const sortedNames = [...names].sort();
  
  const questionText = `Arrange these names in alphabetical order:\n1. ${names[0]}\n2. ${names[1]}\n3. ${names[2]}`;
  
  // Generate options like "1, 2, 3", "2, 1, 3"
  const correctOrderIndices = sortedNames.map(n => names.indexOf(n) + 1).join(", ");
  
  const distractors = [];
  while(distractors.length < 3) {
      const d = [1, 2, 3].sort(() => Math.random() - 0.5).join(", ");
      if (d !== correctOrderIndices && !distractors.includes(d)) {
          distractors.push(d);
      }
  }

  const { options, correctIndex } = shuffleOptions(correctOrderIndices, distractors);

  return {
    id,
    category: 'Clerical Ability',
    level: 'Sub-Professional',
    question: questionText,
    options,
    correctAnswer: correctIndex,
    explanation: `Alphabetical order: ${sortedNames.join(' -> ')}`,
    language: 'English'
  };
}

// Generator: Address/Number Checking
function generateCheckingQuestion(id: string): Question {
    const num1 = Math.floor(Math.random() * 1000000).toString();
    const num2 = Math.random() > 0.5 ? num1 : num1.replace(/(\d)(\d)/, '$2$1'); // Swap two digits sometimes
    
    const isSame = num1 === num2;
    
    const questionText = `Compare the two numbers:\nColumn A: ${num1}\nColumn B: ${num2}\n\nAre they exact match?`;
    
    const options = ["Yes", "No"];
    const correctIndex = isSame ? 0 : 1;
    
    return {
        id,
        category: 'Clerical Ability',
        level: 'Sub-Professional',
        question: questionText,
        options,
        correctAnswer: correctIndex,
        explanation: isSame ? "Both numbers are identical." : `They are different (${num1} vs ${num2}).`,
        language: 'English'
    };
}


export function generateClericalQuestions(count: number): Question[] {
  const questions: Question[] = [];
  
  for (let i = 0; i < count; i++) {
    const type = Math.random() > 0.5 ? 1 : 2;
    const id = `gen_cler_${Date.now()}_${i}`;
    
    if (type === 1) {
        questions.push(generateFilingQuestion(id));
    } else {
        questions.push(generateCheckingQuestion(id));
    }
  }
  
  return questions;
}
