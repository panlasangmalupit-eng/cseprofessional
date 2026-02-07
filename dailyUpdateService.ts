import { UserProfile, Category, ExamLevel, Question } from './types';
import { Firestore, doc, getDoc, setDoc, collection, addDoc } from 'firebase/firestore/lite';
import { generateQuestions } from './aiService';

const DAILY_LOG_COLLECTION = 'system';
const DAILY_LOG_DOC = 'daily_update_log';

export const checkAndRunDailyUpdate = async (
    user: UserProfile, 
    db: Firestore
): Promise<{ success: boolean; message?: string; count?: number }> => {
    
    // 1. Only Admins can trigger the "Daily Update" (to prevent spam/cost)
    // In a real app, this would be a backend cron job.
    // Here, we use the first admin login of the day as the trigger.
    if (!user.isAdmin) {
        return { success: false };
    }

    try {
        // 2. Check if update already ran today
        const todayStr = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
        const logRef = doc(db, DAILY_LOG_COLLECTION, DAILY_LOG_DOC);
        const logSnap = await getDoc(logRef);

        if (logSnap.exists()) {
            const data = logSnap.data();
            if (data.lastUpdateDate === todayStr) {
                // Already updated today
                return { success: false };
            }
        }

        // 3. Determine "Topic of the Day" based on day of week
        const dayOfWeek = new Date().getDay(); // 0 = Sunday, 1 = Monday, ...
        
        let category: Category = 'General Info';
        let topic = 'General Information and Current Events';
        
        switch (dayOfWeek) {
            case 1: // Monday
                category = 'General Info';
                topic = 'Philippine Constitution, RA 6713, and Peace & Human Rights';
                break;
            case 2: // Tuesday
                category = 'Verbal';
                topic = 'Vocabulary, Synonyms, Antonyms, and Correct Usage';
                break;
            case 3: // Wednesday
                category = 'Numerical';
                topic = 'Basic Operations, Word Problems, and Ratios';
                break;
            case 4: // Thursday
                category = 'Analytical';
                topic = 'Logic, Assumptions, and Conclusions';
                break;
            case 5: // Friday
                category = 'Clerical Ability';
                topic = 'Alphabetizing, Filing, and Clerical Operations';
                break;
            default: // Weekend (Sat/Sun)
                category = 'General Info'; // Fallback or Mixed (handled by AI prompt)
                topic = 'Mixed Practice: Critical Thinking and General Knowledge';
                break;
        }

        // 4. Generate Questions (5 questions to keep costs low but consistent)
        const generated = await generateQuestions(
            topic,
            category,
            'Both', // Level
            5       // Count
        );

        if (generated.length === 0) {
            throw new Error("AI returned no questions.");
        }

        // 5. Save to Firestore
        const questionsCollection = collection(db, 'questions');
        const batchSave = generated.map(async (q, i) => {
            const newQ: Question = {
                id: `daily_ai_${todayStr}_${Date.now()}_${i}`,
                category: category, // Force category to match day's theme
                level: 'Both',
                question: q.question || "Error",
                options: q.options || [],
                correctAnswer: q.correctAnswer || 0,
                explanation: q.explanation || "Daily AI generated question."
            };
            
            // Add metadata
            return addDoc(questionsCollection, {
                ...newQ,
                createdAt: new Date().toISOString(),
                source: 'DAILY_AI',
                isVerified: false
            });
        });

        await Promise.all(batchSave);

        // 6. Update Log
        await setDoc(logRef, {
            lastUpdateDate: todayStr,
            updatedBy: user.uid,
            topic: topic,
            count: generated.length,
            timestamp: new Date().toISOString()
        });

        return { 
            success: true, 
            message: `Daily Update Complete: Added ${generated.length} new ${category} questions!`,
            count: generated.length
        };

    } catch (error) {
        console.error("Daily Update Failed:", error);
        return { success: false, message: "Daily Update Failed" };
    }
};
