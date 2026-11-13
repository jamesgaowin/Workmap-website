import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

const EFFECTIVE_DATE = 'November 13, 2026';
const CANONICAL_URL = 'https://www.aim.link/privacy';

const Privacy = () => {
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
                        Privacy <span className="text-gradient">Policy</span>
                    </h1>
                    <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', marginBottom: '0.25rem', fontSize: '0.95rem' }}>
                        Effective Date: {EFFECTIVE_DATE}
                    </p>
                    <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', marginBottom: '1.5rem', fontSize: '0.85rem' }}>
                        Canonical URL: <a href={CANONICAL_URL} style={{ color: 'var(--color-primary)' }}>{CANONICAL_URL}</a>
                    </p>

                    <div className="glass" style={{ padding: 'clamp(1.25rem, 3vw, 2rem)', borderRadius: '1.25rem', border: '1px solid var(--glass-border)' }}>

                        <div style={{ background: 'rgba(6,182,212,0.05)', padding: '0.9rem 1rem', borderRadius: '0.75rem', marginBottom: '1.25rem', borderLeft: '3px solid var(--color-secondary)' }}>
                            <p style={{ fontSize: '0.92rem', color: 'var(--color-text)', margin: 0, fontStyle: 'italic', lineHeight: 1.5 }}>
                                <strong>Our Commitment:</strong> This Privacy Policy applies to the Adaven product family —
                                <strong> aim.link Workmap</strong>, <strong>Portalflow</strong>, <strong>Vouchap</strong>, and <strong>Wholestore</strong>.
                                We do not sell your personal data, project content, receipts, or client records. We process your information only to operate and improve these Services.
                            </p>
                        </div>

                        <section style={sectionStyle}>
                            <h2 style={headingStyle}>1. Introduction</h2>
                            <p style={paraStyle}>
                                Adaven Consulting Inc. (“Adaven,” “aim.link,” “we,” “us,” or “our”), based in Winnipeg, Manitoba, Canada,
                                provides software products (collectively, the “Services”), including:
                            </p>
                            <ul style={listStyle}>
                                <li><strong>aim.link Workmap</strong> — task-first project collaboration, work maps, timelines, and team workflows.</li>
                                <li><strong>Portalflow</strong> — firm workspace for client services, secure portals, document requests, and shared tax-filing workflows.</li>
                                <li><strong>Vouchap</strong> — bookkeeping app for receipts, income, expenses, and OCR/AI extraction.</li>
                                <li><strong>Wholestore</strong> — wholesale commerce workspace for vendors and dealers (catalog, orders, marketing assets).</li>
                            </ul>
                            <p style={paraStyle}>
                                This policy covers our websites (including <strong>aim.link</strong> and related marketing sites), web apps, mobile apps, APIs, and related features.
                                By using any Service, you consent to the practices described here. If you do not agree, do not use the Services.
                            </p>
                        </section>

                        <section style={sectionStyle}>
                            <h2 style={headingStyle}>2. Information We Collect</h2>

                            <h3 style={subHeadingStyle}>2.1 Account & identity</h3>
                            <ul style={listStyle}>
                                <li>Name, email address, password (hashed), and optional profile details (e.g. avatar, display name).</li>
                                <li>Sign-in via Google or other OAuth providers when you choose them (we receive identifiers and basic profile data those providers share).</li>
                                <li>Workspace / space membership, roles, invitations, and organization or firm branding you configure.</li>
                            </ul>

                            <h3 style={subHeadingStyle}>2.2 Customer content (by product)</h3>
                            <ul style={listStyle}>
                                <li><strong>Workmap:</strong> projects, tasks, maps, lists, comments, activity events, files, custom fields, notifications, and related collaboration data.</li>
                                <li><strong>Portalflow:</strong> firm and client records, service orders, labels, assignees, follow-ups, document requests, and shared portal content.</li>
                                <li><strong>Vouchap:</strong> receipt and invoice images, extracted line items, categories, accounts, income/expense entries, and related bookkeeping metadata.</li>
                                <li><strong>Wholestore:</strong> dealer/vendor profiles, catalogs, orders, and marketing assets you upload or manage.</li>
                            </ul>
                            <p style={paraStyle}>
                                <em>Note:</em> You (or your organization) own Customer Content. We process it only to provide the Services you use and, where you invite others, to share it with those authorized users.
                            </p>

                            <h3 style={subHeadingStyle}>2.3 Device, usage & telemetry</h3>
                            <p style={paraStyle}>
                                We may collect device type, OS, app version, IP address, approximate location derived from IP, crash/diagnostic logs, feature usage, and session metadata to operate, secure, and improve the Services.
                            </p>

                            <h3 style={subHeadingStyle}>2.4 Billing</h3>
                            <p style={paraStyle}>
                                If you subscribe to a paid plan, payment card and billing details are handled by our payment processor (e.g. Stripe). We do not store full card numbers.
                            </p>

                            <h3 style={subHeadingStyle}>2.5 Camera & media (mobile)</h3>
                            <p style={paraStyle}>
                                Where a product requests camera, photo library, or document-scan access (e.g. Vouchap receipt capture), we use those permissions only for the feature you invoke. Images you upload become Customer Content under this policy.
                            </p>
                        </section>

                        <section style={sectionStyle}>
                            <h2 style={headingStyle}>3. How We Use Information</h2>
                            <ul style={listStyle}>
                                <li>Provide, operate, sync, and maintain the Services you use.</li>
                                <li>Authenticate users, manage spaces/workspaces, invitations, and access controls.</li>
                                <li>Process payments and send administrative messages (security alerts, service notices).</li>
                                <li>Improve reliability, performance, and product experience using aggregated or de-identified analytics where practicable.</li>
                                <li>Comply with law and protect the rights, safety, and security of users and Adaven.</li>
                            </ul>

                            <h3 style={subHeadingStyle}>AI, OCR & document processing</h3>
                            <ul style={listStyle}>
                                <li><strong>Purpose:</strong> Features such as receipt OCR, document extraction, smart suggestions, and project insights may send relevant Customer Content to AI/OCR providers solely to fulfill your request.</li>
                                <li><strong>No training on your private content:</strong> We do not use your proprietary Customer Content to train public foundation models, and we arrange with providers that your content is not used to train their general-purpose models where such terms are available.</li>
                                <li><strong>Human access:</strong> Our personnel do not routinely access your private content except for support you request, security investigations, or legal obligations.</li>
                            </ul>
                        </section>

                        <section style={sectionStyle}>
                            <h2 style={headingStyle}>4. Sharing of Information</h2>
                            <p style={paraStyle}>We do not sell, rent, or trade personal identification information or Customer Content. We share data only when needed:</p>
                            <ul style={listStyle}>
                                <li><strong>Service providers:</strong> Infrastructure and tools such as authentication/database hosting (e.g. Supabase), cloud storage, app/web hosting (e.g. Cloudflare Pages, Vercel), email delivery, analytics, payment processing (e.g. Stripe), and AI/OCR vendors — under contractual confidentiality and purpose limits.</li>
                                <li><strong>Collaborators you authorize:</strong> Members, clients, vendors, or dealers you invite into a space/workspace can see content shared with them by design of that product.</li>
                                <li><strong>Legal requirements:</strong> When required by law or valid public-authority requests.</li>
                                <li><strong>Business transfers:</strong> In connection with a merger, financing, or sale of assets, subject to continued protection consistent with this policy.</li>
                            </ul>
                        </section>

                        <section style={sectionStyle}>
                            <h2 style={headingStyle}>5. Retention & Security</h2>
                            <h3 style={subHeadingStyle}>5.1 Security</h3>
                            <p style={paraStyle}>
                                We use administrative, technical, and organizational measures including encryption in transit (TLS), encryption at rest where supported by our providers, and role-based access controls.
                                No method of transmission or storage is 100% secure.
                            </p>
                            <h3 style={subHeadingStyle}>5.2 Retention</h3>
                            <p style={paraStyle}>
                                We retain Personal Information and Customer Content while your account is active and as needed to provide the Services.
                                After account closure, we delete or anonymize data within a reasonable period (typically within 60 days for active systems), unless longer retention is required for legal, tax, security, or dispute-resolution reasons.
                                Where a product offers export, you may export data before or during a post-termination grace window described in our Terms of Service.
                            </p>
                        </section>

                        <section style={sectionStyle}>
                            <h2 style={headingStyle}>6. Your Privacy Rights</h2>
                            <p style={paraStyle}>Depending on your location (e.g. Canada / PIPEDA, EEA/UK GDPR, California), you may have rights to:</p>
                            <ul style={listStyle}>
                                <li><strong>Access</strong> copies of personal data we hold about you.</li>
                                <li><strong>Correction</strong> of inaccurate information.</li>
                                <li><strong>Deletion</strong> of personal data (subject to legal exceptions).</li>
                                <li><strong>Portability</strong> of data in a machine-readable format where feasible.</li>
                                <li><strong>Withdraw consent</strong> where processing is based on consent (without affecting prior lawful processing).</li>
                            </ul>
                            <p style={paraStyle}>
                                To exercise these rights, contact <a href="mailto:privacy@aim.link" style={{ color: 'var(--color-primary)' }}>privacy@aim.link</a>.
                                We will respond to verified requests within 30 days where required by applicable law.
                            </p>
                        </section>

                        <section style={sectionStyle}>
                            <h2 style={headingStyle}>7. International Transfers</h2>
                            <p style={paraStyle}>
                                Adaven is based in Canada. Your information may be processed in Canada, the United States, and other countries where our providers operate.
                                Where required, we rely on appropriate transfer mechanisms. By using the Services, you acknowledge these transfers.
                            </p>
                        </section>

                        <section style={sectionStyle}>
                            <h2 style={headingStyle}>8. Children</h2>
                            <p style={paraStyle}>
                                The Services are not directed to children under 16 (or the higher age required in your jurisdiction). We do not knowingly collect personal information from children.
                                If you believe a child has provided us data, contact us and we will take appropriate steps to delete it.
                            </p>
                        </section>

                        <section style={sectionStyle}>
                            <h2 style={headingStyle}>9. Changes</h2>
                            <p style={paraStyle}>
                                We may update this Privacy Policy from time to time. We will post the updated policy at this URL and revise the Effective Date.
                                Material changes may also be communicated in-product or by email where appropriate. Continued use after the Effective Date constitutes acceptance of the updated policy.
                            </p>
                        </section>

                        <section style={{ ...sectionStyle, marginBottom: 0, padding: 0 }}>
                            <h2 style={headingStyle}>10. Contact</h2>
                            <div style={{ marginTop: '0.5rem', padding: '0.9rem 1rem', background: 'var(--color-surface)', borderRadius: '0.75rem', border: '1px solid var(--glass-border)' }}>
                                <p style={{ margin: '0 0 0.5rem 0' }}><strong>Adaven Consulting Inc.</strong></p>
                                <p style={{ margin: '0 0 0.5rem 0' }}>Attn: Privacy Officer</p>
                                <p style={{ margin: '0 0 0.5rem 0' }}>Winnipeg, Manitoba, Canada</p>
                                <p style={{ margin: '0' }}><a href="mailto:privacy@aim.link" style={{ color: 'var(--color-primary)', textDecoration: 'none', fontWeight: 600 }}>privacy@aim.link</a></p>
                            </div>
                        </section>

                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Privacy;
