import React, { useState, useEffect } from 'react';
import { Scales as Scale, MagnifyingGlass as Search, FileText, CheckCircle, Shield } from '@phosphor-icons/react';

const steps = [
    { icon: <Search className="w-7 h-7" />, title: "Reading your complaint...", subtitle: "Understanding the facts" },
    { icon: <Scale className="w-7 h-7" />, title: "Identifying violations...", subtitle: "Preparing the analysis" },
    { icon: <FileText className="w-7 h-7" />, title: "Drafting legal notice...", subtitle: "Preparing your review screen" },
    { icon: <Shield className="w-7 h-7" />, title: "Securing your records...", subtitle: "Finalizing the response" },
    { icon: <CheckCircle className="w-7 h-7" />, title: "Ready!", subtitle: "Your case analysis is complete" },
];

const LoadingOverlay = ({ onComplete }) => {
    const [currentStep, setCurrentStep] = useState(0);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const target = ((currentStep + 1) / steps.length) * 100;
        const progressInterval = setInterval(() => {
            setProgress(prev => Math.min(prev + 1.5, target));
        }, 30);
        const stepTimeout = setTimeout(() => {
            if (currentStep < steps.length - 1) setCurrentStep(currentStep + 1);
            else onComplete();
        }, currentStep === steps.length - 1 ? 1800 : 1200);
        return () => {
            clearInterval(progressInterval);
            clearTimeout(stepTimeout);
        };
    }, [currentStep, onComplete]);

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center" style={{ background: 'rgba(247, 244, 239, 0.95)', backdropFilter: 'blur(8px)' }}>
            <div className="text-center max-w-md mx-auto px-6 animate-scale-in">
                {/* Quill animation */}
                <div className="mb-8 relative">
                    <div className="mx-auto w-20 h-20 rounded-2xl paper-card flex items-center justify-center text-[var(--color-accent)] animate-float paper-shadow-lg">
                        {steps[currentStep].icon}
                    </div>
                    {/* Writing line */}
                    <div className="mt-4 mx-auto w-40 h-[2px] bg-[var(--color-border)] rounded overflow-hidden">
                        <div className="h-full bg-[var(--color-accent)] rounded" style={{ width: `${progress}%`, transition: 'width 0.3s ease' }} />
                    </div>
                </div>

                {/* Step text */}
                <div className="animate-fade-in" key={currentStep}>
                    <h3 className="text-xl font-display font-bold text-[var(--color-ink)] mb-1">{steps[currentStep].title}</h3>
                    <p className="text-sm text-[var(--color-ink-muted)] font-body">{steps[currentStep].subtitle}</p>
                </div>

                {/* Step dots */}
                <div className="flex items-center justify-center gap-2 mt-8">
                    {steps.map((_, i) => (
                        <div
                            key={i}
                            className={`h-2 rounded-full transition-all duration-300 ${i === currentStep ? 'w-6 bg-[var(--color-accent)]' :
                                    i < currentStep ? 'w-2 bg-[var(--color-accent-light)]' :
                                        'w-2 bg-[var(--color-border)]'
                                }`}
                        />
                    ))}
                </div>

                <p className="text-xs text-[var(--color-ink-faint)] font-ui mt-8">
                    Powered by Adhikar.ai Legal Intelligence
                </p>
            </div>
        </div>
    );
};

export default LoadingOverlay;
