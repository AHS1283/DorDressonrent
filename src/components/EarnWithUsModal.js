// src/components/EarnWithUsModal.js
import React, { useEffect } from 'react';
import './EarnWithUsModal.css'; // Import its dedicated styles
import { Shirt, Sparkles, Crown, X, ChevronRight } from 'lucide-react';

const EarnWithUsModal = ({ showEarnModal, setShowEarnModal, theme }) => {
    // Close on Escape (hooks must run before the early return below)
    useEffect(() => {
        if (!showEarnModal) return undefined;
        const onKeyDown = (e) => {
            if (e.key === 'Escape') setShowEarnModal(false);
        };
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
    }, [showEarnModal, setShowEarnModal]);

    // Return null if the modal should not be visible
    if (!showEarnModal) {
        return null;
    }

    // If 'light', this will be 'light-theme'. If 'dark', 'dark-theme'.
    const themeClass = `${theme}-theme`;

    return (
        // Theme class on the outer overlay so CSS variables are inherited
        <div className={`modal7-overlay animate-fade-in ${themeClass}`} onClick={() => setShowEarnModal(false)}>
            <div
                className="modal7-content earn-modal7-content animate-pop-in"
                role="dialog"
                aria-modal="true"
                aria-labelledby="earn-modal-title"
                aria-describedby="earn-modal-desc"
                onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the modal
            >
                <button
                    type="button"
                    className="modal7-close-buttons"
                    onClick={() => setShowEarnModal(false)}
                    aria-label="Close Earn with Us dialog"
                >
                    <X size={18} aria-hidden="true" />
                </button>

                <h2 id="earn-modal-title" className="modal7-title">Earn with DOR: Our 3-Step Program</h2>
                <p id="earn-modal-desc" className="modal7-description">
                    Give your unused outfits a new life and earn store credit to refresh your wardrobe!
                </p>

                <div className="earn-steps-container">
                    {/* Step 1: Give Your Outfit */}
                    <div className="earn-step">
                        <div className="step-icon-wrapper">
                            <Shirt size={32} className="step-icon" aria-hidden="true" />
                        </div>
                        <h3 className="step-title">1. Give Your Outfit</h3>
                        <p className="step-description">Drop off your gently used ethnic wear (lehengas, sherwanis, blazers, gowns) at any of our stores.</p>
                    </div>

                    {/* Separator for desktop view */}
                    <div className="step-separator-desktop" aria-hidden="true">
                        <ChevronRight size={30} className="separator-icon" />
                    </div>

                    {/* Step 2: Get Credit Note */}
                    <div className="earn-step">
                        <div className="step-icon-wrapper">
                            <Sparkles size={32} className="step-icon" aria-hidden="true" />
                        </div>
                        <h3 className="step-title">2. Get A Credit Note</h3>
                        <p className="step-description">Our experts will evaluate your outfit and instantly provide a credit note based on its value.</p>
                    </div>

                    {/* Separator for desktop view */}
                    <div className="step-separator-desktop" aria-hidden="true">
                        <ChevronRight size={30} className="separator-icon" />
                    </div>

                    {/* Step 3: Use It With Our Stores */}
                    <div className="earn-step">
                        <div className="step-icon-wrapper">
                            <Crown size={32} className="step-icon" aria-hidden="true" />
                        </div>
                        <h3 className="step-title">3. Redeem In-Store</h3>
                        <p className="step-description">Use your credit note to rent any outfit from our exclusive DOR collection</p>
                    </div>
                </div>

                <button
                    type="button"
                    className="btn btn-primary mt-6 w-full"
                    onClick={() => {
                        setShowEarnModal(false);

                        const phone = '918698797007'; // your WhatsApp number
                        const message = encodeURIComponent(
                            'Hi DOR Team, I want to participate in the Wardrobe Credit Program and give my outfits.'
                        );

                        window.open(`https://wa.me/${phone}?text=${message}`, '_blank', 'noopener,noreferrer');
                    }}
                >
                    Understood, Let's Connect!
                </button>
            </div>
        </div>
    );
};

export default EarnWithUsModal;