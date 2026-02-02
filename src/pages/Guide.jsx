import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import { Menu, ChevronRight, ChevronDown } from 'lucide-react';
import sidebarData from '../docs/sidebar.json';
import { motion, AnimatePresence } from 'framer-motion';

const Guide = () => {
    const { docId } = useParams();
    const navigate = useNavigate();
    const [content, setContent] = useState('');
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [expandedCategories, setExpandedCategories] = useState({});

    // Simplify finding the active doc
    const activeDoc = useMemo(() => {
        if (!docId) return { ...sidebarData[0].pages[0], category: sidebarData[0].category };

        for (const cat of sidebarData) {
            const page = cat.pages.find(p => p.id === docId);
            if (page) return { ...page, category: cat.category };
        }
        return null;
    }, [docId]);

    // Redirect root /guide to the first page
    useEffect(() => {
        if (!docId && activeDoc) {
            navigate(`/guide/${activeDoc.id}`, { replace: true });
        }
    }, [docId, activeDoc, navigate]);

    // Load content
    useEffect(() => {
        const loadContent = async () => {
            if (!activeDoc) return;

            try {
                // Dynamic import of markdown files
                // Note: Vite requires glob import or explicit paths. 
                // We'll use a switch/map or a glob import approach.
                // For simplicity in this environment, let's assume we map paths to imports.
                const modules = import.meta.glob('../docs/**/*.md', { query: '?raw', import: 'default', eager: true });

                // Robust path matching: find key that ends with the sidebar file path
                const targetSuffix = activeDoc.file;
                const matchedKey = Object.keys(modules).find(key => key.endsWith(targetSuffix));

                if (matchedKey && modules[matchedKey]) {
                    setContent(modules[matchedKey]);
                } else {
                    console.error('Doc not found:', targetSuffix, 'Available keys:', Object.keys(modules));
                    setContent('# Document Not Found\n\nThe requested documentation file could not be loaded.');
                }
            } catch (error) {
                console.error('Error loading doc:', error);
                setContent('# Error loading document');
            }
        };

        loadContent();

        // Auto-expand the category of current doc
        if (activeDoc) {
            setExpandedCategories(prev => {
                if (prev[activeDoc.category]) return prev; // Avoid unnecessary state update
                return { ...prev, [activeDoc.category]: true };
            });
        }

        // Scroll to top
        window.scrollTo(0, 0);

    }, [activeDoc]); // Reduced dependencies to just activeDoc which is now memoized

    const toggleCategory = (catName) => {
        setExpandedCategories(prev => ({
            ...prev,
            [catName]: !prev[catName]
        }));
    };

    if (!activeDoc) return <div className="container" style={{ paddingTop: '6rem' }}>Loading...</div>;

    return (
        <div style={{ paddingTop: '5rem', minHeight: '100vh', background: 'var(--color-bg)' }}>
            <div className="container" style={{ display: 'flex', gap: '2rem', position: 'relative' }}>

                {/* Mobile Sidebar Toggle */}
                <button
                    className="mobile-only"
                    onClick={() => setIsSidebarOpen(true)}
                    style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 100, padding: '1rem', borderRadius: '50%', background: 'var(--color-primary)', border: 'none', color: 'white', boxShadow: '0 4px 12px rgba(0,0,0,0.3)' }}
                >
                    <Menu size={24} />
                </button>

                {/* Sidebar */}
                <aside
                    className={`glass guide-sidebar ${isSidebarOpen ? 'open' : ''}`}
                    style={{
                        width: '280px',
                        flexShrink: 0,
                        height: 'calc(100vh - 6rem)',
                        position: 'sticky',
                        top: '6rem',
                        overflowY: 'auto',
                        borderRadius: '1rem',
                        padding: '1.5rem',
                        background: 'var(--glass-bg)',
                        border: '1px solid var(--glass-border)'
                    }}
                >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Documentation</h3>
                        <button className="mobile-only" onClick={() => setIsSidebarOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--color-text)' }}>X</button>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {sidebarData.map((cat) => (
                            <div key={cat.category}>
                                <button
                                    onClick={() => toggleCategory(cat.category)}
                                    style={{
                                        width: '100%',
                                        textAlign: 'left',
                                        padding: '0.75rem',
                                        background: 'transparent',
                                        border: 'none',
                                        color: 'var(--color-text)',
                                        fontWeight: 600,
                                        cursor: 'pointer',
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        borderRadius: '0.5rem',
                                        transition: 'background 0.2s'
                                    }}
                                    onMouseEnter={(e) => e.currentTarget.style.background = 'var(--color-surface-hover)'}
                                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                                >
                                    {cat.category}
                                    <ChevronDown size={16} style={{ transform: expandedCategories[cat.category] ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }} />
                                </button>

                                <AnimatePresence>
                                    {expandedCategories[cat.category] && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            style={{ overflow: 'hidden' }}
                                        >
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', paddingLeft: '0.5rem', marginTop: '0.25rem' }}>
                                                {cat.pages.map(page => (
                                                    <Link
                                                        key={page.id}
                                                        to={`/guide/${page.id}`}
                                                        onClick={() => setIsSidebarOpen(false)}
                                                        style={{
                                                            padding: '0.5rem 0.75rem',
                                                            fontSize: '0.9rem',
                                                            color: docId === page.id ? 'var(--color-primary)' : 'var(--color-text-muted)',
                                                            borderLeft: docId === page.id ? '2px solid var(--color-primary)' : '2px solid transparent',
                                                            background: docId === page.id ? 'var(--color-primary-light)' : 'transparent',
                                                            textDecoration: 'none',
                                                            transition: 'all 0.2s',
                                                            borderRadius: '0 0.25rem 0.25rem 0'
                                                        }}
                                                    >
                                                        {page.title}
                                                    </Link>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>
                </aside>

                {/* Main Content */}
                <main style={{ flex: 1, minWidth: 0, paddingBottom: '4rem' }}>
                    <div
                        key={docId} // Force re-render on doc change to reset scroll etc
                        className="glass"
                        style={{ padding: '3rem', borderRadius: '1.5rem', border: '1px solid var(--glass-border)' }}
                    >
                        <div style={{ marginBottom: '2rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '1rem' }}>
                            <div style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <span>{activeDoc.category}</span>
                                <ChevronRight size={14} />
                                <span style={{ color: 'var(--color-primary)' }}>{activeDoc.title}</span>
                            </div>
                            <h1 style={{ fontSize: '2.5rem', fontWeight: 800 }}>{activeDoc.title}</h1>
                        </div>

                        <div className="markdown-content">
                            <ReactMarkdown
                                remarkPlugins={[remarkGfm]}
                                rehypePlugins={[rehypeRaw]}
                                components={{
                                    h1: ({ node, ...props }) => <h1 style={{ fontSize: '2rem', marginTop: '2rem', marginBottom: '1rem', fontWeight: 800 }} {...props} />,
                                    h2: ({ node, ...props }) => <h2 style={{ fontSize: '1.5rem', marginTop: '1.5rem', marginBottom: '0.75rem', fontWeight: 700, borderBottom: '1px solid var(--color-border)', paddingBottom: '0.5rem' }} {...props} />,
                                    h3: ({ node, ...props }) => <h3 style={{ fontSize: '1.25rem', marginTop: '1.25rem', marginBottom: '0.5rem', fontWeight: 600 }} {...props} />,
                                    p: ({ node, ...props }) => <p style={{ marginBottom: '1rem', lineHeight: 1.6, color: 'var(--color-text-muted)' }} {...props} />,
                                    ul: ({ node, ...props }) => <ul style={{ paddingLeft: '1.5rem', marginTop: '0.5rem', marginBottom: '1rem', color: 'var(--color-text-muted)' }} {...props} />,
                                    li: ({ node, ...props }) => <li style={{ marginBottom: '0.5rem', lineHeight: '1.6' }} {...props} />,
                                    a: ({ node, ...props }) => <a style={{ color: 'var(--color-primary)', textDecoration: 'underline' }} {...props} />,
                                    blockquote: ({ node, ...props }) => <blockquote style={{ borderLeft: '4px solid var(--color-primary)', paddingLeft: '1rem', fontStyle: 'italic', background: 'var(--color-surface)', padding: '1rem', borderRadius: '0.5rem', marginBottom: '1rem' }} {...props} />,
                                    img: ({ node, ...props }) => <img style={{ maxWidth: '100%', borderRadius: '0.5rem', margin: '1.5rem 0', border: '1px solid var(--color-border)' }} {...props} />
                                }}
                            >
                                {content}
                            </ReactMarkdown>
                        </div>
                    </div>
                </main>
            </div>

            <style>{`
                @media (max-width: 768px) {
                    .guide-sidebar {
                        position: fixed;
                        top: 0;
                        left: 0;
                        bottom: 0;
                        height: 100vh !important;
                        z-index: 1000;
                        transform: translateX(-110%);
                        transition: transform 0.3s ease;
                        background: var(--color-bg) !important;
                    }
                    .guide-sidebar.open {
                        transform: translateX(0);
                    }
                }
            `}</style>
        </div>
    );
};

export default Guide;
