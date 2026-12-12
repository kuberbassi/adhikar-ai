import React from 'react';
import { FileText as FileCheck, BookOpen, PaperPlaneTilt as Send, Shield, Scales as Scale, Lightning as Zap } from '@phosphor-icons/react';

const HowItWorksPage = () => (
    <div className="py-16 animate-fade-in-up">
        <div className="text-center mb-16">
            <h1 className="text-3xl md:text-5xl font-display font-bold text-[var(--color-ink)] mb-4">How Adhikar.ai Works</h1>
            <p className="text-[var(--color-ink-muted)] max-w-2xl mx-auto font-body">
                From a description to a draft you can review with a qualified legal professional.
            </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-8">
            {[
                { step: "01", icon: <FileCheck className="w-7 h-7 text-[var(--color-accent)]" />, title: "Describe Your Issue", desc: "Tell us what happened in plain language. No legal jargon needed. Simply explain the situation | what went wrong, who is responsible, and what you want resolved. Optionally upload evidence like receipts, photos, or contracts." },
                { step: "02", icon: <BookOpen className="w-7 h-7 text-[var(--color-amber)]" />, title: "AI Analyzes Your Case", desc: "The server tries Groq-powered analysis and falls back to predefined keyword rules if it is unavailable. Results suggest a possible issue and provision; neither path independently verifies legal conclusions." },
                { step: "03", icon: <Send className="w-7 h-7 text-[var(--color-green)]" />, title: "Receive Your Legal Notice", desc: "The server generates a draft using AI or a template. Review and edit it, then export a PDF in your browser. Ask a qualified professional to check the facts, citations and any deadlines before use." },
            ].map((item, i) => (
                <div key={i} className="paper-card p-8 flex flex-col md:flex-row gap-6 items-start">
                    <div className="flex-shrink-0">
                        <div className="w-16 h-16 rounded-2xl paper-card-warm flex items-center justify-center paper-shadow">
                            {item.icon}
                        </div>
                    </div>
                    <div>
                        <span className="text-xs font-ui font-bold text-[var(--color-accent)] tracking-widest uppercase">Step {item.step}</span>
                        <h3 className="text-xl font-display font-bold text-[var(--color-ink)] mt-1 mb-2">{item.title}</h3>
                        <p className="text-sm text-[var(--color-ink-light)] leading-relaxed font-body">{item.desc}</p>
                    </div>
                </div>
            ))}
        </div>

        <div className="max-w-3xl mx-auto mt-16 paper-card p-8">
            <h3 className="text-xl font-display font-bold text-[var(--color-ink)] mb-6 text-center">What Makes Us Different</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { icon: <Zap className="w-5 h-5 text-[var(--color-amber)]" />, title: "Two paths", desc: "AI and keyword-based fallback" },
                    { icon: <Shield className="w-5 h-5 text-[var(--color-green)]" />, title: "PDF export", desc: "PDF export runs in your browser" },
                    { icon: <Scale className="w-5 h-5 text-[var(--color-accent)]" />, title: "Review", desc: "Citations require independent review" },
                ].map((item, i) => (
                    <div key={i} className="text-center">
                        <div className="mx-auto mb-3 w-10 h-10 rounded-xl bg-[var(--color-parchment)] border border-[var(--color-border)] flex items-center justify-center">{item.icon}</div>
                        <h4 className="font-display font-bold text-[var(--color-ink)] text-sm mb-1">{item.title}</h4>
                        <p className="text-xs text-[var(--color-ink-muted)] font-body">{item.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

export default HowItWorksPage;
