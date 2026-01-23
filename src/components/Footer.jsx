import React from 'react';
import { Twitter, Linkedin, Facebook, Instagram, MessageCircle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Footer = () => {
    const { theme } = useTheme();
    return (
        <footer style={{ borderTop: '1px solid var(--glass-border)', marginTop: '5rem', padding: '4rem 0 2rem', background: 'var(--color-surface)' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>
                    <div>
                        <div style={{ marginBottom: '1rem' }}>
                            <img src={theme === 'dark' ? '/assets/logo_dark.png' : '/assets/logo.png'} alt="aim.link logo" style={{ height: '2.5rem', width: 'auto' }} />
                        </div>
                        <p style={{ fontSize: '0.9rem', maxWidth: '300px', lineHeight: '1.6' }}>
                            Make your projects efficient and profitable. The ultimate project management solution for modern teams.
                        </p>
                    </div>

                    <div>
                        <h4 style={{ color: 'var(--color-text)', marginBottom: '1.2rem', fontWeight: 600 }}>Product</h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <li><a href="#" style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', transition: 'color 0.2s' }}>Features</a></li>
                            <li><a href="#" style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', transition: 'color 0.2s' }}>Integrations</a></li>
                            <li><a href="#" style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', transition: 'color 0.2s' }}>Pricing</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 style={{ color: 'var(--color-text)', marginBottom: '1.2rem', fontWeight: 600 }}>Company</h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <li><a href="#" style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', transition: 'color 0.2s' }}>About Us</a></li>
                            <li><a href="#" style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', transition: 'color 0.2s' }}>Careers</a></li>
                            <li><a href="#" style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', transition: 'color 0.2s' }}>Blog</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 style={{ color: 'var(--color-text)', marginBottom: '1.2rem', fontWeight: 600 }}>Connect</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
                                <a href="https://www.facebook.com/groups/aimlink" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-text-muted)', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#1877F2'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-muted)'}>
                                    <Facebook size={20} />
                                </a>
                                <a href="https://www.linkedin.com/company/app-aim-link/?viewAsMember=true" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-text-muted)', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#0A66C2'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-muted)'}>
                                    <Linkedin size={20} />
                                </a>
                                <a href="https://www.instagram.com/aim.link/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-text-muted)', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#E4405F'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-muted)'}>
                                    <Instagram size={20} />
                                </a>
                            </div>
                            <div style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <p>Email: <a href="mailto:support@aim.link" style={{ color: 'inherit' }}>support@aim.link</a></p>
                                <p style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                    WhatsApp:
                                    <a href="https://wa.me/qr/MXD7LEXHORRLK1" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-text)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}>
                                        <MessageCircle size={16} style={{ color: '#25D366' }} />
                                        +1 431 728 2761
                                    </a>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '2rem', textAlign: 'center', fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                    © {new Date().getFullYear()} Adaven Consulting Inc. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
