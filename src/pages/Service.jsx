import React from 'react';
import { motion } from 'framer-motion';

const Service = () => {
    return (
        <div style={{ paddingTop: '8rem', minHeight: '100vh', paddingBottom: '4rem' }}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 6rem' }}
                >
                    <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>About <span className="text-gradient">aim.link</span></h1>
                    <p style={{ fontSize: '1.25rem', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
                        Founded in Canada in 2024, Adaven Consulting Inc. created aim.link to bridge the gap between creative visualization and structured project execution.
                    </p>
                </motion.div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '4rem' }}>
                    <div className="card glass">
                        <h2 style={{ fontSize: '1.75rem', marginBottom: '1.5rem' }}>Our Mission</h2>
                        <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.8 }}>
                            Our mission is simple: to make your projects efficient and profitable. We believe that when teams can visualize their entire workflow in a single glance, they make better decisions and move faster.
                        </p>
                    </div>
                    <div className="card glass">
                        <h2 style={{ fontSize: '1.75rem', marginBottom: '1.5rem' }}>Global Vision</h2>
                        <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.8 }}>
                            From R&D teams in tech hubs to manufacturing plants and engineering firms, aim.link supports over 2,000 customers worldwide. We provide a scalable platform that grows with your business.
                        </p>
                    </div>
                </div>

                <div style={{ marginTop: '6rem', textAlign: 'center' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Ready to Scale?</h2>
                    <a href="https://app.aim.link/login" className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
                        Join 2,000+ Happy Teams
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Service;
