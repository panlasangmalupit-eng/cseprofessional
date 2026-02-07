import React from 'react';
import { ExamResult, Category } from '../types';
import { 
    Trophy, 
    Target, 
    CheckCircle, 
    XCircle, 
    ListChecks, 
    ArrowRight, 
    RotateCcw,
    Home,
    RefreshCw
} from 'lucide-react';

interface ResultsViewProps {
    result: ExamResult;
    onReview: () => void;
    onHome: () => void;
    onRetake: () => void;
    canReview: boolean;
}

export const ResultsView: React.FC<ResultsViewProps> = ({ result, onReview, onHome, onRetake, canReview }) => {
    const percentage = Math.round((result.score / result.totalQuestions) * 100);
    
    // Determine feedback based on score
    let feedback = {
        title: "Keep Practicing",
        message: "Review your weak areas to improve.",
        color: "text-red-500",
        bgColor: "bg-red-50",
        borderColor: "border-red-200",
        icon: <Target size={48} className="text-red-500" />,
        gradient: "from-red-500 to-pink-500"
    };

    if (percentage >= 80) {
        feedback = {
            title: "Excellent Work!",
            message: "You're ready for the real exam!",
            color: "text-emerald-500",
            bgColor: "bg-emerald-50",
            borderColor: "border-emerald-200",
            icon: <Trophy size={48} className="text-emerald-500" />,
            gradient: "from-emerald-500 to-teal-500"
        };
    } else if (percentage >= 50) {
        feedback = {
            title: "Good Job!",
            message: "You're making good progress.",
            color: "text-amber-500",
            bgColor: "bg-amber-50",
            borderColor: "border-amber-200",
            icon: <CheckCircle size={48} className="text-amber-500" />,
            gradient: "from-amber-500 to-orange-500"
        };
    }

    return (
        <div className="max-w-4xl mx-auto p-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
                {/* Header Section */}
                <div className={`p-8 md:p-12 text-center bg-gradient-to-b ${feedback.bgColor}`}>
                    <div className="mb-6 flex justify-center">
                        <div className={`p-4 rounded-full bg-white shadow-sm ring-4 ring-opacity-50 ${feedback.color.replace('text', 'ring')}`}>
                            {feedback.icon}
                        </div>
                    </div>
                    
                    <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-2">
                        {feedback.title}
                    </h1>
                    <p className="text-slate-600 text-lg mb-8 max-w-lg mx-auto">
                        {feedback.message}
                    </p>

                    {/* Score Circle */}
                    <div className="relative inline-flex items-center justify-center">
                        <svg className="w-48 h-48 transform -rotate-90">
                            <circle
                                className="text-white opacity-50"
                                strokeWidth="12"
                                stroke="currentColor"
                                fill="transparent"
                                r="88"
                                cx="96"
                                cy="96"
                            />
                            <circle
                                className={`${feedback.color}`}
                                strokeWidth="12"
                                strokeDasharray={553}
                                strokeDashoffset={553 - (553 * percentage) / 100}
                                strokeLinecap="round"
                                stroke="currentColor"
                                fill="transparent"
                                r="88"
                                cx="96"
                                cy="96"
                                style={{ transition: 'stroke-dashoffset 1s ease-in-out' }}
                            />
                        </svg>
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                            <span className="text-5xl font-extrabold text-slate-800 block">
                                {percentage}%
                            </span>
                            <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
                                Score
                            </span>
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 divide-x divide-slate-100 border-b border-slate-100 bg-white">
                    <div className="p-6 text-center group hover:bg-slate-50 transition-colors">
                        <div className="mb-2 text-emerald-500 flex justify-center">
                            <CheckCircle size={24} />
                        </div>
                        <div className="text-2xl font-bold text-slate-800">
                            {result.score}
                        </div>
                        <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                            Correct
                        </div>
                    </div>
                    <div className="p-6 text-center group hover:bg-slate-50 transition-colors">
                        <div className="mb-2 text-red-500 flex justify-center">
                            <XCircle size={24} />
                        </div>
                        <div className="text-2xl font-bold text-slate-800">
                            {result.totalQuestions - result.score}
                        </div>
                        <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                            Incorrect
                        </div>
                    </div>
                    <div className="p-6 text-center group hover:bg-slate-50 transition-colors">
                        <div className="mb-2 text-blue-500 flex justify-center">
                            <ListChecks size={24} />
                        </div>
                        <div className="text-2xl font-bold text-slate-800">
                            {result.totalQuestions}
                        </div>
                        <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                            Total
                        </div>
                    </div>
                </div>

                {/* Category Breakdown */}
                <div className="p-8">
                    <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                        <Target size={20} className="text-indigo-500" />
                        Category Performance
                    </h3>
                    
                    <div className="space-y-6">
                        {(Object.entries(result.categoryScores) as [Category, { correct: number; total: number }][]).map(([cat, stats]) => {
                            if (stats.total === 0) return null;
                            const catPercent = Math.round((stats.correct / stats.total) * 100) || 0;
                            
                            let barColor = "bg-red-500";
                            let textColor = "text-red-600";
                            
                            if (catPercent >= 80) {
                                barColor = "bg-emerald-500";
                                textColor = "text-emerald-600";
                            } else if (catPercent >= 50) {
                                barColor = "bg-amber-500";
                                textColor = "text-amber-600";
                            }

                            return (
                                <div key={cat} className="group">
                                    <div className="flex justify-between items-end mb-2">
                                        <span className="font-medium text-slate-700">{cat}</span>
                                        <div className="text-right">
                                            <span className={`font-bold ${textColor} mr-2`}>
                                                {catPercent}%
                                            </span>
                                            <span className="text-sm text-slate-400">
                                                ({stats.correct}/{stats.total})
                                            </span>
                                        </div>
                                    </div>
                                    <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                                        <div 
                                            className={`h-full ${barColor} rounded-full transition-all duration-1000 ease-out`}
                                            style={{ width: `${catPercent}%` }}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Actions Footer */}
                <div className="p-8 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row gap-4">
                    <button
                        onClick={onReview}
                        disabled={!canReview}
                        className={`flex-1 flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-bold text-lg transition-all duration-200 ${
                            canReview 
                                ? 'bg-white border-2 border-indigo-100 text-indigo-600 hover:border-indigo-600 hover:bg-indigo-50 shadow-sm hover:shadow-md'
                                : 'bg-slate-100 text-slate-400 cursor-not-allowed border-2 border-transparent'
                        }`}
                    >
                        <RotateCcw size={20} />
                        Review Answers
                    </button>

                    <button
                        onClick={onRetake}
                        className="flex-1 flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-bold text-lg bg-white border-2 border-emerald-100 text-emerald-600 hover:border-emerald-600 hover:bg-emerald-50 shadow-sm hover:shadow-md transition-all duration-200"
                    >
                        <RefreshCw size={20} />
                        Try Again
                    </button>
                    
                    <button
                        onClick={onHome}
                        className="flex-1 flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-bold text-lg bg-indigo-600 text-white shadow-lg hover:bg-indigo-700 hover:shadow-indigo-500/30 transition-all duration-200 transform hover:-translate-y-1"
                    >
                        <Home size={20} />
                        Back to Dashboard
                    </button>
                </div>
            </div>
        </div>
    );
};
