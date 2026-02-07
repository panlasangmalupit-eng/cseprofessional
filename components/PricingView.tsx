import React from 'react';
import { 
    Check, 
    Crown, 
    Zap, 
    Smartphone, 
    Ban, 
    ArrowLeft,
    ShieldCheck,
    Star
} from 'lucide-react';
import './PricingView.css';

interface PricingViewProps {
    onClose: () => void;
    onContinue: () => void;
    onRestorePurchase: () => void;
    onTerms: () => void;
    onPrivacy: () => void;
    selectedPlan: 'WEEKLY' | 'LIFETIME';
    onSelectPlan: (plan: 'WEEKLY' | 'LIFETIME') => void;
}

const PricingView: React.FC<PricingViewProps> = ({ 
    onClose, 
    onContinue, 
    onRestorePurchase, 
    onTerms, 
    onPrivacy,
    selectedPlan,
    onSelectPlan
}) => {
    return (
        <div className="pricing-overlay animate-fade-in">
            <div className="pricing-card">
                <button 
                    onClick={onClose}
                    className="btn-close-minimal"
                    aria-label="Close"
                >
                    <ArrowLeft size={20} />
                </button>

                <div className="pricing-header">
                    <div className="pricing-icon-ring">
                        <Crown size={32} className="text-yellow-500" />
                    </div>
                    <h1 className="pricing-title">
                        Go Premium
                    </h1>
                    <p className="pricing-subtitle">
                        Unlock your full potential and pass the exam.
                    </p>
                </div>

                <div className="features-grid">
                    <div className="feature-item">
                        <div className="feature-icon-bg"><Check size={16} /></div>
                        <span>2000+ Verified Questions</span>
                    </div>
                    <div className="feature-item">
                        <div className="feature-icon-bg"><Ban size={16} /></div>
                        <span>No Ads. Distraction-free.</span>
                    </div>
                    <div className="feature-item">
                        <div className="feature-icon-bg"><Zap size={16} /></div>
                        <span>Unlimited Practice Exams</span>
                    </div>
                    <div className="feature-item">
                        <div className="feature-icon-bg"><Smartphone size={16} /></div>
                        <span>Offline Mode Supported</span>
                    </div>
                </div>

                <div className="plans-container">
                    {/* Weekly Plan */}
                    <div 
                        className={`plan-card weekly ${selectedPlan === 'WEEKLY' ? 'selected' : ''}`}
                        onClick={() => onSelectPlan('WEEKLY')}
                    >
                        <div className="plan-radio">
                            <div className="radio-circle"></div>
                        </div>
                        <div className="plan-details">
                            <span className="plan-name">Weekly Access</span>
                            <span className="plan-desc">Perfect for quick review</span>
                        </div>
                        <div className="plan-price">
                            <span className="currency">₱</span>100
                            <span className="period">/wk</span>
                        </div>
                    </div>

                    {/* Lifetime Plan */}
                    <div 
                        className={`plan-card lifetime ${selectedPlan === 'LIFETIME' ? 'selected' : ''}`}
                        onClick={() => onSelectPlan('LIFETIME')}
                    >
                        <div className="best-value-tag">
                            <Star size={12} fill="currentColor" /> BEST VALUE
                        </div>
                        <div className="plan-radio">
                            <div className="radio-circle"></div>
                        </div>
                        <div className="plan-details">
                            <span className="plan-name">Lifetime Access</span>
                            <span className="plan-desc">One-time payment. Forever.</span>
                        </div>
                        <div className="plan-price-group">
                            <div className="plan-original">₱599</div>
                            <div className="plan-price">
                                <span className="currency">₱</span>350
                            </div>
                        </div>
                    </div>
                </div>

                <div className="pricing-actions">
                    <div className="trial-text">
                        <ShieldCheck size={16} className="text-green-500" />
                        <span>100% Secure Manual GCash Transfer</span>
                    </div>

                    <button 
                        className="btn-continue-large" 
                        onClick={onContinue}
                    >
                        Continue to Payment
                    </button>
                    
                    <p className="cancel-text">Manual verification usually takes 1-2 hours.</p>
                </div>



                <div className="pricing-footer">
                    <button onClick={onRestorePurchase}>Restore purchase</button>
                    <span className="divider">•</span>
                    <button onClick={onTerms}>Terms</button>
                    <span className="divider">•</span>
                    <button onClick={onPrivacy}>Privacy</button>
                </div>
            </div>
        </div>
    );
};

export default PricingView;
