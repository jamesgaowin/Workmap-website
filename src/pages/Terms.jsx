import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

const EFFECTIVE_DATE = 'November 13, 2026';
const CANONICAL_URL = 'https://www.aim.link/terms';

const Terms = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // Override global `section { padding: 6rem 0 }` so legal copy stays continuous.
    const sectionStyle = {
        padding: 0,
        margin: '0 0 1.15rem',
        lineHeight: 1.55,
        color: 'var(--color-text-muted)'
    };

    const headingStyle = {
        fontSize: '1.15rem',
        fontWeight: 700,
        margin: '0 0 0.35rem',
        color: 'var(--color-text)',
        lineHeight: 1.3
    };

    const subHeadingStyle = {
        fontSize: '1rem',
        fontWeight: 600,
        margin: '0.7rem 0 0.25rem',
        color: 'var(--color-text)',
        lineHeight: 1.35
    };

    const paraStyle = {
        margin: '0.35rem 0 0'
    };

    const listStyle = {
        paddingLeft: '1.25rem',
        margin: '0.35rem 0 0',
        listStyleType: 'disc',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.2rem'
    };

    return (
        <div style={{ paddingTop: '6.5rem', paddingBottom: '3rem', minHeight: '100vh', background: 'var(--color-bg)' }}>
            <div className="container" style={{ maxWidth: '900px' }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 800, marginBottom: '0.5rem', textAlign: 'center', lineHeight: 1.15 }}>
                        Terms of <span className="text-gradient">Service</span>
                    </h1>
                    <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', marginBottom: '0.25rem', fontSize: '0.95rem' }}>
                        Effective Date: {EFFECTIVE_DATE}
                    </p>
                    <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', marginBottom: '1.5rem', fontSize: '0.85rem' }}>
                        Canonical URL: <a href={CANONICAL_URL} style={{ color: 'var(--color-primary)' }}>{CANONICAL_URL}</a>
                    </p>

                    <div className="glass" style={{ padding: 'clamp(1.25rem, 3vw, 2rem)', borderRadius: '1.25rem', border: '1px solid var(--glass-border)' }}>

                        <div style={{ background: 'rgba(99,102,241,0.05)', padding: '0.9rem 1rem', borderRadius: '0.75rem', marginBottom: '1.25rem', borderLeft: '3px solid var(--color-primary)' }}>
                            <p style={{ fontSize: '0.92rem', color: 'var(--color-text)', margin: 0, fontStyle: 'italic', lineHeight: 1.5 }}>
                                <strong>Summary:</strong> These Terms govern the Adaven product family —
                                <strong> aim.link Workmap</strong>, <strong>Portalflow</strong>, <strong>Vouchap</strong>, and <strong>Wholestore</strong>.
                                You own your content; AI/OCR outputs must be verified; paid plans are billed as disclosed; Manitoba law applies.
                            </p>
                        </div>

                        <section style={sectionStyle}>
                            <h2 style={headingStyle}>1. Acceptance</h2>
                            <p style={paraStyle}>
                                By accessing or using any Service provided by <strong>Adaven Consulting Inc.</strong> (“Adaven,” “we,” “us”), including websites, web apps, mobile apps, and APIs
                                for <strong>aim.link Workmap</strong>, <strong>Portalflow</strong>, <strong>Vouchap</strong>, and <strong>Wholestore</strong> (collectively, the “Services”),
                                you agree to these Terms of Service (“Terms”) and our <a href="/privacy" style={{ color: 'var(--color-primary)' }}>Privacy Policy</a>.
                                If you use a Service on behalf of an organization, you represent that you have authority to bind that organization.
                            </p>
                        </section>

                        <section style={sectionStyle}>
                            <h2 style={headingStyle}>2. The Services</h2>
                            <ul style={listStyle}>
                                <li><strong>aim.link Workmap:</strong> Task-first project management — projects, tasks, work maps, timelines, comments, files, roles, and collaboration.</li>
                                <li><strong>Portalflow:</strong> Firm workspace for client services, Secure Portal invites, document requests, and shared tax-filing / service workflows.</li>
                                <li><strong>Vouchap:</strong> Bookkeeping tools for capturing receipts and income, OCR/AI extraction, categories, and expense tracking.</li>
                                <li><strong>Wholestore:</strong> Wholesale vendor–dealer tools for catalogs, orders, and marketing assets.</li>
                            </ul>
                            <p style={paraStyle}>
                                Features may differ by product, plan, and platform (web vs mobile). We may change or discontinue features with reasonable notice where practicable.
                                The Services are tools to assist your work; they are <strong>not</strong> a substitute for professional legal, accounting, tax, or financial advice.
                            </p>
                        </section>

                        <section style={sectionStyle}>
                            <h2 style={headingStyle}>3. Accounts</h2>
                            <h3 style={subHeadingStyle}>3.1 Eligibility</h3>
                            <p style={paraStyle}>You must be at least 18 years old (or the age of majority in your jurisdiction) and able to form a binding contract. Automated “bot” registration is not permitted.</p>
                            <h3 style={subHeadingStyle}>3.2 Security</h3>
                            <p style={paraStyle}>You are responsible for safeguarding credentials and for activity under your account. Notify us promptly of unauthorized use. Adaven is not liable for losses caused by your failure to secure your account.</p>
                            <h3 style={subHeadingStyle}>3.3 Spaces & invitations</h3>
                            <p style={paraStyle}>
                                Many products use workspaces or spaces with roles and invites. You are responsible for inviting only authorized people and for content shared within those spaces.
                                Organization administrators are responsible for managing membership and access policies for their space.
                            </p>
                        </section>

                        <section style={sectionStyle}>
                            <h2 style={headingStyle}>4. Customer Content & License</h2>
                            <h3 style={subHeadingStyle}>4.1 Ownership</h3>
                            <p style={paraStyle}>
                                You retain ownership of content you upload or create (“Customer Content”), including projects, tasks, maps, receipts, documents, catalogs, and messages.
                                Adaven claims no ownership of Customer Content.
                            </p>
                            <h3 style={subHeadingStyle}>4.2 License to Adaven</h3>
                            <p style={paraStyle}>
                                You grant Adaven a worldwide, non-exclusive, royalty-free license to host, copy, process, transmit, and display Customer Content solely as needed to provide, maintain, secure, and improve the Services
                                (including sharing with users you authorize).
                            </p>
                            <h3 style={subHeadingStyle}>4.3 Our IP</h3>
                            <p style={paraStyle}>
                                Adaven and its licensors retain all rights in the Services software, branding, UI, documentation, and aggregated or anonymized usage data that does not identify you or your confidential content.
                            </p>
                        </section>

                        <section style={sectionStyle}>
                            <h2 style={headingStyle}>5. AI, OCR & Verification</h2>
                            <p style={paraStyle}>
                                Certain features use AI or OCR (e.g. receipt extraction, document parsing, smart insights). Outputs may be inaccurate, incomplete, or “hallucinated.”
                            </p>
                            <p style={paraStyle}>
                                <strong>You are the final decision-maker.</strong> You must review and verify AI/OCR outputs before relying on them for tax, accounting, financial reporting, project decisions, commercial orders, or other critical use.
                                Adaven is not liable for losses arising from unverified AI/OCR results.
                            </p>
                        </section>

                        <section style={sectionStyle}>
                            <h2 style={headingStyle}>6. Acceptable Use</h2>
                            <p style={paraStyle}>You agree not to:</p>
                            <ul style={listStyle}>
                                <li>Use the Services for illegal purposes or in violation of applicable law.</li>
                                <li>Upload malware, infringing content, or content that violates others’ privacy or publicity rights.</li>
                                <li>Attempt to disrupt, probe, or compromise security or integrity of the Services.</li>
                                <li>Reverse engineer or extract source code except where prohibited restrictions are not allowed by law.</li>
                                <li>Scrape the Services or use outputs to train competing machine-learning models.</li>
                                <li>Share credentials improperly or circumvent access controls, invitations, or billing limits.</li>
                            </ul>
                        </section>

                        <section style={sectionStyle}>
                            <h2 style={headingStyle}>7. Subscriptions & Fees</h2>
                            <p style={paraStyle}>
                                Some features are free; others require a paid subscription. Fees, billing intervals, and plan limits are disclosed at purchase.
                                Fees are exclusive of applicable taxes (including GST/HST/PST where required); you are responsible for taxes unless we state otherwise.
                                Except where required by law or stated at purchase, fees are non-refundable.
                            </p>
                        </section>

                        <section style={sectionStyle}>
                            <h2 style={headingStyle}>8. Termination & Export</h2>
                            <h3 style={subHeadingStyle}>8.1 Termination for cause</h3>
                            <p style={paraStyle}>We may suspend or terminate access immediately for material breach (e.g. fraud, abuse, security violations).</p>
                            <h3 style={subHeadingStyle}>8.2 Termination for convenience</h3>
                            <p style={paraStyle}>If we discontinue a Service or terminate for reasons other than your breach, we will use reasonable efforts to give at least <strong>30 days’ prior notice</strong> where practicable.</p>
                            <h3 style={subHeadingStyle}>8.3 Data export</h3>
                            <p style={paraStyle}>
                                Upon cancellation or termination (other than for security breach), we will provide a reasonable window (minimum <strong>30 days</strong> where technically feasible)
                                for you to export Customer Content in available formats (e.g. JSON, CSV, PDF, or original files).
                            </p>
                        </section>

                        <section style={sectionStyle}>
                            <h2 style={headingStyle}>9. Disclaimer & Liability</h2>
                            <p style={paraStyle}>
                                <strong>AS IS:</strong> The Services are provided “AS IS” and “AS AVAILABLE.” We do not warrant uninterrupted or error-free operation or that the Services will meet your specific requirements.
                            </p>
                            <p style={paraStyle}>
                                To the maximum extent permitted by law, Adaven is not liable for indirect, incidental, special, consequential, or punitive damages (including lost profits, data, or goodwill).
                                Adaven’s total aggregate liability arising from or related to these Terms or the Services is limited to the greater of <strong>$100 CAD</strong> or the <strong>total fees you paid to Adaven for the applicable Service in the 6 months</strong> before the claim arose.
                            </p>
                        </section>

                        <section style={sectionStyle}>
                            <h2 style={headingStyle}>10. Changes to Terms</h2>
                            <p style={paraStyle}>
                                We may update these Terms by posting a revised version at this URL and updating the Effective Date.
                                Continued use after the Effective Date constitutes acceptance. If you do not agree, stop using the Services.
                            </p>
                        </section>

                        <section style={{ ...sectionStyle, marginBottom: 0, padding: 0 }}>
                            <h2 style={headingStyle}>11. Governing Law</h2>
                            <p style={paraStyle}>
                                These Terms are governed by the laws of the <strong>Province of Manitoba</strong> and the federal laws of Canada applicable therein.
                                Disputes shall be resolved exclusively in the courts located in Winnipeg, Manitoba, unless mandatory consumer protections require otherwise.
                            </p>
                        </section>
                    </div>

                    <div style={{ marginTop: '1.25rem', textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                        <p style={paraStyle}>Questions? Contact <a href="mailto:support@aim.link" style={{ color: 'var(--color-primary)' }}>support@aim.link</a></p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Terms;
