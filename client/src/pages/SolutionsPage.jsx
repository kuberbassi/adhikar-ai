import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Scales, GameController, FileText, Books, Paperclip, FilePdf } from '@phosphor-icons/react';

const tools = [
  { icon: Scales, title: 'Understand an issue', desc: 'Describe what happened and explore possible legal issues and provisions. Results need independent review.', to: '/upload', action: 'Start an analysis' },
  { icon: GameController, title: 'Explore digital rights', desc: 'Consider copyright, game assets, music licensing and creator contracts, and prepare a draft for review.', to: '/digital-rights', action: 'Explore digital rights' },
  { icon: FileText, title: 'Draft a notice', desc: 'Prepare an editable legal notice and ask a qualified professional to check it before use.', to: '/upload', action: 'Start a draft' },
  { icon: Books, title: 'Browse the law', desc: 'Search summaries across Indian laws and follow the provided links to authoritative sources.', to: '/legal-database', action: 'Browse the reference' },
  { icon: Paperclip, title: 'Add evidence references', desc: 'Add a reference to supporting material and include supported images in your exported PDF. Server storage depends on configuration.', to: '/upload', action: 'Describe an issue' },
  { icon: FilePdf, title: 'Export a PDF', desc: 'Review and edit a notice, then download a PDF in your browser.', to: '/upload', action: 'Prepare a notice' },
];
export default function SolutionsPage() {
  return <div className="editorial-page">
    <header className="editorial-heading"><p className="editorial-kicker">What you can do</p><h1>Tools for your next step.</h1><p>Explore legal information, prepare a draft and review your options with a qualified professional.</p></header>
    <div className="editorial-list">{tools.map(({ icon: Icon, title, desc, to, action }, index) => <article className="editorial-item" key={title}><span className="editorial-index">{String(index + 1).padStart(2, '0')}</span><div className="editorial-item-content">{React.createElement(Icon, { size: 24, 'aria-hidden': true })}<h2>{title}</h2><p>{desc}</p><Link to={to}>{action}<ArrowRight size={16} /></Link></div></article>)}</div>
    <div className="editorial-note"><strong>A starting point, not legal advice</strong><p>AI and rule-based suggestions can be wrong. Verify the facts and provisions before taking action.</p><Link to="/how-it-works">See how it works <ArrowRight size={16} /></Link></div>
  </div>;
}
