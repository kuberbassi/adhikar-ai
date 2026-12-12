import React from 'react';
import { Shield, Lock, Eye, Trash as Trash2, HardDrives as Server, ShareNetwork as Share2, Bell, Globe } from '@phosphor-icons/react';

const PrivacyPolicyPage = () => (
    <div className="py-16 animate-fade-in-up max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-display font-bold text-[var(--color-ink)] mb-2">Privacy Policy</h1>
        <p className="text-sm text-[var(--color-ink-faint)] font-ui mb-10">Last updated: 12 December 2026</p>

        <div className="space-y-8 font-body text-[var(--color-ink-light)] leading-relaxed text-sm">
            <section>
                <h2 className="text-xl font-display font-bold text-[var(--color-ink)] mb-3 flex items-center gap-2">
                    <Shield className="w-5 h-5 text-[var(--color-accent)]" /> Overview
                </h2>
                <p>Adhikar.ai ("the Service") is committed to protecting the privacy of our users. This Privacy Policy explains how we collect, use, store, and safeguard your personal information when you use our AI-powered legal assistance service. This notice describes those practices and your choices.</p>
            </section>

            <section>
                <h2 className="text-xl font-display font-bold text-[var(--color-ink)] mb-3 flex items-center gap-2">
                    <Eye className="w-5 h-5 text-[var(--color-accent)]" /> Information We Collect
                </h2>
                <p className="mb-3">We collect the following categories of information:</p>

                <h3 className="font-display font-bold text-[var(--color-ink)] mt-4 mb-2">a) Information You Provide</h3>
                <ul className="list-disc list-inside space-y-2 ml-2">
                    <li><strong>Personal Details:</strong> Full name, email address, phone number, and residential address | used to populate legal notice drafts.</li>
                    <li><strong>Case Details:</strong> The complaint or issue you describe, including service/product information, date of incident, opponent details, and desired resolution.</li>
                    <li><strong>Evidence Files:</strong> Documents, photographs, or images you upload as supporting evidence. File contents are read in your browser. The analysis and draft requests send the file name and type; image evidence may be embedded when you export a PDF.</li>
                </ul>

                <h3 className="font-display font-bold text-[var(--color-ink)] mt-4 mb-2">b) Information Collected Automatically</h3>
                <ul className="list-disc list-inside space-y-2 ml-2">
                    <li><strong>Case Records:</strong> When Firebase is configured, case descriptions, analyses, drafts, reference numbers, IP addresses and user-agent information may be stored.</li>
                    <li><strong>Activity Logs:</strong> Timestamps and actions (e.g., "Case analysed", "Draft generated") for your case history.</li>
                    <li><strong>Technical Data:</strong> Browser type, device information, and anonymised usage patterns to improve service quality.</li>
                </ul>
            </section>

            <section>
                <h2 className="text-xl font-display font-bold text-[var(--color-ink)] mb-3 flex items-center gap-2">
                    <Lock className="w-5 h-5 text-[var(--color-accent)]" /> How We Use Your Data
                </h2>
                <ul className="list-disc list-inside space-y-2 ml-2">
                    <li><strong>Case Analysis:</strong> When Groq is configured and used, complaint details are sent to Groq for analysis; drafting requests can include the personal details needed for the draft. If Groq is unavailable, the server uses predefined rules or a template.</li>
                    <li><strong>Draft Generation:</strong> Your personal details (name, address, phone, email) are included in the AI prompt to generate personalised legal notice drafts.</li>
                    <li><strong>Case Records:</strong> If Firebase is configured, the server may store case descriptions and analyses, draft text, and provided name, email and phone details.</li>
                    <li><strong>Service Improvement:</strong> If enabled, aggregate visit analytics help us understand site usage. Provider processing is governed by their applicable terms.</li>
                    <li><strong>We do NOT sell, rent, or trade</strong> your personal data to any third party for marketing purposes.</li>
                </ul>
            </section>

            <section>
                <h2 className="text-xl font-display font-bold text-[var(--color-ink)] mb-3 flex items-center gap-2">
                    <Share2 className="w-5 h-5 text-[var(--color-accent)]" /> Third-Party Data Sharing
                </h2>
                <p className="mb-3">Depending on your use and configuration, the following providers may receive information:</p>
                <div className="space-y-3">
                    <div className="paper-card p-4">
                        <p><strong>Groq Inc.</strong> | Your case description and personal details are sent to Groq's servers for AI processing. Provider retention and processing are subject to the applicable Groq terms and settings.</p>
                    </div>
                    <div className="paper-card p-4">
                        <p><strong>Google Firebase Realtime Database</strong> | If configured, Firebase may store case descriptions, analysis, draft content and provided contact details.</p>
                    </div>
                    <div className="paper-card p-4">
                        <p><strong>Vercel</strong> | Hosting and, if you allow it, cookie-free Web Analytics. Vercel may process request information including IP address, device information, page URL and referrer; see its privacy documentation for details.</p>
                    </div>
                </div>
            </section>

            <section>
                <h2 className="text-xl font-display font-bold text-[var(--color-ink)] mb-3 flex items-center gap-2">
                    <Server className="w-5 h-5 text-[var(--color-accent)]" /> Data Security
                </h2>
                <p className="mb-3">We implement the following security measures to protect your data:</p>
                <ul className="list-disc list-inside space-y-2 ml-2">
                    <li>All data transmission is encrypted using <strong>HTTPS/TLS</strong>.</li>
                    <li>Case records are stored in Firebase with <strong>encryption at rest</strong>.</li>
                    <li>Stored case and draft records can contain personal details. The audit API requires an operator-configured bearer token and is disabled if no token is configured.</li>
                    <li>Evidence file contents are processed in the browser; file names and types are included in analysis and draft requests.</li>
                    <li>API keys and credentials are stored as <strong>environment variables</strong> and are never exposed to the client.</li>
                </ul>
            </section>

            <section>
                <h2 className="text-xl font-display font-bold text-[var(--color-ink)] mb-3 flex items-center gap-2">
                    <Trash2 className="w-5 h-5 text-[var(--color-accent)]" /> Data Retention & Deletion
                </h2>
                <p className="mb-3">Case records are stored securely for your legal protection and to maintain an audit trail. Our retention practices are as follows:</p>
                <ul className="list-disc list-inside space-y-2 ml-2">
                    <li><strong>Case Records:</strong> Retained for as long as needed for legal purposes or until you request deletion.</li>
                    <li><strong>AI Processing:</strong> Provider retention depends on the applicable Groq terms and deployment settings.</li>
                    <li><strong>Right to Deletion:</strong> You may request complete deletion of all your case data at any time by emailing <a href="mailto:me@kuberbassi.com" className="text-[var(--color-accent)] hover:underline">me@kuberbassi.com</a>. We will process deletion requests within 30 days.</li>
                </ul>
            </section>

            <section>
                <h2 className="text-xl font-display font-bold text-[var(--color-ink)] mb-3 flex items-center gap-2">
                    <Bell className="w-5 h-5 text-[var(--color-accent)]" /> Your Rights
                </h2>
                <p className="mb-3">Under applicable Indian law, including the Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023, you have the right to:</p>
                <ul className="list-disc list-inside space-y-2 ml-2">
                    <li><strong>Access</strong> the personal data we hold about you.</li>
                    <li><strong>Correct</strong> any inaccurate or incomplete data.</li>
                    <li><strong>Delete</strong> your data ("Right to Erasure").</li>
                    <li><strong>Withdraw consent</strong> for data processing at any time.</li>
                    <li><strong>Grievance redressal</strong> | raise a complaint if you believe your data has been mishandled.</li>
                </ul>
                <p className="mt-3">To exercise any of these rights, contact us at <a href="mailto:me@kuberbassi.com" className="text-[var(--color-accent)] hover:underline">me@kuberbassi.com</a>.</p>
            </section>

            <section>
                <h2 className="text-xl font-display font-bold text-[var(--color-ink)] mb-3 flex items-center gap-2">
                    <Globe className="w-5 h-5 text-[var(--color-accent)]" /> Cookies & Tracking
                </h2>
                <p>The current application does not set a cookie for case analysis. Your analytics choice is stored in localStorage on this device; earlier versions may also have stored a consent preference. Case form state is kept in memory while the page is open. If you allow analytics, Vercel Web Analytics measures visits without cookies. You can change your choice using Privacy choices at the bottom of the site. Hosting providers may also process request logs. Browser settings can clear local storage.</p>
            </section>

            <section>
                <h2 className="text-xl font-display font-bold text-[var(--color-ink)] mb-3">Changes to This Policy</h2>
                <p>We reserve the right to update this Privacy Policy at any time. Changes will be posted on this page with an updated "Last updated" date. We encourage you to review this page periodically. Continued use of the Service after changes are posted constitutes acceptance of the revised policy.</p>
            </section>

            <div className="paper-card-warm p-5">
                <p className="text-xs text-[var(--color-ink-faint)] font-ui">
                    ⚖ This Privacy Policy is governed by the laws of the Republic of India, including the Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023. For questions, concerns, or data deletion requests, contact us at <a href="mailto:me@kuberbassi.com" className="text-[var(--color-accent)] hover:underline">me@kuberbassi.com</a>.
                </p>
            </div>
        </div>
    </div>
);

export default PrivacyPolicyPage;
