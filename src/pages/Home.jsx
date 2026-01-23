import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle, Zap, Shield, BarChart, Users, ChevronRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import HeroBg from '../assets/hero-bg-flow.svg';
import HeroFg from '../assets/hero-fg-mindmap.svg';

const Home = () => {
    const [activeTab, setActiveTab] = useState(0);
    const { theme } = useTheme();

    const industries = [
        { name: "R&D Teams", icon: "https://31701441.s21i.faiusr.com/81/ABUIABBRGAAgz9ecvQYo7t-WuAI.svg" },
        { name: "Manufacturing", icon: "https://31701441.s21i.faiusr.com/81/ABUIABBRGAAgz9ecvQYo6I7o-Qc.svg" },
        { name: "Engineering & Construction", icon: "https://31701441.s21i.faiusr.com/81/ABUIABBRGAAgz9ecvQYo0K_qywE.svg" },
        { name: "Startups & SMEs", icon: "https://31701441.s21i.faiusr.com/81/ABUIABBRGAAgz9ecvQYoxNSz-wM.svg" },
        { name: "Multinational Teams", icon: "https://31701441.s21i.faiusr.com/81/ABUIABBRGAAgz9ecvQYovL-q0AM.svg" },
        { name: "Technology & IT", icon: "https://31701441.s21i.faiusr.com/81/ABUIABBRGAAgz9ecvQYorLHc_gM.svg" },
    ];

    const trustLogos = [
        "https://31701441.s21i.faiusr.com/4/ABUIABAEGAAgkNucvQYoqIGatQYw6AI4XQ.png",
        "https://31701441.s21i.faiusr.com/4/ABUIABAEGAAgkNucvQYowon4-gYwyAE4lAE.png",
        "https://31701441.s21i.faiusr.com/4/ABUIABAEGAAgkNucvQYo-Lj4igMw4AM4oAE.png",
        "https://31701441.s21i.faiusr.com/4/ABUIABAEGAAgkNucvQYopPSguQEw8AE4hwE.png",
        "https://31701441.s21i.faiusr.com/4/ABUIABAEGAAgkNucvQYokYy3sQQwgAE4qAE.png",
        "https://31701441.s21i.faiusr.com/4/ABUIABAEGAAgkNucvQYoqKuU5QQwkAM4VQ.png",
        "https://31701441.s21i.faiusr.com/4/ABUIABAEGAAgkNucvQYoxPHIwQIwkAE4qgE.png",
        "https://31701441.s21i.faiusr.com/4/ABUIABAEGAAgkNucvQYowpuBkwMwuAM4pgE.png",
        "https://31701441.s21i.faiusr.com/4/ABUIABAEGAAgkNucvQYov7DLbDCYAjikAQ.png",
    ];

    const featureTabs = [
        {
            title: "Mind Map",
            icon: "https://31701441.s21i.faiusr.com/81/ABUIABBRGAAgzNucvQYo3NLnvgI.svg",
            heading: "Visualize and Plan with Mind Maps",
            bullets: ["Collaborate seamlessly with dynamic mind maps.", "Turn ideas into actionable tasks with one click.", "Simplify complex project workflows for your team."],
            video: "https://31701441.s21i.faiusr.com/58/ABUIABA6GAAgkdycvQYo-dej5AQ.mp4"
        },
        {
            title: "Project Templates",
            icon: "https://31701441.s21i.faiusr.com/81/ABUIABBRGAAgzNucvQYoisKz8AI.svg",
            heading: "Jumpstart Projects with Smart Templates",
            bullets: ["Access industry-proven templates designed for diverse scenarios.", "Save time and reduce errors with built-in best practices.", "Customize templates to fit your team’s workflow."],
            video: "https://31701441.s21i.faiusr.com/58/ABUIABA6GAAgvdycvQYovNyLDw.mp4"
        },
        {
            title: "Project Views",
            icon: "https://31701441.s21i.faiusr.com/81/ABUIABBRGAAgzNucvQYo-_WZ0AY.svg",
            heading: "See the Big Picture with Custom Views",
            bullets: ["Choose from Gantt charts, Kanban boards, and tables.", "Get real-time updates on project progress and deadlines.", "Adjust views to match your team’s work style."],
            video: "https://31701441.s21v.faiusr.com/58/ABUIABA6GAAg7Y2ovQYo2quWag.mp4"
        },
        {
            title: "Integrated Tools",
            icon: "https://31701441.s21i.faiusr.com/81/ABUIABBRGAAgzNucvQYo-MuVqwE.svg",
            heading: "One Platform, Every Tool You Need",
            bullets: ["Manage tasks, documents, and communication in one place.", "Eliminate tool switching and streamline workflows.", "Keep your entire team aligned and focused."],
            video: "https://31701441.s21v.faiusr.com/58/ABUIABA6GAAgku2xvQYorP7zfg.mp4"
        }
    ];

    return (
        <div style={{ overflowX: 'hidden' }}>
            <section style={{
                paddingTop: '5rem',
                paddingBottom: '3rem',
                position: 'relative',
                background: theme === 'dark' ? 'var(--color-bg)' : '#ffffff',
                overflow: 'hidden'
            }}>
                {/* Background Decorative Elements */}
                <div style={{ position: 'absolute', top: '10%', left: '5%', width: '300px', height: '300px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)', filter: 'blur(60px)', animation: 'float 8s ease-in-out infinite', zIndex: 0 }} />
                <div style={{ position: 'absolute', bottom: '10%', right: '5%', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(6,182,212,0.15) 0%, transparent 70%)', filter: 'blur(60px)', animation: 'float 10s ease-in-out infinite 2s', zIndex: 0 }} />

                <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                    <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            style={{
                                fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                                fontWeight: 800,
                                lineHeight: 1.15,
                                marginBottom: '1.5rem',
                                letterSpacing: '-0.02em'
                            }}
                        >
                            It is your <span className="text-gradient">Mindmap</span>,<br />
                            also team's <span className="text-gradient">Workmap.</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1, transition: { delay: 0.3 } }}
                            style={{
                                fontSize: 'clamp(1rem, 2vw, 1.25rem)',
                                color: 'var(--color-text-muted)',
                                marginBottom: '2.5rem',
                                lineHeight: 1.6,
                                maxWidth: '600px',
                                margin: '0 auto 2.5rem'
                            }}
                        >
                            The all-in-one platform to make your project <span style={{ color: 'var(--color-text)', fontWeight: 700 }}>Efficient</span> and <span style={{ color: 'var(--color-text)', fontWeight: 700 }}>Profitable</span>.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '5rem', flexWrap: 'wrap' }}
                        >
                            <a href="https://app.aim.link/login" className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.05rem' }}>
                                Get Started Free
                            </a>
                            <a href="#features" className="btn btn-outline" style={{ padding: '1rem 2.5rem', fontSize: '1.05rem' }}>
                                Watch Demo
                            </a>
                        </motion.div>

                        <div style={{ marginBottom: '5rem' }}>
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.6 }}
                                style={{
                                    fontSize: '0.85rem',
                                    fontWeight: 600,
                                    color: 'var(--color-text-muted)',
                                    marginBottom: '2rem',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.1em'
                                }}
                            >
                                Trusted by teams in
                            </motion.p>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1.25rem', maxWidth: '900px', margin: '0 auto' }}>
                                {industries.map((industry, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.7 + (0.08 * i), duration: 0.5 }}
                                        whileHover={{ y: -5, scale: 1.05 }}
                                        className="glass"
                                        style={{
                                            padding: '1rem 0.75rem',
                                            borderRadius: '0.875rem',
                                            textAlign: 'center',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center',
                                            gap: '0.6rem',
                                            transition: 'all 0.3s ease'
                                        }}
                                    >
                                        <img src={industry.icon} alt={industry.name} style={{ width: '24px', height: '24px' }} />
                                        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-text-muted)', lineHeight: 1.3 }}>{industry.name}</div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', width: '100%' }}>
                            <motion.div
                                initial={{ opacity: 0, y: 40 }}
                                animate={{ opacity: 1, y: 0, transition: { delay: 0.8, duration: 0.8 } }}
                                style={{ position: 'relative', width: '100%', maxWidth: '1100px', margin: '0 auto' }}
                            >
                                <img
                                    src={HeroBg}
                                    alt="Aimlink Platform Flow"
                                    style={{ width: '100%', height: 'auto', borderRadius: '1rem', boxShadow: '0 20px 60px rgba(0,0,0,0.15)', display: 'block' }}
                                />
                                <div
                                    className="desktop-only"
                                    style={{
                                        position: 'absolute',
                                        top: '15%',
                                        right: '-5%',
                                        width: '45%',
                                        zIndex: 2,
                                        transform: 'rotate(2deg)',
                                        filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.2))'
                                    }}
                                >
                                    <motion.img
                                        initial={{ opacity: 0, x: 20, rotate: 0 }}
                                        animate={{ opacity: 1, x: 0, rotate: 2 }}
                                        transition={{ delay: 1.2, duration: 0.6 }}
                                        src={HeroFg}
                                        alt="Mind Map Overlay"
                                        style={{ width: '100%', height: 'auto' }}
                                    />
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Section - Updated with accurate icons */}
            <motion.section
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                style={{ padding: '6rem 0', background: 'var(--color-bg)' }}
            >
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Why Choose <span className="text-gradient">aim.link</span>?</h2>
                        <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem' }}>Trusted by 2,000+ teams worldwide</p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', maxWidth: '1400px', margin: '0 auto' }}>
                        {[
                            {
                                color: '#818cf8',
                                t: "AI Insights",
                                desc: "Leverage AI-driven insights to predict project bottlenecks, optimize resource allocation, and make data-backed decisions that keep your team ahead.",
                                img: "https://31701441.s21i.faiusr.com/81/ABUIABBRGAAgrtucvQYohZCM9AI.svg"
                            },
                            {
                                color: '#2dd4bf',
                                t: "Dynamic Tools",
                                desc: "From mind maps to Gantt charts, switch between views seamlessly. Our adaptive tools grow with your project's complexity and team's needs.",
                                img: "https://31701441.s21i.faiusr.com/81/ABUIABBRGAAgrducvQYo6LGjgAM.svg"
                            },
                            {
                                color: '#f472b6',
                                t: "SME Focus",
                                desc: "Built specifically for small and medium enterprises. Get enterprise-grade features without the enterprise-level complexity or cost.",
                                img: "https://31701441.s21i.faiusr.com/81/ABUIABBRGAAgs9ucvQYoiPD5zQE.svg"
                            },
                            {
                                color: '#fb923c',
                                t: "Global Collaboration",
                                desc: "Connect teams across time zones with real-time updates, multi-language support, and cloud-based accessibility from anywhere in the world.",
                                img: "https://31701441.s21i.faiusr.com/81/ABUIABBRGAAgrtucvQYo9vzLywU.svg"
                            },
                            {
                                color: '#4ade80',
                                t: "Custom Integrations",
                                desc: "Seamlessly integrate with your existing tools. Connect with Slack, Microsoft Teams, Google Workspace, and hundreds of other platforms.",
                                img: "https://31701441.s21i.faiusr.com/81/ABUIABBRGAAgr9ucvQYowcDgkQc.svg"
                            }
                        ].map((card, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ delay: i * 0.1, duration: 0.5 }}
                                whileHover={{ scale: 1.02, y: -8 }}
                                className="glass"
                                style={{
                                    borderRadius: '1.5rem',
                                    padding: '2rem',
                                    textAlign: 'left',
                                    background: `linear-gradient(135deg, ${card.color}08 0%, transparent 100%)`,
                                    border: `1px solid ${card.color}30`,
                                    cursor: 'pointer',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '1.5rem'
                                }}
                            >
                                <div style={{
                                    width: '80px',
                                    height: '80px',
                                    borderRadius: '1rem',
                                    background: `${card.color}15`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    padding: '1rem'
                                }}>
                                    <img src={card.img} alt={card.t} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: card.color, marginBottom: '0.75rem' }}>{card.t}</h3>
                                    <p style={{ fontSize: '0.95rem', lineHeight: '1.6', color: 'var(--color-text-muted)', margin: 0 }}>{card.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Trusted Partners Section */}
                    <div style={{ marginTop: '8rem' }}>
                        <h3 style={{ textAlign: 'center', fontSize: '1.25rem', fontWeight: 600, color: 'var(--color-text-muted)', marginBottom: '3rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Trusted by Leading Organizations</h3>
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                justifyContent: 'center',
                                alignItems: 'center',
                                gap: '3rem 4rem',
                                padding: '2rem'
                            }}
                        >
                            {trustLogos.map((logo, i) => (
                                <motion.img
                                    key={i}
                                    src={logo}
                                    alt={`Partner ${i + 1}`}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.05, duration: 0.3 }}
                                    whileHover={{ scale: 1.1 }}
                                    style={{
                                        height: '40px',
                                        maxWidth: '140px',
                                        objectFit: 'contain',
                                        transition: 'all 0.3s ease',
                                        cursor: 'pointer'
                                    }}
                                />
                            ))}
                        </motion.div>
                    </div>
                </div>
            </motion.section>

            {/* Features Tabs Section */}
            <motion.section
                id="features"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                style={{ padding: '8rem 0', background: 'rgba(255,255,255,0.01)' }}
            >
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '4rem', maxWidth: '700px', margin: '0 auto 4rem' }}>
                        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1rem', fontWeight: 800 }}>All-in-One Platform</h2>
                        <p style={{ fontSize: '1.15rem', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>Simplify Complex Projects with Intuitive Tools</p>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '4rem', flexWrap: 'wrap' }}>
                        {featureTabs.map((tab, i) => (
                            <motion.button
                                key={i}
                                onClick={() => setActiveTab(i)}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.98 }}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    padding: '1rem 2rem',
                                    borderRadius: '50px',
                                    background: activeTab === i ? 'linear-gradient(135deg, var(--color-primary) 0%, #818cf8 100%)' : 'rgba(255,255,255,0.05)',
                                    color: activeTab === i ? 'white' : 'var(--color-text-muted)',
                                    border: activeTab === i ? 'none' : '1px solid rgba(255,255,255,0.1)',
                                    fontSize: '1rem',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                    boxShadow: activeTab === i ? '0 10px 30px -5px rgba(99,102,241,0.6)' : 'none'
                                }}
                            >
                                <img src={tab.icon} alt="" style={{ width: '22px', height: '22px', filter: activeTab === i ? 'brightness(0) invert(1)' : 'none' }} />
                                {tab.title}
                            </motion.button>
                        ))}
                    </div>

                    <div className="glass" style={{
                        padding: 'clamp(2rem, 4vw, 3.5rem)',
                        borderRadius: '2rem',
                        border: '1px solid rgba(255,255,255,0.08)',
                        boxShadow: '0 30px 60px rgba(0,0,0,0.15)',
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                        gap: '4rem',
                        alignItems: 'center'
                    }}>
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{ duration: 0.4 }}
                            >
                                <h3 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', marginBottom: '2rem', lineHeight: 1.2, fontWeight: 700 }}>{featureTabs[activeTab].heading}</h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
                                    {featureTabs[activeTab].bullets.map((bullet, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: i * 0.1 }}
                                            style={{ display: 'flex', alignItems: 'flex-start', gap: '1.25rem', color: 'var(--color-text-muted)', fontSize: '1.05rem', lineHeight: 1.6 }}
                                        >
                                            <div style={{ color: 'var(--color-primary)', flexShrink: 0, marginTop: '0.1rem' }}><CheckCircle size={24} /></div>
                                            <span>{bullet}</span>
                                        </motion.div>
                                    ))}
                                </div>
                                <div style={{ marginTop: '3rem' }}>
                                    <a href="https://app.aim.link/login" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.05rem' }}>Start Using Now</a>
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        <motion.div
                            key={`video-${activeTab}`}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                            style={{ borderRadius: '1.5rem', overflow: 'hidden', boxShadow: '0 30px 60px rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)' }}
                        >
                            <video key={featureTabs[activeTab].video} src={featureTabs[activeTab].video} autoPlay muted loop playsInline style={{ width: '100%', display: 'block' }} />
                        </motion.div>
                    </div>
                </div>
            </motion.section>

            {/* AI Integration Section */}
            <motion.section
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                style={{ padding: '6rem 0' }}
            >
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '4rem', alignItems: 'center' }}>
                        <div style={{ position: 'relative' }}>
                            <div style={{ borderRadius: '1.5rem', overflow: 'hidden', border: '1px solid var(--color-border)', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
                                <video src="https://31701441.s21i.faiusr.com/58/ABUIABA6GAAgkdycvQYo-dej5AQ.mp4" autoPlay muted loop playsInline style={{ width: '100%', display: 'block' }} />
                            </div>
                        </div>
                        <div>
                            <div style={{ display: 'inline-block', padding: '0.4rem 1rem', borderRadius: '50px', background: 'rgba(99,102,241,0.1)', color: 'var(--color-primary)', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1.5rem' }}>AI Powered</div>
                            <h2 style={{ fontSize: '2.75rem', marginBottom: '1.5rem', lineHeight: 1.1 }}>Smarter Decisions,<br />Faster Results</h2>
                            <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem', lineHeight: 1.7, marginBottom: '2rem' }}>
                                Leverage AI-driven insights to predict project bottlenecks and optimize resource allocation in real-time.
                            </p>
                            <div style={{ display: 'grid', gap: '2rem' }}>
                                {[
                                    { t: "Predictive Planning", d: "Adjust proactively with AI-based forecasting." },
                                    { t: "Real-Time Tracking", d: "Track costs and budgets dynamically." }
                                ].map((item, i) => (
                                    <div key={i} style={{ display: 'flex', gap: '1.5rem' }}>
                                        <div className="flex-center" style={{ width: '56px', height: '56px', borderRadius: '1rem', background: 'rgba(255,255,255,0.05)', color: 'var(--color-primary)' }}>
                                            <Zap size={24} />
                                        </div>
                                        <div>
                                            <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{item.t}</h4>
                                            <p style={{ color: 'var(--color-text-muted)' }}>{item.d}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </motion.section>

            {/* Final CTA */}
            <section style={{ padding: '8rem 0', position: 'relative', textAlign: 'center', background: 'var(--color-bg)' }}>
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6 }}
                        style={{ maxWidth: '800px', margin: '0 auto' }}
                    >
                        <h2 style={{ fontSize: '3.5rem', marginBottom: '2rem', letterSpacing: '-0.02em' }}>Ready to Transform?</h2>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                            <a href="https://app.aim.link/login" className="btn btn-primary" style={{ padding: '1rem 3rem', fontSize: '1.1rem' }}>
                                Start Free Trial Today
                            </a>
                            <a href="https://app.aim.link/login" className="btn btn-outline" style={{ padding: '1rem 3rem', fontSize: '1.1rem' }}>
                                Request Demo
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Home;
