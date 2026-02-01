import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

const Terms = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const sectionStyle = {
        marginBottom: '1rem',
        lineHeight: '1.5',
        color: 'var(--color-text-muted)'
    };

    const headingStyle = {
        fontSize: '1.3rem',
        fontWeight: 700,
        marginBottom: '0.25rem',
        color: 'var(--color-text)',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem'
    };

    const subHeadingStyle = {
        fontSize: '1.05rem',
        fontWeight: 600,
        marginBottom: '0.25rem',
        color: 'var(--color-text)',
        marginTop: '0.75rem'
    };

    return (
        <div style={{ paddingTop: '8rem', paddingBottom: '5rem', minHeight: '100vh', background: 'var(--color-bg)' }}>
            <div className="container" style={{ maxWidth: '900px' }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: 800, marginBottom: '1rem', textAlign: 'center' }}>
                        Terms of <span className="text-gradient">Service</span>
                    </h1>
                    <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', marginBottom: '3rem', fontSize: '1.1rem' }}>
                        Effective Date: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>

                    <div className="glass" style={{ padding: 'clamp(2rem, 5vw, 4rem)', borderRadius: '2rem', border: '1px solid var(--glass-border)' }}>

                        <div style={{ background: 'rgba(99,102,241,0.05)', padding: '1.5rem', borderRadius: '1rem', marginBottom: '3rem', borderLeft: '4px solid var(--color-primary)' }}>
                            <p style={{ fontSize: '0.95rem', color: 'var(--color-text)', margin: 0, fontStyle: 'italic' }}>
                                <strong>Summary:</strong> These Terms cover your use of the aim.link Project Management Platform. Key points include data ownership rights (you own your mind maps), limitations on AI accuracy, and fair termination policies.
                            </p>
                        </div>

                        <section style={sectionStyle}>
                            <h2 style={headingStyle}>1. Definitions & Acceptance</h2>
                            <p>
                                By accessing or using the services provided by Adaven Consulting Inc. ("aim.link," "we," "us," or "our"), including our web application, API, and collaboration tools (collectively, the "Service"), you agree to be bound by these Terms of Service ("Terms").
                            </p>
                        </section>

                        <section style={sectionStyle}>
                            <h2 style={headingStyle}>2. Account Terms</h2>
                            <h3 style={subHeadingStyle}>2.1 Eligibility</h3>
                            <p>You must be at least 18 years old and capable of forming a binding contract to use the Service. Accounts registered by “bots” or other automated methods are not permitted.</p>

                            <h3 style={subHeadingStyle}>2.2 Account Security</h3>
                            <p>You are responsible for maintaining the security of your account credentials. Adaven cannot and will not be liable for any loss or damage from your failure to comply with this security obligation.</p>
                        </section>

                        <section style={sectionStyle}>
                            <h2 style={headingStyle}>3. Data Ownership & Rights</h2>
                            <h3 style={subHeadingStyle}>3.1 User Data Ownership</h3>
                            <p>
                                You retain full ownership of all projects, tasks, mind maps, files, and content you upload to or create within the Service ("User Data"). We claim no intellectual property rights over the material you provide to the Service.
                            </p>

                            <h3 style={subHeadingStyle}>3.2 Limited License</h3>
                            <p>
                                By using the Service, you grant Adaven a worldwide, non-exclusive, royalty-free license to host, copy, transmit, and display your User Data solely as necessary to provide, maintain, and improve the Service (e.g., to render your mind maps or share them with your team).
                            </p>
                        </section>

                        <section style={sectionStyle}>
                            <h2 style={headingStyle}>4. AI Features & Disclaimer</h2>
                            <h3 style={subHeadingStyle}>4.1 AI-Generated Content</h3>
                            <p>
                                The Service includes AI-powered features that generate suggestions, project plans, and insights. You acknowledge that AI technology is probabilistic and may produce inaccurate, incomplete, or "hallucinated" results.
                            </p>

                            <h3 style={subHeadingStyle}>4.2 User Responsibility</h3>
                            <p>
                                <strong>You are the final decision-maker.</strong> You agree to evaluate and independently verify all AI-generated outputs before relying on them for critical project decisions, resource allocation, or financial planning. Adaven is not liable for business errors resulting from reliance on unverified AI suggestions.
                            </p>
                        </section>

                        <section style={sectionStyle}>
                            <h2 style={headingStyle}>5. Acceptable Use</h2>
                            <p>You agree not to misuse the Service. Specifically, you are prohibited from:</p>
                            <ul style={{ paddingLeft: '1.5rem', marginTop: '1rem', listStyleType: 'disc', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <li>Using the Service for any illegal purpose or in violation of any applicable laws.</li>
                                <li>Attempting to disrupt or compromise the integrity or security of the Service.</li>
                                <li><strong>Competitive Training:</strong> Using the Service, including its UI, content, or output, to scrape data or train machine learning models that compete with Adaven's products.</li>
                            </ul>
                        </section>

                        <section style={sectionStyle}>
                            <h2 style={headingStyle}>6. Subscription & Fees</h2>
                            <p>
                                Some parts of the Service are billed on a subscription basis. You will be billed in advance on a recurring and periodic basis (such as monthly or annually). Fees are exclusive of all taxes, levies, or duties imposed by taxing authorities, and you shall be responsible for payment of all such taxes (GST/PST/HST where applicable).
                            </p>
                        </section>

                        <section style={sectionStyle}>
                            <h2 style={headingStyle}>7. Termination & Data Export</h2>
                            <h3 style={subHeadingStyle}>7.1 Termination for Cause</h3>
                            <p>
                                Adaven may terminate your account immediately if you materially breach these Terms (e.g., fraudulent activity, security violations).
                            </p>

                            <h3 style={subHeadingStyle}>7.2 Termination for Convenience</h3>
                            <p>
                                We value your business stability. Adaven may terminate the Service for any other reason only by providing you with at least <strong>30 days' written notice</strong>.
                            </p>

                            <h3 style={subHeadingStyle}>7.3 Data Export Guarantee</h3>
                            <p>
                                Upon account cancellation or termination (unless for a security breach), we will provide you with a reasonable window (minimum 30 days) to export your Project Data in standard formats (e.g., JSON, CSV, PDF).
                            </p>
                        </section>

                        <section style={sectionStyle}>
                            <h2 style={headingStyle}>8. Limitation of Liability</h2>
                            <p>
                                <strong>Service "As Is":</strong> The Service is provided on an "AS IS" and "AS AVAILABLE" basis. We do not warrant that the Service will meet your specific requirements or be uninterrupted.
                            </p>
                            <p style={{ marginTop: '0.75rem' }}>
                                <strong>Liability Cap:</strong> To the maximum extent permitted by law, Adaven's total liability to you for any damages arising from or related to these Terms will be limited to the greater of (a) $100 CAD or (b) the total fees paid by you to Adaven in the <strong>6 months</strong> immediately preceding the event giving rise to the claim. We are not liable for any lost profits, loss of business, or loss of data.
                            </p>
                        </section>

                        <section style={{ ...sectionStyle, marginBottom: 0 }}>
                            <h2 style={headingStyle}>9. Governing Law</h2>
                            <p>
                                These Terms shall be governed by the laws of the <strong>Province of Manitoba</strong> and the laws of Canada applicable therein. Any disputes arising under this Agreement shall be resolved exclusively in the courts located in Winnipeg, Manitoba.
                            </p>
                        </section>
                    </div>

                    <div style={{ marginTop: '3rem', textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                        <p>Questions about the Terms of Service? Contact us at <a href="mailto:support@aim.link" style={{ color: 'var(--color-primary)' }}>support@aim.link</a></p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Terms;
