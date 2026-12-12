import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from '@phosphor-icons/react';
const steps = [
  ['01', 'Describe what happened', 'Explain the situation in your own words. You can add a reference to supporting evidence.'],
  ['02', 'Explore the analysis', 'The server uses AI when available and keyword rules as a fallback. Both suggest possible issues and provisions; neither verifies legal conclusions.'],
  ['03', 'Review your draft', 'Review and edit the generated draft, then export a PDF in your browser. Ask a qualified professional to check the facts, citations and deadlines.'],
];
export default function HowItWorksPage() {
  return <div className="editorial-page">
    <header className="editorial-heading"><p className="editorial-kicker">The process</p><h1>From your story<br />to a draft.</h1><p>Three steps to organise an issue and prepare for a conversation with a legal professional.</p></header>
    <div className="editorial-steps">{steps.map(([number, title, desc]) => <article key={number}><span>{number}</span><div><h2>{title}</h2><p>{desc}</p></div></article>)}</div>
    <div className="editorial-note"><strong>Review before you act</strong><p>AI and rule-based results can be inaccurate. This service provides legal information, not legal advice.</p><Link to="/upload">Start an analysis <ArrowRight size={16} /></Link></div>
  </div>;
}
