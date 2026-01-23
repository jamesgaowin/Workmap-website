import React from 'react';
import { Check } from 'lucide-react';

const Pricing = () => {
    return (
        <div style={{ paddingTop: '8rem', minHeight: '100vh', paddingBottom: '4rem' }}>
            <div className="container" style={{ textAlign: 'center' }}>
                <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Simple, Transparent Pricing</h1>
                <p style={{ fontSize: '1.2rem', color: 'var(--color-text-muted)', marginBottom: '4rem' }}>Choose the plan that's right for your team.</p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
                    {/* Basic Plan */}
                    <div className="card glass" style={{ textAlign: 'left', display: 'flex', flexDirection: 'column' }}>
                        <h3 style={{ fontSize: '1.5rem' }}>Standard</h3>
                        <div style={{ fontSize: '2.5rem', fontWeight: 700, margin: '1rem 0' }}>$9.99 <span style={{ fontSize: '1rem', color: 'var(--color-text-muted)', fontWeight: 400 }}>/seat/mo</span></div>
                        <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem' }}>30-Day Free Trial. Perfect for small teams.</p>
                        <button className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }}>Start Free Trial</button>
                        <ul style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
                            {['Up to 10 projects', 'Full Mindmap access', 'Standard analytics', 'Email support'].map(f => (
                                <li key={f} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}><Check size={18} /> {f}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Pro Plan */}
                    <div className="card glass" style={{ textAlign: 'left', borderColor: 'var(--color-primary)', position: 'relative', display: 'flex', flexDirection: 'column' }}>
                        <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', background: 'var(--color-primary)', padding: '0.25rem 1rem', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 600 }}>MOST POPULAR</div>
                        <h3 style={{ fontSize: '1.5rem' }}>Profession</h3>
                        <div style={{ fontSize: '2.5rem', fontWeight: 700, margin: '1rem 0' }}>$19.99 <span style={{ fontSize: '1rem', color: 'var(--color-text-muted)', fontWeight: 400 }}>/seat/mo</span></div>
                        <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem' }}>30-Day Free Trial. For growing enterprises.</p>
                        <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Start Free Trial</button>
                        <ul style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
                            {['Unlimited projects', 'Advanced AI insights', 'Priority support', 'Custom views & templates'].map(f => (
                                <li key={f} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}><Check size={18} className="text-primary" style={{ color: 'var(--color-primary)' }} /> {f}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Enterprise Plan */}
                    <div className="card glass" style={{ textAlign: 'left', display: 'flex', flexDirection: 'column' }}>
                        <h3 style={{ fontSize: '1.5rem' }}>Business</h3>
                        <div style={{ fontSize: '2.5rem', fontWeight: 700, margin: '1rem 0' }}>Custom</div>
                        <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem' }}>Starting from $29.99/seat/month. Tailored needs.</p>
                        <button className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }}>Contact Us</button>
                        <ul style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
                            {['SSO & Advanced Security', 'Dedicated success manager', 'Custom development', 'On-premise options'].map(f => (
                                <li key={f} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}><Check size={18} /> {f}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Pricing;
