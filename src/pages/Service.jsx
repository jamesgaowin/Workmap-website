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
                        Founded in Canada, Adaven Consulting Inc. built aim.link to connect creative visualization with accountable, task-first delivery.
                    </p>
                </motion.div>

                <div className="grid-responsive">
                    <div className="card glass">
                        <h2 style={{ fontSize: '1.75rem', marginBottom: '1.5rem' }}>Our Mission</h2>
                        <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.8 }}>
                            Make projects efficient and profitable. When teams can plan on a Work Map, focus on the right Todo, and close work with clear PDCA roles, they move faster with less ambiguity.
                        </p>
                    </div>
                    <div className="card glass">
                        <h2 style={{ fontSize: '1.75rem', marginBottom: '1.5rem' }}>What we ship</h2>
                        <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.8 }}>
                            AI Work Map, Focusing, Flow map Schedule/Sequence, role-based Todo, Projects, and Timeline—plus a Product Guide so new members ramp quickly. Vertical apps such as Vouchap extend the same platform.
                        </p>
                    </div>
                </div>

                <div style={{ marginTop: '6rem', textAlign: 'center' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Ready to get started?</h2>
                    <a href="https://workmap.aim.link/signin" className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
                        Join aim.link
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Service;
