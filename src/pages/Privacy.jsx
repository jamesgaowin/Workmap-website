import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

const Privacy = () => {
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

    const listStyle = {
        paddingLeft: '1.5rem',
        marginTop: '0.5rem',
        marginBottom: '1rem',
        listStyleType: 'disc',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem'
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
                        Privacy <span className="text-gradient">Policy</span>
                    </h1>
                    <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', marginBottom: '3rem', fontSize: '1.1rem' }}>
                        Effective Date: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>

                    <div className="glass" style={{ padding: 'clamp(2rem, 5vw, 4rem)', borderRadius: '2rem', border: '1px solid var(--glass-border)' }}>

                        <div style={{ background: 'rgba(6,182,212,0.05)', padding: '1.5rem', borderRadius: '1rem', marginBottom: '3rem', borderLeft: '4px solid var(--color-secondary)' }}>
                            <p style={{ fontSize: '0.95rem', color: 'var(--color-text)', margin: 0, fontStyle: 'italic' }}>
                                <strong>Our Commitment:</strong> At aim.link, we treat your project strategies and mind maps as confidential. We do not sell your data. This policy outlines how we protect your information while providing our AI-powered services.
                            </p>
                        </div>

                        <section style={sectionStyle}>
                            <h2 style={headingStyle}>1. Introduction</h2>
                            <p>
                                Adaven Consulting Inc. ("aim.link", "we", "us") respects your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website <strong>aim.link</strong> or use our project management application (the "Service").
                            </p>
                            <p style={{ marginTop: '0.75rem' }}>
                                By using our Service, you consent to the data practices described in this policy. If you do not agree with the terms of this privacy policy, please do not access the application.
                            </p>
                        </section>

                        <section style={sectionStyle}>
                            <h2 style={headingStyle}>2. Information We Collect</h2>

                            <h3 style={subHeadingStyle}>2.1 Personal Information</h3>
                            <p>When you register for an account, we may collect:</p>
                            <ul style={listStyle}>
                                <li><strong>Identity Data:</strong> Name, email address, and password (hashed).</li>
                                <li><strong>Billing Data:</strong> Credit card information and billing address (handled securely by our payment processor, Stripe; we do not store full card numbers).</li>
                            </ul>

                            <h3 style={subHeadingStyle}>2.2 Customer Content</h3>
                            <p>
                                We collect the content you create or upload to the Service ("Project Data"), including:
                            </p>
                            <ul style={listStyle}>
                                <li>Mind maps, charts, task descriptions, and comments.</li>
                                <li>File attachments and documents.</li>
                                <li>Team structures and member roles.</li>
                            </ul>
                            <p>
                                <em>Note:</em> You own your Customer Content. We process it only to provide the Service to you.
                            </p>

                            <h3 style={subHeadingStyle}>2.3 Usage & Telemetry Data</h3>
                            <p>
                                We automatically collect information about how you interact with our Service (e.g., features used, session duration, device type, IP address) to analyze performance and improve user experience.
                            </p>
                        </section>

                        <section style={sectionStyle}>
                            <h2 style={headingStyle}>3. How We Use Your Information</h2>
                            <p>We use the collected information for specific business purposes:</p>
                            <ul style={listStyle}>
                                <li>To provide, operate, and maintain the Service (including rendering your mind maps and syncing data).</li>
                                <li>To process your payments and manage your subscription.</li>
                                <li>To send you administrative information (e.g., security alerts, updates).</li>
                            </ul>

                            <h3 style={subHeadingStyle}>A Note on Artificial Intelligence</h3>
                            <p>
                                aim.link uses AI to provide "Smart Insights" and project suggestions.
                            </p>
                            <ul style={listStyle}>
                                <li><strong>Processing:</strong> Your Project Data is sent to our AI providers (e.g., OpenAI) solely for the purpose of generating the response you requested.</li>
                                <li><strong>No Training on Private Data:</strong> We do <strong>not</strong> use your specific, proprietary Project Data to train our public foundation models or the models of our third-party providers. Your trade secrets remain yours.</li>
                            </ul>
                        </section>

                        <section style={sectionStyle}>
                            <h2 style={headingStyle}>4. Sharing of Information</h2>
                            <p>We do not sell, trade, or rent your personal identification information to others. We share data only in the following limited circumstances:</p>
                            <ul style={listStyle}>
                                <li><strong>Service Providers:</strong> With trusted third-party vendors who assist us in operating our Service (e.g., cloud infrastructure and database services via Google Cloud Platform (GCP), payment processing via Stripe). These parties are contractually obligated to keep your information confidential.</li>
                                <li><strong>Legal Requirements:</strong> If required to do so by law or in response to valid requests by public authorities (e.g., a court or government agency).</li>
                                <li><strong>Business Transfers:</strong> In connection with a merger, sale of company assets, financing, or acquisition.</li>
                            </ul>
                        </section>

                        <section style={sectionStyle}>
                            <h2 style={headingStyle}>5. Data Retention & Security</h2>
                            <h3 style={subHeadingStyle}>5.1 Security Measures</h3>
                            <p>
                                We use administrative, technical, and physical security measures to help protect your personal information. These include encryption of data in transit (TLS/SSL) and at rest, and strict access controls. While we follow industry standards (aiming for SOC2 compliance), no method of transmission over the Internet is 100% secure.
                            </p>

                            <h3 style={subHeadingStyle}>5.2 Retention Policy</h3>
                            <p>
                                We retain your Personal Information and Project Data only for as long as necessary to fulfill the purposes set out in this policy. Upon account termination, you have a right to export your data. After the grace period, we will securely delete or anonymize your data.
                            </p>
                        </section>

                        <section style={sectionStyle}>
                            <h2 style={headingStyle}>6. Your Privacy Rights</h2>
                            <p>Depending on your location (e.g., Canada, EEA, California), you may have the following rights:</p>
                            <ul style={listStyle}>
                                <li><strong>Access:</strong> The right to request copies of your personal data.</li>
                                <li><strong>Correction:</strong> The right to request that we correct any information you believe is inaccurate.</li>
                                <li><strong>Deletion:</strong> The right to request that we delete your personal data (under certain conditions).</li>
                            </ul>
                            <p>To exercise these rights, please contact our Data Protection Officer at the email below.</p>
                        </section>

                        <section style={sectionStyle}>
                            <h2 style={headingStyle}>7. International Data Transfers</h2>
                            <p>
                                Adaven Consulting Inc. is based in Canada. Your information may be transferred to and maintained on computers located outside of your state, province, or country (such as the United States) where the data protection laws may differ from those of your jurisdiction. By using the Service, you consent to this transfer.
                            </p>
                        </section>

                        <section style={sectionStyle}>
                            <h2 style={headingStyle}>8. Changes to This Privacy Policy</h2>
                            <p>
                                We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Effective Date" at the top. You are advised to review this Privacy Policy periodically for any changes.
                            </p>
                        </section>

                        <section style={{ ...sectionStyle, marginBottom: 0 }}>
                            <h2 style={headingStyle}>9. Contact Us</h2>
                            <p>
                                If you have any questions about this Privacy Policy, please contact us:
                            </p>
                            <div style={{ marginTop: '1rem', padding: '1.5rem', background: 'var(--color-surface)', borderRadius: '1rem', border: '1px solid var(--glass-border)' }}>
                                <p style={{ margin: '0 0 0.5rem 0' }}><strong>Adaven Consulting Inc.</strong></p>
                                <p style={{ margin: '0 0 0.5rem 0' }}>Attn: Privacy Officer</p>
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
