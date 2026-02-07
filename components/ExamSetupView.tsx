import React from 'react';
import { ExamLevel, Category } from '../types';
import './ExamSetupView.css';

export interface PreExamConfig {
    level: ExamLevel;
    selectedCategories: Category[];
    itemCount: number;
    language: 'English' | 'Filipino' | 'Both';
    mode: 'EXAM' | 'PRACTICE';
}

interface ExamSetupViewProps {
    config: PreExamConfig;
    onConfigChange: (newConfig: PreExamConfig) => void;
    onStart: () => void;
    onBack: () => void;
}

const ExamSetupView: React.FC<ExamSetupViewProps> = ({ config, onConfigChange, onStart, onBack }) => {

    const toggleCategory = (cat: Category) => {
        const current = config.selectedCategories;
        let updated: Category[];
        if (current.includes(cat)) {
            updated = current.filter(c => c !== cat);
        } else {
            updated = [...current, cat];
        }
        
        // Prevent empty selection
        if (updated.length === 0) return;
        
        onConfigChange({ ...config, selectedCategories: updated });
    };

    return (
        <div className="animate-fade-in setup-container">
            <button className="btn-back" onClick={onBack}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 12H5M12 19l-7-7 7-7"/>
                </svg>
                Back to Dashboard
            </button>
            
            <div className="setup-card">
                <div className="setup-header">
                    <h2 className="setup-title">{config.level} Setup</h2>
                    <p className="setup-subtitle">Configure your perfect practice session</p>
                </div>

                <div className="setup-section">
                    <label className="section-label">SELECT MODE</label>
                    <div className="mode-selection-grid">
                        <div 
                            className={`mode-card ${config.mode === 'EXAM' ? 'selected' : ''}`}
                            onClick={() => onConfigChange({...config, mode: 'EXAM'})}
                        >
                            <div className="mode-icon">🎯</div>
                            <div className="mode-title">Exam Mode</div>
                            <div className="mode-desc">Simulate real exam conditions. Timer enabled. No hints allowed.</div>
                        </div>

                        <div 
                            className={`mode-card ${config.mode === 'PRACTICE' ? 'selected' : ''}`}
                            onClick={() => onConfigChange({...config, mode: 'PRACTICE'})}
                        >
                            <div className="mode-icon">🛡️</div>
                            <div className="mode-title">Practice Mode</div>
                            <div className="mode-desc">Learn as you go. No time limit. Detailed explanations provided.</div>
                        </div>
                    </div>
                </div>

                <div className="setup-section">
                    <label className="section-label">FOCUS AREAS</label>
                    <div className="category-grid">
                        {(['Numerical', 'Verbal', 'Analytical', 'General Info', 'Clerical Ability'] as Category[]).map((cat) => {
                            // Filter valid categories for the level
                            if (config.level === 'Sub-Professional' && cat === 'Analytical') return null;
                            if (config.level === 'Professional' && cat === 'Clerical Ability') return null;
                            
                            const isSelected = config.selectedCategories.includes(cat);
                            return (
                            <div 
                                key={cat}
                                onClick={() => toggleCategory(cat)}
                                className={`category-chip-modern ${isSelected ? 'selected' : ''}`}
                            >
                                {isSelected && <span>✓</span>}
                                {cat}
                            </div>
                            );
                        })}
                    </div>
                </div>

                <div className="setup-section">
                    <label className="section-label">NUMBER OF QUESTIONS</label>
                    <div className="item-count-selector">
                        {[10, 20, 50, 100, 165, 170, 200].filter(count => {
                            if (config.level === 'Sub-Professional' && count === 170) return false;
                            if (config.level === 'Professional' && count === 165) return false;
                            return true;
                        }).map(count => (
                        <button 
                            key={count} 
                            className={`item-btn-modern ${config.itemCount === count ? 'selected' : ''}`}
                            onClick={() => onConfigChange({...config, itemCount: count})}
                        >
                            {count === 170 ? '170 (Prof)' : count === 165 ? '165 (Sub)' : `${count} Items`}
                        </button>
                        ))}
                    </div>
                </div>

                <div className="setup-footer">
                    <button className="btn-start-exam" onClick={onStart}>
                        START SESSION 🚀
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ExamSetupView;
