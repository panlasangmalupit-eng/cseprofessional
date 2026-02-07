import React from 'react';
import { Question, ExamLevel } from '../types';
import './QuizView.css';

interface QuizViewProps {
  quiz: {
    questions: Question[];
    currentIndex: number;
    userAnswers: number[];
    timeLeft: number;
    hasAnsweredCurrent: boolean;
    level: ExamLevel;
    mode: 'EXAM' | 'PRACTICE' | 'REVIEW';
  };
  onAnswer: (index: number) => void;
  onNext: () => void;
  onBack: () => void;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
}

const QuizView: React.FC<QuizViewProps> = ({ quiz, onAnswer, onNext, onBack, isBookmarked, onToggleBookmark }) => {
  const currentQuestion = quiz.questions[quiz.currentIndex];
  const progressPercent = ((quiz.currentIndex + 1) / quiz.questions.length) * 100;
  
  // Format time for display
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="animate-fade-in quiz-container">
      {/* Header Section */}
      <div className="quiz-header">
        <div style={{ flex: 1 }}>
          <span className="quiz-progress-text">
            QUESTION {quiz.currentIndex + 1} OF {quiz.questions.length}
          </span>
          <div className="quiz-progress-track">
            <div 
              className="quiz-progress-fill" 
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
          {quiz.mode === 'EXAM' && (
            <div className={`timer-badge ${quiz.timeLeft < 60 ? 'danger' : ''}`}>
              <span>⏱</span>
              {formatTime(quiz.timeLeft)}
            </div>
          )}
          
          {quiz.mode === 'PRACTICE' && (
            <div className="practice-badge">
              Practice Mode
            </div>
          )}

          {quiz.mode === 'REVIEW' && (
            <div className="practice-badge" style={{background: 'var(--brand-50)', color: 'var(--brand-600)', borderColor: 'var(--brand-200)'}}>
              Review Mode
            </div>
          )}
          
          <span className="category-badge-modern">
            {currentQuestion.category}
          </span>

          <button 
            className={`bookmark-btn ${isBookmarked ? 'active' : ''}`}
            onClick={onToggleBookmark}
            title={isBookmarked ? "Remove Bookmark" : "Bookmark Question"}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill={isBookmarked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
            </svg>
          </button>
        </div>
      </div>

      {/* Question Card */}
      <div className="question-card">
        {currentQuestion.imageUrl && (
          <div className="question-image-container">
            <img 
              src={currentQuestion.imageUrl} 
              alt="Question Illustration" 
              className="question-image"
              loading="lazy"
            />
          </div>
        )}
        <div className="question-text">
          {currentQuestion.question}
        </div>

        <div className="options-list">
          {currentQuestion.options.map((opt, idx) => {
            const isSelected = quiz.userAnswers[quiz.currentIndex] === idx;
            let optionClass = 'option-item-modern';
            
            if (isSelected) {
              optionClass += ' selected';
            }

            // Show correct/wrong state in PRACTICE mode after answering or in REVIEW mode
            if ((quiz.hasAnsweredCurrent && quiz.mode === 'PRACTICE') || quiz.mode === 'REVIEW') {
              if (idx === currentQuestion.correctAnswer) {
                optionClass += ' state-correct';
              } else if (isSelected) {
                optionClass += ' state-wrong';
              }
            }
            
            return (
              <div 
                key={idx} 
                onClick={() => quiz.mode !== 'REVIEW' && onAnswer(idx)}
                style={quiz.mode === 'REVIEW' ? { cursor: 'default' } : {}}
                className={optionClass}
              >
                <div className="option-letter">
                  {String.fromCharCode(65 + idx)}
                </div>
                <div className="option-content">
                  {opt}
                </div>
              </div>
            );
          })}
        </div>

        {/* Explanation (Practice/Review Mode) */}
        {((quiz.hasAnsweredCurrent && quiz.mode === 'PRACTICE') || quiz.mode === 'REVIEW') && (
          <div className="explanation-box">
            <div className="explanation-header">
              <span className="explanation-icon">💡</span>
              <span className="explanation-title">Explanation</span>
            </div>
            <div className="explanation-content">
              {currentQuestion.explanation.split('\n').map((line, i) => (
                <p key={i} className="explanation-paragraph">
                  {line}
                </p>
              ))}
            </div>
          </div>
        )}

        {/* Footer Buttons */}
        <div className="quiz-footer-modern">
          <button 
            className="btn-quiz-modern btn-prev"
            onClick={onBack}
          >
            {quiz.currentIndex === 0 ? 'Exit Exam' : '← Previous'}
          </button>

          <button 
            className="btn-quiz-modern btn-next"
            onClick={onNext}
            disabled={!quiz.hasAnsweredCurrent && quiz.mode !== 'REVIEW'}
            title={!quiz.hasAnsweredCurrent && quiz.mode !== 'REVIEW' ? "Please answer the question first" : ""}
          >
            {quiz.currentIndex === quiz.questions.length - 1 ? (
               <>Finish {quiz.mode === 'REVIEW' ? 'Review' : 'Exam'} <span style={{fontSize: '1.2em'}}>🏁</span></>
            ) : (
               <>Next Question →</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuizView;
