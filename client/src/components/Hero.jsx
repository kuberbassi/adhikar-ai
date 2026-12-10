import React from 'react';
import { Link } from 'react-router-dom';
import { totalActs, totalSections } from '../data/legalDatabase';
import {
  ArrowRight, BookOpen, Check, CheckCircle as CheckCircle2, Clock as Clock3, FileText,
  Bank as Landmark, LockKey as LockKeyhole, Scales as Scale, GameController as Gamepad2
} from '@phosphor-icons/react';

const capabilities = [
  { icon: <Scale className="w-5 h-5" aria-hidden="true" />, title: 'Case analysis', desc: 'Suggests a possible legal issue and provisions for your review.', link: '/legal-database' },
  { icon: <FileText className="w-5 h-5" aria-hidden="true" />, title: 'Notice drafting', desc: 'Creates a structured legal notice you can review, edit, and export.', link: '/how-it-works' },
  { icon: <Gamepad2 className="w-5 h-5" aria-hidden="true" />, title: 'Digital rights', desc: 'Check copyright, game asset licensing, music sync, fair dealing, and creator contracts.', link: '/digital-rights' },
  { icon: <LockKeyhole className="w-5 h-5" aria-hidden="true" />, title: 'Evidence references', desc: 'Add an evidence reference and review the draft before export.', link: '/how-it-works' },
];

const steps = [
  ['01', 'Tell us what happened', 'Describe the issue in your own words.'],
  ['02', 'Review the legal analysis', 'Review suggested laws, sections, and next steps with a professional.'],
  ['03', 'Download your notice', 'Edit the draft and export a professionally formatted PDF.'],
];

const Hero = ({ onStart }) => (
  <div className="home-page">
    <section className="hero-premium">
      <div className="hero-copy">
        <p className="micro-label animate-fade-in-up">Indian legal information</p>
        <h1 className="hero-title animate-fade-in-up delay-100">Understand your issue.<span>Plan your next step.</span></h1>
        <p className="hero-lede animate-fade-in-up delay-200">
          Describe what happened, explore relevant laws and prepare a notice for review.
        </p>
        <div className="hero-actions animate-fade-in-up delay-300">
          <button onClick={onStart} className="btn-primary btn-large group">Start an analysis <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" /></button>
          <Link to="/legal-database" className="btn-quiet"><BookOpen className="w-4 h-4" /> Browse the law</Link>
        </div>
        <div className="hero-assurance animate-fade-in-up delay-400">
          <span><Check className="w-4 h-4" /> Free to start</span>
          <span><Check className="w-4 h-4" /> Plain language</span>
          <span><Check className="w-4 h-4" /> Editable output</span>
        </div>
      </div>

      <div className="hero-visual animate-fade-in-up delay-200">
        <div className="case-preview">
          <div className="case-preview-top">
            <div><p className="micro-label">Example analysis</p><h2>Security deposit dispute</h2></div>
            <span className="status-live"><span /> For illustration</span>
          </div>
          <div className="case-question">“My landlord has not returned my deposit despite repeated requests…”</div>
          <div className="case-match">
            <div className="match-icon"><Landmark className="w-5 h-5" /></div>
            <div className="min-w-0"><p className="micro-label">Possible legal issues</p><h3>Contract and consumer law</h3><p>The applicable law depends on the facts.</p></div>
            <span className="confidence-pill">Example</span>
          </div>
          <div className="case-progress">
            <div className="progress-heading"><span>Notice preparation</span><span>3 of 3</span></div>
            <div className="progress-track"><span /></div>
          </div>
          <div className="case-ready"><CheckCircle2 className="w-5 h-5" /><div><strong>Ready for review</strong><span>Check the details with a legal professional</span></div></div>
        </div>
      </div>
    </section>

    <section className="trust-strip" aria-label="Platform statistics">
      <div><strong>{totalActs}</strong><span>Reference entries</span></div>
      <div><strong>{totalSections}</strong><span>Reference sections</span></div>
      <div><strong>Review</strong><span>Before taking action</span></div>
      <div><strong>₹0</strong><span>To analyze your case</span></div>
    </section>

    <section className="section-block">
      <div className="section-heading">
        <span className="micro-label">What you can do</span>
        <h2>Tools for your next step</h2>
        <p>Practical tools that help you understand, document, and communicate your claim.</p>
      </div>
      <div className="capability-grid">
        {capabilities.map(({ icon, title, desc, link }, index) => (
          <article className="capability-card" key={title}>
            <div className="capability-number">0{index + 1}</div>
            <div className="capability-icon">{icon}</div>
            <h3>{title}</h3><p>{desc}</p>
            <Link to={link || (index === 0 ? '/legal-database' : '/how-it-works')}>Explore <ArrowRight className="w-3.5 h-3.5" /></Link>
          </article>
        ))}
      </div>
    </section>

    <section className="process-panel">
      <div className="process-intro">
        <span className="micro-label">How it works</span>
        <h2>From your story to a draft</h2>
        <p>Analysis uses AI when available and server-side keyword rules as a fallback. Both can be wrong; review the result with a qualified legal professional.</p>
        <div className="process-note"><Clock3 className="w-5 h-5" /><span><strong>Take your time</strong>Describe the issue and review the result at your own pace.</span></div>
      </div>
      <div className="process-steps">
        {steps.map(([number, title, desc]) => <div className="process-step" key={number}><span>{number}</span><div><h3>{title}</h3><p>{desc}</p></div></div>)}
        <button onClick={onStart} className="btn-primary btn-large group">Start an analysis <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" /></button>
      </div>
    </section>

    <section className="final-cta">
      <div><span className="micro-label">Get started</span><h2>Start with what happened</h2></div>
      <button onClick={onStart} className="btn-light group">Start an analysis <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" /></button>
    </section>
  </div>
);

export default Hero;
