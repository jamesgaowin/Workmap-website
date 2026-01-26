import React from 'react';

const Contact = () => {
    return (
        <div style={{ paddingTop: '8rem', minHeight: '80vh', paddingBottom: '4rem' }}>
            <div className="container" style={{ maxWidth: '600px' }}>
                <h1 style={{ fontSize: '3rem', marginBottom: '2rem', textAlign: 'center' }}>Get in Touch</h1>
                <div className="card glass">
                    <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Name</label>
                            <input type="text" style={{ width: '100%', boxSizing: 'border-box', padding: '0.75rem', borderRadius: '8px', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', color: 'var(--color-text)', outline: 'none' }} placeholder="Your name" />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Email</label>
                            <input type="email" style={{ width: '100%', boxSizing: 'border-box', padding: '0.75rem', borderRadius: '8px', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', color: 'var(--color-text)', outline: 'none' }} placeholder="you@company.com" />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Message</label>
                            <textarea rows="4" style={{ width: '100%', boxSizing: 'border-box', padding: '0.75rem', borderRadius: '8px', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', color: 'var(--color-text)', outline: 'none', fontFamily: 'inherit' }} placeholder="How can we help?"></textarea>
                        </div>
                        <button type="button" className="btn btn-primary" style={{ justifyContent: 'center' }}>Send Message</button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Contact;
