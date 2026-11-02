import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Command, Sun, Moon, Link2, Twitter, Linkedin, Facebook, Instagram, MessageCircle, ChevronDown } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const location = useLocation();
    const { theme, toggleTheme } = useTheme();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu when route changes
    useEffect(() => {
        setIsOpen(false);
        setActiveDropdown(null);
    }, [location]);

    const navLinks = [
        { name: 'Product', path: '/' },
        { name: 'Pricing', path: '/pricing' },
        { name: 'Guide', path: '/guide/quick-start' },
        {
            name: 'Service',
            path: '/service',
            children: [
                { name: 'Contact Us', path: '/contact' },
                { name: 'Privacy Policy', path: '/privacy' },
                { name: 'Terms of Service', path: '/terms' }
            ]
        },
    ];

    const socialLinks = [
        { icon: <img src="https://31701441.s21i.faiusr.com/4/ABUIABAEGAAg59u5xwYo4-6qnAQwyAE4yAE!60x60.png" alt="Facebook" style={{ width: '20px', height: '20px' }} />, url: "https://www.facebook.com/groups/aimlink" },
        { icon: <img src="https://31701441.s21i.faiusr.com/4/ABUIABAEGAAg59u5xwYorLuqggYwyAE4yAE!60x60.png" alt="LinkedIn" style={{ width: '20px', height: '20px' }} />, url: "https://www.linkedin.com/company/app-aim-link/?viewAsMember=true" },
        { icon: <img src="https://31701441.s21i.faiusr.com/4/ABUIABAEGAAg59u5xwYozKzIhQMwyAE4yAE!60x60.png" alt="Instagram" style={{ width: '20px', height: '20px' }} />, url: "https://www.instagram.com/aim.link/" },
        { icon: <img src="https://31701441.s21i.faiusr.com/4/ABUIABAEGAAgk-2ryAYo6afh_QUwyAE4yAE!60x60.png" alt="WhatsApp" style={{ width: '20px', height: '20px' }} />, url: "https://wa.me/qr/MXD7LEXHORRLK1" },
    ];

    return (
        <nav
            className={`fixed-top z-high transition-smooth ${scrolled ? 'glass-nav py-3' : 'bg-transparent py-5'}`}
        >
            <div className="container flex-between">
                <Link
                    to="/"
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        padding: '1rem 0',
                        transition: 'transform 0.3s ease',
                        zIndex: 1001
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                    <div style={{ display: 'grid', alignItems: 'center' }}>
                        {/* Preload both logos and transition opacity for instant switching */}
                        <img
                            src="/assets/logo_dark.png"
                            alt="aim.link logo"
                            style={{
                                height: 'clamp(1.9rem, 4.5vw, 2.55rem)',
                                width: 'auto',
                                maxWidth: 'min(11.5rem, 62vw)',
                                objectFit: 'contain',
                                display: 'block',
                                gridArea: '1/1',
                                opacity: theme === 'dark' ? 1 : 0,
                                transition: 'opacity 0.3s ease',
                            }}
                        />
                        <img
                            src="/assets/logo.png"
                            alt="aim.link logo"
                            style={{
                                height: 'clamp(1.9rem, 4.5vw, 2.55rem)',
                                width: 'auto',
                                maxWidth: 'min(11.5rem, 62vw)',
                                objectFit: 'contain',
                                display: 'block',
                                gridArea: '1/1',
                                opacity: theme === 'dark' ? 0 : 1,
                                transition: 'opacity 0.3s ease',
                            }}
                        />
                    </div>
                </Link>

                {/* Desktop Menu */}
                <div className="desktop-menu" style={{ display: 'flex', alignItems: 'center', gap: '1.75rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginRight: '0.5rem' }}>
                        {navLinks.map((link) => {
                            if (link.children) {
                                return (
                                    <div
                                        key={link.name}
                                        style={{ position: 'relative' }}
                                        onMouseEnter={() => setActiveDropdown(link.name)}
                                        onMouseLeave={() => setActiveDropdown(null)}
                                    >
                                        <button
                                            style={{
                                                background: 'none',
                                                border: 'none',
                                                fontSize: '0.9rem',
                                                fontWeight: 600,
                                                color: 'var(--color-text-muted)',
                                                cursor: 'pointer',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '0.25rem',
                                                padding: '0.5rem 0',
                                                transition: 'color 0.2s'
                                            }}
                                            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-primary)'}
                                            onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-muted)'}
                                        >
                                            {link.name} <ChevronDown size={14} />
                                        </button>

                                        <AnimatePresence>
                                            {activeDropdown === link.name && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: 10 }}
                                                    transition={{ duration: 0.2 }}
                                                    style={{
                                                        position: 'absolute',
                                                        top: '100%',
                                                        left: '50%',
                                                        transform: 'translateX(-50%)',
                                                        background: 'var(--color-surface)',
                                                        border: '1px solid var(--glass-border)',
                                                        borderRadius: '12px',
                                                        padding: '0.5rem',
                                                        minWidth: '180px',
                                                        boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
                                                        backdropFilter: 'blur(10px)',
                                                        zIndex: 100
                                                    }}
                                                >
                                                    {link.children.map((child) => (
                                                        child.external ? (
                                                            <a
                                                                key={child.name}
                                                                href={child.path}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                style={{
                                                                    display: 'block',
                                                                    padding: '0.75rem 1rem',
                                                                    fontSize: '0.9rem',
                                                                    color: 'var(--color-text)',
                                                                    borderRadius: '8px',
                                                                    transition: 'background 0.2s'
                                                                }}
                                                                onMouseEnter={(e) => {
                                                                    e.currentTarget.style.background = 'var(--color-primary-light)';
                                                                    e.currentTarget.style.color = 'var(--color-primary)';
                                                                }}
                                                                onMouseLeave={(e) => {
                                                                    e.currentTarget.style.background = 'transparent';
                                                                    e.currentTarget.style.color = 'var(--color-text)';
                                                                }}
                                                            >
                                                                {child.name}
                                                            </a>
                                                        ) : (
                                                            <Link
                                                                key={child.name}
                                                                to={child.path}
                                                                style={{
                                                                    display: 'block',
                                                                    padding: '0.75rem 1rem',
                                                                    fontSize: '0.9rem',
                                                                    color: 'var(--color-text)',
                                                                    borderRadius: '8px',
                                                                    transition: 'background 0.2s'
                                                                }}
                                                                onMouseEnter={(e) => {
                                                                    e.currentTarget.style.background = 'var(--color-primary-light)';
                                                                    e.currentTarget.style.color = 'var(--color-primary)';
                                                                }}
                                                                onMouseLeave={(e) => {
                                                                    e.currentTarget.style.background = 'transparent';
                                                                    e.currentTarget.style.color = 'var(--color-text)';
                                                                }}
                                                            >
                                                                {child.name}
                                                            </Link>
                                                        )
                                                    ))}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                );
                            }

                            return link.external ? (
                                <a
                                    key={link.name}
                                    href={link.path}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                        fontSize: '0.9rem',
                                        fontWeight: 600,
                                        color: 'var(--color-text-muted)',
                                        transition: 'color 0.2s'
                                    }}
                                    onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-primary)'}
                                    onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-muted)'}
                                >
                                    {link.name}
                                </a>
                            ) : (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    style={{
                                        fontSize: '0.9rem',
                                        fontWeight: 600,
                                        color: location.pathname === link.path ? 'var(--color-primary)' : 'var(--color-text-muted)',
                                        transition: 'color 0.2s'
                                    }}
                                    onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-primary)'}
                                    onMouseLeave={(e) => {
                                        if (location.pathname !== link.path) {
                                            e.currentTarget.style.color = 'var(--color-text-muted)';
                                        }
                                    }}
                                >
                                    {link.name}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Social Icons Container */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', borderLeft: '1px solid var(--color-border)', borderRight: '1px solid var(--color-border)', padding: '0 1.5rem' }}>
                        {socialLinks.map((social, i) => (
                            <a
                                key={i}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ color: 'var(--color-text-muted)', transition: 'all 0.3s ease' }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.color = 'var(--color-primary)';
                                    e.currentTarget.style.transform = 'translateY(-2px)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.color = 'var(--color-text-muted)';
                                    e.currentTarget.style.transform = 'translateY(0)';
                                }}
                            >
                                {social.icon}
                            </a>
                        ))}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <button
                            onClick={toggleTheme}
                            style={{
                                background: 'transparent',
                                border: '1px solid var(--color-border)',
                                borderRadius: '50%',
                                width: '36px',
                                height: '36px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                color: 'var(--color-text)',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--color-primary)'}
                            onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--color-border)'}
                            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                        >
                            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                        </button>

                        <a href="https://workmap.aim.link/signin" className="btn btn-primary" style={{ padding: '0.5rem 1.25rem', fontSize: '0.85rem' }}>
                            Get Started
                        </a>
                    </div>
                </div>

                {/* Mobile Menu Toggle */}
                <div className="mobile-menu" style={{ alignItems: 'center', gap: '1rem', zIndex: 1001 }}>
                    <button
                        onClick={toggleTheme}
                        style={{
                            background: 'transparent',
                            border: '1px solid var(--color-border)',
                            borderRadius: '50%',
                            width: '36px',
                            height: '36px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            color: 'var(--color-text)',
                            transition: 'all 0.3s ease'
                        }}
                    >
                        {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                    </button>
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        style={{
                            background: 'transparent',
                            border: 'none',
                            color: 'var(--color-text)',
                            cursor: 'pointer',
                            padding: '0.5rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ type: 'tween', duration: 0.3 }}
                        className="mobile-nav-overlay"
                    >
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            {navLinks.map((link) => {
                                if (link.children) {
                                    return (
                                        <div key={link.name} style={{ display: 'flex', flexDirection: 'column' }}>
                                            <div style={{
                                                fontSize: '1.25rem', // Reduced from 1.5rem
                                                fontWeight: 600,
                                                color: 'var(--color-text)',
                                                padding: '0.75rem 0', // Reduced padding
                                                borderBottom: '1px solid var(--color-border)',
                                                display: 'flex',
                                                justifyContent: 'space-between',
                                                alignItems: 'center'
                                            }}>
                                                {link.name}
                                                <ChevronDown size={18} />
                                            </div>
                                            <div style={{ paddingLeft: '1rem', display: 'flex', flexDirection: 'column' }}>
                                                {link.children.map(child => (
                                                    child.external ? (
                                                        <a
                                                            key={child.name}
                                                            href={child.path}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            style={{
                                                                fontSize: '1rem', // Reduced from 1.2rem
                                                                fontWeight: 500,
                                                                color: 'var(--color-text-muted)',
                                                                padding: '0.75rem 0',
                                                                borderBottom: '1px solid var(--glass-border)'
                                                            }}
                                                        >
                                                            {child.name}
                                                        </a>
                                                    ) : (
                                                        <Link
                                                            key={child.name}
                                                            to={child.path}
                                                            style={{
                                                                fontSize: '1rem', // Reduced from 1.2rem
                                                                fontWeight: 500,
                                                                color: 'var(--color-text-muted)',
                                                                padding: '0.75rem 0',
                                                                borderBottom: '1px solid var(--glass-border)'
                                                            }}
                                                        >
                                                            {child.name}
                                                        </Link>
                                                    )
                                                ))}
                                            </div>
                                        </div>
                                    );
                                }

                                return link.external ? (
                                    <a
                                        key={link.name}
                                        href={link.path}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{
                                            fontSize: '1.25rem', // Reduced from 1.5rem
                                            fontWeight: 600,
                                            color: 'var(--color-text)',
                                            padding: '0.75rem 0',
                                            borderBottom: '1px solid var(--color-border)'
                                        }}
                                    >
                                        {link.name}
                                    </a>
                                ) : (
                                    <Link
                                        key={link.name}
                                        to={link.path}
                                        style={{
                                            fontSize: '1.25rem', // Reduced from 1.5rem
                                            fontWeight: 600,
                                            color: location.pathname === link.path ? 'var(--color-primary)' : 'var(--color-text)',
                                            padding: '0.75rem 0',
                                            borderBottom: '1px solid var(--color-border)'
                                        }}
                                    >
                                        {link.name}
                                    </Link>
                                )
                            })}
                        </div>

                        <div style={{ marginTop: 'auto' }}>
                            <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '2rem', justifyContent: 'center' }}>
                                {socialLinks.map((social, i) => (
                                    <a
                                        key={i}
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{ color: 'var(--color-text-muted)', transition: 'color 0.3s' }}
                                    >
                                        {social.icon}
                                    </a>
                                ))}
                            </div>
                            <a href="https://workmap.aim.link/signin" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '1rem' }}>
                                Get Started
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
