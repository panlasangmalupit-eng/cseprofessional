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

// Helper to get random integer
function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Generator: Basic Arithmetic (Add/Sub/Mul/Div)
function generateArithmetic(id: string): Question {
  const operators = ['+', '-', '*', '/'];
  const operator = operators[Math.floor(Math.random() * operators.length)];
  let a = getRandomInt(10, 100);
  let b = getRandomInt(2, 20);
  let answer = 0;
  let questionText = "";

  if (operator === '/') {
    // Ensure clean division
    answer = getRandomInt(2, 20);
    b = getRandomInt(2, 15);
    a = answer * b;
    questionText = `${a} ÷ ${b} = ?`;
  } else if (operator === '*') {
    a = getRandomInt(5, 20);
    b = getRandomInt(5, 20);
    answer = a * b;
    questionText = `${a} × ${b} = ?`;
  } else if (operator === '-') {
    a = getRandomInt(50, 200);
    b = getRandomInt(10, 100);
    answer = a - b;
    questionText = `${a} - ${b} = ?`;
  } else {
    answer = a + b;
    questionText = `${a} + ${b} = ?`;
  }

  const distractors = [
    (answer + getRandomInt(1, 5)).toString(),
    (answer - getRandomInt(1, 5)).toString(),
    (answer + 10).toString()
  ];

  const { options, correctIndex } = shuffleOptions(answer.toString(), distractors);

  return {
    id,
    category: 'Numerical',
    level: 'Sub-Professional',
    question: `What is the value of: ${questionText}`,
    options,
    correctAnswer: correctIndex,
    explanation: `Perform the operation: ${questionText} = ${answer}.`,
    language: 'English'
  };
}

// Generator: Number Series
function generateNumberSeries(id: string): Question {
  const start = getRandomInt(1, 20);
  const patternType = getRandomInt(1, 3); // 1: Add constant, 2: Multiply constant, 3: Fibonacci-ish
  let series: number[] = [];
  let nextVal = 0;
  let explanation = "";

  if (patternType === 1) {
    const diff = getRandomInt(2, 9);
    series = [start, start + diff, start + diff * 2, start + diff * 3];
    nextVal = start + diff * 4;
    explanation = `The pattern is adding ${diff} to each number.`;
  } else if (patternType === 2) {
    const factor = getRandomInt(2, 3);
    series = [start, start * factor, start * factor * factor, start * factor * factor * factor];
    nextVal = series[3] * factor;
    explanation = `The pattern is multiplying by ${factor}.`;
  } else {
    // Alternating Add/Sub
    const add = getRandomInt(3, 8);
    const sub = getRandomInt(1, 2);
    series = [start];
    let current = start;
    for(let i=0; i<3; i++) {
        current += add;
        series.push(current);
        current -= sub;
        series.push(current);
    }
    // series has 7 items now, let's take first 5
    series = series.slice(0, 5);
    // Predict 6th
    // Pattern: +add, -sub, +add, -sub...
    // Index 0: start
    // Index 1: +add
    // Index 2: -sub
    // Index 3: +add
    // Index 4: -sub
    // Index 5: +add (Target)
    nextVal = series[4] + add;
    explanation = `The pattern alternates: +${add}, -${sub}.`;
  }

  const questionText = `${series.join(', ')}, ...`;
  const distractors = [
    (nextVal + getRandomInt(1, 3)).toString(),
    (nextVal - getRandomInt(1, 3)).toString(),
    (nextVal + 10).toString()
  ];

  const { options, correctIndex } = shuffleOptions(nextVal.toString(), distractors);

  return {
    id,
    category: 'Numerical',
    level: 'Professional',
    question: `What comes next in the series? ${questionText}`,
    options,
    correctAnswer: correctIndex,
    explanation,
    language: 'English'
  };
}

// Generator: Simple Algebra (Solve for X)
function generateAlgebra(id: string): Question {
  // Format: ax + b = c
  const x = getRandomInt(2, 15);
  const a = getRandomInt(2, 9);
  const b = getRandomInt(1, 20);
  const c = a * x + b;
  
  const questionText = `${a}x + ${b} = ${c}`;
  const distractors = [
    (x + 1).toString(),
    (x - 1).toString(),
    (x + 2).toString()
  ];

  const { options, correctIndex } = shuffleOptions(x.toString(), distractors);

  return {
    id,
    category: 'Numerical',
    level: 'Professional',
    question: `Find the value of x: ${questionText}`,
    options,
    correctAnswer: correctIndex,
    explanation: `Subtract ${b} from ${c} to get ${c - b}. Then divide by ${a}. x = ${x}.`,
    language: 'English'
  };
}

// Generator: Percentage
function generatePercentage(id: string): Question {
  // Format: What is P% of N?
  // Make N a multiple of 100 or 50 for clean numbers
  const N = getRandomInt(1, 20) * 50; 
  const P = getRandomInt(1, 19) * 5; // 5%, 10%, 15%...
  const answer = (P / 100) * N;

  const distractors = [
    (answer * 1.1).toFixed(answer % 1 === 0 ? 0 : 2),
    (answer * 0.9).toFixed(answer % 1 === 0 ? 0 : 2),
    (answer + 10).toFixed(answer % 1 === 0 ? 0 : 2)
  ];

  const { options, correctIndex } = shuffleOptions(answer.toString(), distractors);

  return {
    id,
    category: 'Numerical',
    level: 'Sub-Professional',
    question: `What is ${P}% of ${N}?`,
    options,
    correctAnswer: correctIndex,
    explanation: `Convert ${P}% to decimal (${P/100}) and multiply by ${N}. ${P/100} × ${N} = ${answer}.`,
    language: 'English'
  };
}

export function generateMathQuestions(count: number): Question[] {
  const questions: Question[] = [];
  
  for (let i = 0; i < count; i++) {
    const type = getRandomInt(1, 4);
    const id = `gen_math_${Date.now()}_${i}`;
    
    switch (type) {
      case 1:
        questions.push(generateArithmetic(id));
        break;
      case 2:
        questions.push(generateNumberSeries(id));
        break;
      case 3:
        questions.push(generateAlgebra(id));
        break;
      case 4:
        questions.push(generatePercentage(id));
        break;
    }
  }
  
  return questions;
}
