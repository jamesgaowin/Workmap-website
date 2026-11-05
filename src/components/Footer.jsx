import React from 'react';
import { Twitter, Linkedin, Facebook, Instagram, MessageCircle, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const VOUCHAP_MARKETING_URL = import.meta.env.VITE_VOUCHAP_MARKETING_URL ?? 'https://vouchap.com';

const Footer = () => {
    const { theme } = useTheme();
    const partnerSurface = theme === 'dark' ? 'rgba(99, 102, 241, 0.12)' : 'rgba(99, 102, 241, 0.07)';
    const partnerBorder = theme === 'dark' ? 'rgba(129, 140, 248, 0.45)' : 'rgba(99, 102, 241, 0.35)';
    return (
        <footer style={{ borderTop: '1px solid var(--glass-border)', marginTop: '5rem', padding: '4rem 0 2rem', background: 'var(--color-surface)' }}>
            <div className="container">
                <a
                    href={VOUCHAP_MARKETING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                        display: 'block',
                        textDecoration: 'none',
                        color: 'inherit',
                        marginBottom: '2.5rem',
                        padding: '1.25rem 1.5rem',
                        borderRadius: '16px',
                        border: `1px solid ${partnerBorder}`,
                        background: partnerSurface,
                        boxShadow: theme === 'dark' ? '0 12px 40px rgba(0,0,0,0.35)' : '0 10px 36px rgba(99, 102, 241, 0.12)',
                        transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = theme === 'dark' ? '0 16px 48px rgba(0,0,0,0.45)' : '0 14px 44px rgba(99, 102, 241, 0.2)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = theme === 'dark' ? '0 12px 40px rgba(0,0,0,0.35)' : '0 10px 36px rgba(99, 102, 241, 0.12)';
                    }}
                >
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1.25rem', justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem', minWidth: 0 }}>
                            <img src="/assets/partner-vouchap.png?v=20261105" alt="Portalflow" style={{ height: '3.5rem', width: '3.5rem', flexShrink: 0, objectFit: 'cover', borderRadius: '22%' }} />
                            <div style={{ minWidth: 0 }}>
                                <div style={{ fontSize: '0.7rem', letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 700, color: 'var(--color-primary)', marginBottom: '0.35rem' }}>
                                    Vertical app on aim.link
                                </div>
                                <div style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--color-text)', lineHeight: 1.3 }}>
                                    Portalflow — firm workspace. Receiptap is its bookkeeping app.
                                </div>
                                <p style={{ margin: '0.4rem 0 0', fontSize: '0.9rem', color: 'var(--color-text-muted)', lineHeight: 1.55, maxWidth: '36rem' }}>
                                    The firm and client workspace on aim.link. Receiptap is the standalone bookkeeping app.
                                </p>
                            </div>
                        </div>
                        <span
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.4rem',
                                fontWeight: 600,
                                fontSize: '0.9rem',
                                color: 'var(--color-primary)',
                                whiteSpace: 'nowrap'
                            }}
                        >
                            Visit Portalflow
                            <ExternalLink size={18} aria-hidden />
                        </span>
                    </div>
                </a>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>
                    <div>
                        <div style={{ marginBottom: '1rem', display: 'grid', alignItems: 'center' }}>
                            <img
                                src="/assets/logo_dark.png"
                                alt="aim.link logo"
                                style={{
                                    height: 'clamp(2rem, 4.2vw, 2.65rem)',
                                    width: 'auto',
                                    maxWidth: 'min(12rem, 85%)',
                                    objectFit: 'contain',
                                    display: 'block',
                                    gridArea: '1/1',
                                    opacity: theme === 'dark' ? 1 : 0,
                                    transition: 'opacity 0.3s ease'
                                }}
                            />
                            <img
                                src="/assets/logo.png"
                                alt="aim.link logo"
                                style={{
                                    height: 'clamp(2rem, 4.2vw, 2.65rem)',
                                    width: 'auto',
                                    maxWidth: 'min(12rem, 85%)',
                                    objectFit: 'contain',
                                    display: 'block',
                                    gridArea: '1/1',
                                    opacity: theme === 'dark' ? 0 : 1,
                                    transition: 'opacity 0.3s ease'
                                }}
                            />
                        </div>
                        <p style={{ fontSize: '0.9rem', maxWidth: '300px', lineHeight: '1.6' }}>
                            Make your projects efficient and profitable. The ultimate project management solution for modern teams.
                        </p>
                    </div>

                    <div>
                        <h4 style={{ color: 'var(--color-text)', marginBottom: '1.2rem', fontWeight: 600 }}>Legal</h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <li><Link to="/privacy" style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', transition: 'color 0.2s', textDecoration: 'none' }}>Privacy Policy</Link></li>
                            <li><Link to="/terms" style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', transition: 'color 0.2s', textDecoration: 'none' }}>Terms of Service</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 style={{ color: 'var(--color-text)', marginBottom: '1.2rem', fontWeight: 600 }}>Connect</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
                                <a href="https://www.facebook.com/groups/aimlink" target="_blank" rel="noopener noreferrer" style={{ transition: 'opacity 0.2s', opacity: 0.8 }} onMouseEnter={(e) => e.currentTarget.style.opacity = '1'} onMouseLeave={(e) => e.currentTarget.style.opacity = '0.8'}>
                                    <img src="https://31701441.s21i.faiusr.com/4/ABUIABAEGAAg59u5xwYo4-6qnAQwyAE4yAE!60x60.png" alt="Facebook" style={{ width: '24px', height: '24px' }} />
                                </a>
                                <a href="https://www.linkedin.com/company/app-aim-link/?viewAsMember=true" target="_blank" rel="noopener noreferrer" style={{ transition: 'opacity 0.2s', opacity: 0.8 }} onMouseEnter={(e) => e.currentTarget.style.opacity = '1'} onMouseLeave={(e) => e.currentTarget.style.opacity = '0.8'}>
                                    <img src="https://31701441.s21i.faiusr.com/4/ABUIABAEGAAg59u5xwYorLuqggYwyAE4yAE!60x60.png" alt="LinkedIn" style={{ width: '24px', height: '24px' }} />
                                </a>
                                <a href="https://www.instagram.com/aim.link/" target="_blank" rel="noopener noreferrer" style={{ transition: 'opacity 0.2s', opacity: 0.8 }} onMouseEnter={(e) => e.currentTarget.style.opacity = '1'} onMouseLeave={(e) => e.currentTarget.style.opacity = '0.8'}>
                                    <img src="https://31701441.s21i.faiusr.com/4/ABUIABAEGAAg59u5xwYozKzIhQMwyAE4yAE!60x60.png" alt="Instagram" style={{ width: '24px', height: '24px' }} />
                                </a>
                                <a href="https://wa.me/qr/MXD7LEXHORRLK1" target="_blank" rel="noopener noreferrer" style={{ transition: 'opacity 0.2s', opacity: 0.8 }} onMouseEnter={(e) => e.currentTarget.style.opacity = '1'} onMouseLeave={(e) => e.currentTarget.style.opacity = '0.8'}>
                                    <img src="https://31701441.s21i.faiusr.com/4/ABUIABAEGAAgk-2ryAYo6afh_QUwyAE4yAE!60x60.png" alt="WhatsApp" style={{ width: '24px', height: '24px' }} />
                                </a>
                            </div>
                            <div style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <p>Email: <a href="mailto:support@aim.link" style={{ color: 'inherit' }}>support@aim.link</a></p>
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
