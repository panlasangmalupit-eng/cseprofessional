import React, { useState, useMemo } from 'react';
import { Question } from '../types';
import './BookmarksView.css';

interface BookmarksViewProps {
  bookmarks: Set<string>;
  allQuestions: Question[];
  onRemoveBookmark: (id: string) => void;
  onBack: () => void;
}

const BookmarksView: React.FC<BookmarksViewProps> = ({ bookmarks, allQuestions, onRemoveBookmark, onBack }) => {
  const [filter, setFilter] = useState<string>('All');

  const bookmarkedQuestions = useMemo(() => {
    return allQuestions.filter(q => bookmarks.has(q.id));
  }, [bookmarks, allQuestions]);

  const filteredQuestions = useMemo(() => {
    if (filter === 'All') return bookmarkedQuestions;
    return bookmarkedQuestions.filter(q => q.category === filter);
  }, [bookmarkedQuestions, filter]);

  const categories = ['All', 'Numerical', 'Verbal', 'Analytical', 'General Info', 'Clerical Ability'];

  return (
    <div className="bookmarks-view animate-fade-in">
      <header className="dashboard-header">
        <div>
            <h1>Bookmarked Questions</h1>
            <p>Review your saved questions.</p>
        </div>
        <button className="btn btn-outline" onClick={onBack}>
            Back to Dashboard
        </button>
      </header>

      {bookmarkedQuestions.length === 0 ? (
        <div className="empty-state">
            <div className="empty-icon" style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔖</div>
            <h3>No bookmarks yet</h3>
            <p>Flag questions during exams to review them here.</p>
        </div>
      ) : (
        <>
            <div className="category-filters">
                {categories.map(cat => (
                    <button
                        key={cat}
                        className={`btn ${filter === cat ? 'btn-primary' : 'btn-outline'}`}
                        onClick={() => setFilter(cat)}
                        style={{ whiteSpace: 'nowrap' }}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="bookmarks-grid">
                {filteredQuestions.map((q, idx) => (
                    <div key={q.id} className="card bookmark-card">
                        <div className="card-header">
                            <span className="category-badge-modern">{q.category}</span>
                            <button 
                                className="btn-remove-bookmark"
                                onClick={() => onRemoveBookmark(q.id)}
                                title="Remove Bookmark"
                            >
                                <span className="icon">✕</span> Remove
                            </button>
                        </div>
                        <div className="question-text">
                            {q.question}
                        </div>
                        <div className="options-list">
                            {q.options.map((opt, optIdx) => (
                                <div 
                                    key={optIdx} 
                                    className={`option-item ${optIdx === q.correctAnswer ? 'correct' : ''}`}
                                >
                                    <span className="option-marker">{String.fromCharCode(65 + optIdx)}</span>
                                    <span className="option-content">{opt}</span>
                                    {optIdx === q.correctAnswer && <span className="check-mark">✓</span>}
                                </div>
                            ))}
                        </div>
                        <div className="explanation-box">
                            <div className="explanation-header">
                                <span className="explanation-icon">💡</span>
                                <span className="explanation-title">Explanation</span>
                            </div>
                            <div className="explanation-content">
                                {q.explanation.split('\n').map((line, i) => (
                                    <p key={i} className="explanation-paragraph">
                                        {line}
                                    </p>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </>
      )}
    </div>
  );
};

export default BookmarksView;
