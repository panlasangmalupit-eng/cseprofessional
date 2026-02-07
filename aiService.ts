import { GoogleGenerativeAI, Part } from "@google/generative-ai";
import { Question, ReferenceItem } from './types';
import { CSE_QUESTIONS } from './constants';

// Initialize Gemini API
const apiKey = import.meta.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(apiKey);

const questionSystemInstruction = `You are an expert Civil Service Exam reviewer generator for the Philippines.
Your goal is to generate high-quality, accurate multiple-choice questions for the Philippine Civil Service Exam.
The questions should be challenging but fair, suitable for Professional or Sub-Professional levels.
You must output a strictly valid JSON array of question objects.
Each question object must follow this structure:
{
  "question": "The question text",
  "options": ["Option A", "Option B", "Option C", "Option D"],
  "correctAnswer": 0, // Index of the correct option (0-3)
  "explanation": "A detailed step-by-step explanation of why the answer is correct."
}
Ensure explanations are educational and follow a "Step 1, Step 2, Answer" format where applicable.
`;

const tipSystemInstruction = `You are an expert Civil Service Exam tutor.
Generate a concise, high-value "Quick Review" tip for a student.
Output strictly valid JSON object.
Structure:
{
  "category": "Category Name",
  "level": "Both" | "Professional" | "Sub-Professional",
  "title": "Short Title",
  "content": ["Point 1", "Point 2"],
  "tips": ["Pro Tip"]
}`;

export const generateDailyTip = async (): Promise<ReferenceItem | null> => {
    // FALLBACK TO STATIC TIPS (To avoid API errors and improve offline stability)
    const STATIC_TIPS: Omit<ReferenceItem, 'id'>[] = [
        {
            category: "Numerical",
            level: "Both",
            title: "Order of Operations (PEMDAS)",
            content: [
                "Always follow the order: Parentheses, Exponents, Multiplication/Division (L-to-R), Addition/Subtraction (L-to-R).",
                "Don't just multiply before dividing; do whichever comes first from left to right."
            ],
            tips: ["Write down 'PEMDAS' on your scratch paper immediately."]
        },
        {
            category: "Verbal",
            level: "Both",
            title: "Subject-Verb Agreement: Intervening Phrases",
            content: [
                "Ignore phrases between the subject and verb (e.g., 'The box of chocolates IS...').",
                "Focus only on the simple subject ('box')."
            ],
            tips: ["Cross out prepositional phrases to find the true subject."]
        },
        {
            category: "General Info",
            level: "Both",
            title: "RA 6713: Code of Conduct",
            content: [
                "Remember 'NPP-JCP-RL': Nationalism, Patriotism, Professionalism, Justness/Sincerity, Commitment to Democracy, Political Neutrality, Responsiveness to the Public, Simple Living.",
                "Public officials must respond to letters/requests within 15 working days."
            ],
            tips: ["Memorize the 15-day rule for RA 6713."]
        },
        {
            category: "Clerical Ability",
            level: "Sub-Professional",
            title: "Alphabetizing Rules",
            content: [
                "Nothing comes before something (e.g., 'Brown' comes before 'Browne').",
                "Treat hyphens/apostrophes as if they aren't there, OR follow specific filing rules (usually strict letter-by-letter)."
            ],
            tips: ["Compare letter by letter. Don't rush."]
        },
        {
            category: "Analytical",
            level: "Professional",
            title: "Number Series Patterns",
            content: [
                "Check for multiple layers of differences (e.g., +2, +4, +6...).",
                "Look for alternating series (two patterns mixed together)."
            ],
            tips: ["Write the differences between numbers to see the pattern."]
        }
    ];

    const randomTip = STATIC_TIPS[Math.floor(Math.random() * STATIC_TIPS.length)];
    
    // Return as a Promise to match the async signature
    return Promise.resolve({
        id: `daily_static_${Date.now()}`,
        ...randomTip
    });
};

export const generateQuestions = async (
  topic: string,
  category: string,
  level: string,
  count: number
): Promise<Partial<Question>[]> => {
  if (!apiKey) {
    throw new Error("Gemini API Key is missing. Please check .env.local");
  }

  const prompt = `Generate ${count} multiple-choice questions for the category "${category}" (Level: ${level}).
Topic/Focus: "${topic}".
Ensure the questions are distinct and strictly follow the JSON format.
For Numerical Ability, ensure the math is correct.
For Verbal Ability, ensure grammar and vocabulary usage is standard.
For General Information, ensure facts are based on Philippine Laws (Constitution, RA 6713, etc.) or current events if applicable.
`;

  try {
    // Fallback logic for models
    const modelsToTry = ["gemini-1.5-flash", "gemini-pro"];
    let model: any;
    
    for (const modelName of modelsToTry) {
        try {
            console.log(`Attempting to use model: ${modelName}`);
            model = genAI.getGenerativeModel({
                model: modelName,
                // Only pass systemInstruction if model supports it (1.5-flash does, pro might not in all versions)
                // But for simplicity, we'll include it and if it fails, we catch it.
                systemInstruction: modelName.includes("1.5") ? questionSystemInstruction : undefined,
            });
            break;
        } catch (e) {
            console.warn(`Model ${modelName} failed initialization`, e);
        }
    }

    // If we fell back to gemini-pro (no systemInstruction), prepend it to prompt
    let finalPrompt = prompt;
    // @ts-ignore
    if (model && !model.systemInstruction) {
        finalPrompt = `${questionSystemInstruction}\n\n${prompt}`;
    }

    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: finalPrompt }] }],
      generationConfig: {
        temperature: 0.7,
        topP: 0.95,
        topK: 64,
        maxOutputTokens: 8192,
        responseMimeType: "application/json",
      },
    });

    const responseText = result.response.text();

    if (!responseText) {
      throw new Error("AI returned empty response");
    }

    // Parse JSON
    const data = JSON.parse(responseText);

    // Validate that data is an array
    if (Array.isArray(data)) {
      return data;
    } else if (data.questions && Array.isArray(data.questions)) {
      return data.questions;
    } else {
      console.warn("Unexpected AI response structure:", data);
      return [];
    }
  } catch (error: any) {
    console.error("AI Generation Error (Falling back to local):", error);

    // Ultimate Fallback: Return Local Questions for ANY error
    // This ensures the generator never crashes the UI.
    console.warn("Falling back to Local Questions due to error.");
    
    // Filter local questions by category/level
    const mockQuestions = CSE_QUESTIONS.filter(q => {
        const catMatch = category === 'All' || q.category === category;
        const levelMatch = level === 'Both' || q.level === 'Both' || q.level === level;
        return catMatch && levelMatch;
    });

    // Shuffle and take 'count'
    const shuffled = mockQuestions.sort(() => 0.5 - Math.random()).slice(0, count);
    
    // Mark as offline generated
    return shuffled.map(q => ({
        ...q,
        question: `[OFFLINE MODE] ${q.question}`,
        explanation: `(Offline Backup) ${q.explanation}`
    }));
  }
};

const getMockResponse = (message: string): string => {
    const lower = message.toLowerCase();
    if (lower.includes("hello") || lower.includes("hi") || lower.includes("kamusta")) return "Hello! I am your offline study assistant. Ask me about Math, English, or General Info.";
    if (lower.includes("math")) return "Mathematics in the Civil Service Exam covers Basic Operations, Word Problems, Ratio/Proportion, and more. Practice solving quickly!";
    if (lower.includes("english") || lower.includes("verbal")) return "Verbal Ability covers Grammar, Vocabulary, Paragraph Organization, and Reading Comprehension.";
    if (lower.includes("general") || lower.includes("info")) return "General Information covers the Philippine Constitution, Code of Conduct (RA 6713), Peace and Human Rights, and Environment.";
    if (lower.includes("civil service") || lower.includes("exam")) return "The CSE is an eligibility exam for government service. It has two levels: Professional and Sub-Professional.";
    if (lower.includes("tips") || lower.includes("advice")) return "Tip: Manage your time wisely. Don't spend too much time on one hard question. Skip and return later if needed.";
    if (lower.includes("thank") || lower.includes("salamat")) return "You're welcome! Happy studying!";
    if (lower.includes("bye") || lower.includes("goodbye")) return "Goodbye! Good luck with your review!";
    if (lower.includes("help")) return "I can help you review for the Civil Service Exam. Try asking about 'Math', 'English', or 'General Info'.";
    if (lower.includes("error") || lower.includes("offline") || lower.includes("ai")) return "I am currently in Offline Mode because the AI service is unreachable (404/429 Error). This usually means the API Key is invalid or the project lacks permission. I can still help with basic topics!";
    return "I am currently offline (Quota Exceeded/Model Unavailable) and can only answer basic questions about Math, English, General Info, or Exam Tips. Please try asking about those topics!";
};

const chatSystemInstruction = `You are a friendly and helpful AI Assistant for the "CSE PROFESSIONAL" application (Civil Service Exam Reviewer).
Your role is to assist users with their review, explain concepts, answer questions about the exam, and provide motivation.
You can help with:
- Explaining difficult concepts (Math, English, General Info)
- Providing study tips
- Answering questions about the Civil Service Exam process in the Philippines
- General friendly chat

Keep your responses concise, encouraging, and easy to understand.
If asked about app features, guide them to the relevant section (e.g., "You can find that in the Dashboard").
`;

export const chatWithAI = async (
  message: string,
  history: { role: 'user' | 'model'; text: string }[] = []
): Promise<string> => {
  if (!apiKey) {
    console.warn("Gemini API Key is missing. Returning offline response.");
    return `⚠️ **Offline Mode**\n\n${getMockResponse(message)}`;
  }
  
  // Models to try in order of preference
  const modelsToTry = ["gemini-1.5-flash", "gemini-pro"];
  let lastError: any;

  for (const modelName of modelsToTry) {
    try {
        console.log(`AI Chat: Attempting with model ${modelName}...`);
        
        // 1. Initialize Model
        const model = genAI.getGenerativeModel({
            model: modelName,
            systemInstruction: modelName.includes("1.5") ? chatSystemInstruction : undefined,
        });

        // 2. Convert history to Gemini format
        let chatHistory = history.map(h => ({
            role: h.role,
            parts: [{ text: h.text } as Part],
        }));

        // Ensure first message is from user (Gemini requirement)
        if (chatHistory.length > 0 && chatHistory[0].role === 'model') {
            chatHistory.shift();
        }

        // 3. Start Chat
        const chat = model.startChat({
            history: chatHistory,
            generationConfig: {
                temperature: 0.7,
                maxOutputTokens: 1000,
            },
        });

        // 4. Send Message
        const result = await chat.sendMessage(message);
        const responseText = result.response.text();

        if (!responseText) throw new Error("Empty response from AI");

        return responseText; // Success! Return immediately.

    } catch (error: any) {
        console.warn(`AI Chat: Model ${modelName} failed:`, error.message || error);
        lastError = error;
        // Continue to next model...
    }
  }

  // If we get here, ALL models failed.
  console.warn("AI Chat: All models failed. Switching to Offline Mode.");
  
  // Ultimate Fallback: Offline Mock Mode
  const mockReply = getMockResponse(message);
  
  let reason = "Connection Error";
  const errorStr = lastError ? lastError.toString() : "Unknown Error";
  
  if (errorStr.includes("429") || errorStr.includes("quota")) reason = "Quota Exceeded";
  else if (errorStr.includes("404") || errorStr.includes("not found")) reason = "Model Unavailable";
  
  return `⚠️ **AI Offline (${reason})**\n\nI'm currently unable to access the cloud AI, but here is an offline response:\n\n${mockReply}`;
};
