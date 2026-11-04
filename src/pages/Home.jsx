import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Zap, BarChart, Users, Network, CalendarClock, Timer, Sparkles } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useFocusingFloat } from '../context/FocusingFloatContext';

const APP_SIGNIN = 'https://workmap.aim.link/signin';

const Home = () => {
    const [activeTab, setActiveTab] = useState(0);
    const [heroActiveShot, setHeroActiveShot] = useState(null); // 'wbs' | 'flow' | null
    const { theme } = useTheme();
    const { compact: focusCompact, setCompact: setFocusCompact, expandRequestId } = useFocusingFloat();
    const FOCUSING_TAB = 2;
    const prevTabRef = useRef(activeTab);

    // Switch to Focusing before paint so the embed slot exists for full mode.
    useLayoutEffect(() => {
        if (expandRequestId <= 0) return;
        setActiveTab(FOCUSING_TAB);
    }, [expandRequestId]);

    useEffect(() => {
        if (expandRequestId <= 0) return;
        const section = document.getElementById('features');
        section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, [expandRequestId]);

    // Only collapse when leaving the Focusing tab — not while expand is switching tabs.
    useEffect(() => {
        const prev = prevTabRef.current;
        prevTabRef.current = activeTab;
        if (prev === FOCUSING_TAB && activeTab !== FOCUSING_TAB) {
            setFocusCompact(true);
        }
    }, [activeTab, setFocusCompact]);

    const industries = [
        { name: "R&D Teams", icon: "https://31701441.s21i.faiusr.com/81/ABUIABBRGAAgz9ecvQYo7t-WuAI.svg" },
        { name: "Manufacturing", icon: "https://31701441.s21i.faiusr.com/81/ABUIABBRGAAgz9ecvQYo6I7o-Qc.svg" },
        { name: "Engineering & Construction", icon: "https://31701441.s21i.faiusr.com/81/ABUIABBRGAAgz9ecvQYo0K_qywE.svg" },
        { name: "Startups & SMEs", icon: "https://31701441.s21i.faiusr.com/81/ABUIABBRGAAgz9ecvQYoxNSz-wM.svg" },
        { name: "Multinational Teams", icon: "https://31701441.s21i.faiusr.com/81/ABUIABBRGAAgz9ecvQYovL-q0AM.svg" },
        { name: "Technology & IT", icon: "https://31701441.s21i.faiusr.com/81/ABUIABBRGAAgz9ecvQYorLHc_gM.svg" },
    ];

    const whyCards = [
        {
            color: '#818cf8',
            title: "WBS map",
            desc: "Decompose goals into phases, streams & tasks",
            longDesc: "Hierarchy-first planning with Auto layout, assignees and date tags on nodes, then publish into Projects—or revise with AI on the same canvas.",
            icon: Network
        },
        {
            color: '#fb923c',
            title: "Flow map",
            desc: "Same plan on a week / day time grid",
            longDesc: "Bars sit on a real calendar axis with section color wash, dependency arcs, Now line, and Tidy that reflows without rewriting content.",
            icon: CalendarClock
        },
        {
            color: '#f59e0b',
            title: "Focusing",
            desc: "Make every minute count",
            longDesc: "Analog dial with FOCUS / BREAK lengths, pause / reset, moment notes, plus full float or mini modes—try the live demo on this page.",
            icon: Timer
        },
        {
            color: '#a78bfa',
            title: "AI Work Map",
            desc: "Generate, then revise in place",
            longDesc: "Describe goals and standards; expand a full map. Keep asking AI to revise—History keeps prior versions while you stay on canvas.",
            icon: Sparkles
        },
        {
            color: '#60a5fa',
            title: "One plan, three lenses",
            desc: "WBS ↔ Flow ↔ Focus without retyping",
            longDesc: "Structure, timing, and deep work share the same tasks—switch lenses instead of rebuilding the plan in another tool.",
            icon: Users
        }
    ];

    const featureTabs = [
        {
            title: "WBS map",
            icon: Network,
            heading: "Break the work down—before you schedule it",
            bullets: [
                "Phases → streams → tasks with clear parent / child structure and Auto layout when trees get dense.",
                "Put ownership and timing on nodes (@assignee, start–due tags) while you still outline.",
                "Generate from AI prompts or build by hand; revise with “Ask AI…” and keep History—then publish into a Project."
            ],
            image: "/images/marketing/hero-wbs.png?v=hires"
        },
        {
            title: "Flow map",
            icon: CalendarClock,
            heading: "Arrange the same plan on a trusted time grid",
            bullets: [
                "Place stream frames and task bars on week or day columns—length and position show duration at a glance.",
                "Section color wash and curved dependency links keep phases and blockers readable across the timeline.",
                "Tidy canvas, zoom grain, and Now orientation so long plans stay honest—no stitching screenshots, one continuous canvas."
            ],
            image: "/images/marketing/hero-flow.png?v=hires"
        },
        {
            title: "Focusing",
            icon: Timer,
            heading: "Protect deep work on the task in hand",
            bullets: [
                "Bind Focusing to a Todo task; set FOCUS and BREAK lengths on one slider.",
                "Watch remaining and elapsed on the dial; pause, resume, reset, or leave a moment note.",
                "Switch full float ↔ mini so the clock stays with you while the map or list stays open—try it live here (demo only, nothing saved)."
            ],
            image: null
        }
    ];

    return (
        <div style={{ overflowX: 'hidden' }}>
            <section style={{
                /* Was 10rem; ~1/3, but keep enough clearance under fixed nav */
                paddingTop: 'max(4.75rem, calc(10rem / 3))',
                paddingBottom: '3rem',
                position: 'relative',
                background: theme === 'dark' ? 'var(--color-bg)' : '#ffffff',
                overflow: 'hidden'
            }}>
                <div style={{ position: 'absolute', top: '10%', left: '5%', width: 'clamp(200px, 30vw, 300px)', height: 'clamp(200px, 30vw, 300px)', borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)', filter: 'blur(60px)', animation: 'float 8s ease-in-out infinite', zIndex: 0 }} />
                <div style={{ position: 'absolute', bottom: '10%', right: '5%', width: 'clamp(250px, 40vw, 400px)', height: 'clamp(250px, 40vw, 400px)', borderRadius: '50%', background: 'radial-gradient(circle, rgba(6,182,212,0.15) 0%, transparent 70%)', filter: 'blur(60px)', animation: 'float 10s ease-in-out infinite 2s', zIndex: 0 }} />

                <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                    <div style={{ textAlign: 'center', maxWidth: '1000px', margin: '0 auto' }}>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            style={{
                                fontSize: 'clamp(2rem, 6vw, 4.5rem)',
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
                                fontSize: 'clamp(0.9rem, 2vw, 1.25rem)',
                                color: 'var(--color-text-muted)',
                                marginBottom: '2.5rem',
                                lineHeight: 1.7,
                                maxWidth: '720px',
                                margin: '0 auto 2.5rem'
                            }}
                        >
                            <strong style={{ color: 'var(--color-text)' }}>aim.link</strong> helps teams
                            <br />
                            decompose on <strong style={{ color: 'var(--color-text)', fontWeight: 700 }}>WBS map</strong>,
                            {' '}arrange on <strong style={{ color: 'var(--color-text)', fontWeight: 700 }}>Flow map</strong>,
                            {' '}and focus with <strong style={{ color: 'var(--color-text)', fontWeight: 700 }}>Focusing</strong>—
                            <br />
                            three capabilities for project plan.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '3rem', flexWrap: 'wrap' }}
                        >
                            <a href={APP_SIGNIN} className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.05rem' }}>
                                Get Started Free
                            </a>
                            <a href="#features" className="btn btn-outline" style={{ padding: '1rem 2.5rem', fontSize: '1.05rem' }}>
                                See WBS, Flow & Focusing
                            </a>
                        </motion.div>

                        <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', width: '100%', marginBottom: '4rem' }}>
                            <motion.div
                                initial={{ opacity: 0, y: 40 }}
                                animate={{ opacity: 1, y: 0, transition: { delay: 0.65, duration: 0.8 } }}
                                className="hero-shot-stack"
                            >
                                <motion.div
                                    className={`hero-shot-stack__back${heroActiveShot === 'wbs' ? ' is-active' : ''}`}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{
                                        opacity: 1,
                                        y: heroActiveShot === 'wbs' ? -12 : 0,
                                        scale: heroActiveShot === 'wbs' ? 1.04 : 1,
                                        zIndex: heroActiveShot === 'wbs' ? 8 : 1,
                                    }}
                                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                                    onHoverStart={() => setHeroActiveShot('wbs')}
                                    onHoverEnd={() => setHeroActiveShot((s) => (s === 'wbs' ? null : s))}
                                    onTapStart={() => setHeroActiveShot('wbs')}
                                    onTapCancel={() => setHeroActiveShot((s) => (s === 'wbs' ? null : s))}
                                    onPointerLeave={() => setHeroActiveShot((s) => (s === 'wbs' ? null : s))}
                                >
                                    <img
                                        className="product-shot"
                                        src="/images/marketing/hero-wbs.png?v=hires"
                                        alt="WBS map — Project_Plan_Generated breakdown"
                                        width={3290}
                                        height={1916}
                                        decoding="async"
                                        draggable={false}
                                    />
                                </motion.div>
                                <motion.div
                                    className={`hero-shot-stack__front${heroActiveShot === 'flow' ? ' is-active' : ''}`}
                                    initial={{ opacity: 0, y: 16 }}
                                    animate={{
                                        opacity: 1,
                                        y: heroActiveShot === 'flow' ? -12 : 0,
                                        scale: heroActiveShot === 'flow' ? 1.04 : 1,
                                        zIndex: heroActiveShot === 'flow' ? 8 : 2,
                                    }}
                                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                                    onHoverStart={() => setHeroActiveShot('flow')}
                                    onHoverEnd={() => setHeroActiveShot((s) => (s === 'flow' ? null : s))}
                                    onTapStart={() => setHeroActiveShot('flow')}
                                    onTapCancel={() => setHeroActiveShot((s) => (s === 'flow' ? null : s))}
                                    onPointerLeave={() => setHeroActiveShot((s) => (s === 'flow' ? null : s))}
                                >
                                    <img
                                        className="product-shot"
                                        src="/images/marketing/hero-flow.png?v=hires"
                                        alt="Flow map Schedule — streams on a week timeline"
                                        width={3290}
                                        height={1916}
                                        decoding="async"
                                        draggable={false}
                                    />
                                </motion.div>
                            </motion.div>
                        </div>

                        <div style={{ marginBottom: '2rem' }}>
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.75 }}
                                style={{
                                    fontSize: '0.85rem',
                                    fontWeight: 600,
                                    color: 'var(--color-text-muted)',
                                    marginBottom: '2rem',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.1em'
                                }}
                            >
                                Built for teams in
                            </motion.p>
                            <div
                                style={{
                                    display: 'flex',
                                    flexWrap: 'nowrap',
                                    justifyContent: 'flex-start',
                                    gap: '1rem',
                                    maxWidth: '100vw',
                                    margin: '0 -1.5rem',
                                    padding: '0 1.5rem 1.5rem',
                                    overflowX: 'auto',
                                    WebkitOverflowScrolling: 'touch',
                                    scrollbarWidth: 'none',
                                    msOverflowStyle: 'none'
                                }}
                            >
                                <div style={{ flex: '0 0 auto', width: 'max(0px, calc(50% - 600px))' }} />
                                {industries.map((industry, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.85 + (0.05 * i), duration: 0.5 }}
                                        whileHover={{ y: -5, scale: 1.05 }}
                                        className="glass"
                                        style={{
                                            flex: '1 1 0px',
                                            minWidth: '120px',
                                            maxWidth: '160px',
                                            padding: '0.75rem 0.25rem',
                                            borderRadius: '1rem',
                                            textAlign: 'center',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center',
                                            gap: '0.4rem',
                                            transition: 'all 0.3s ease'
                                        }}
                                    >
                                        <img src={industry.icon} alt={industry.name} style={{ width: '30px', height: '30px' }} />
                                        <div style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--color-text-muted)', lineHeight: 1.2 }}>{industry.name}</div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <motion.section
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                style={{ padding: '6rem 0', background: 'var(--color-bg)' }}
            >
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <h2 style={{ fontSize: 'clamp(1.75rem, 5vw, 2.5rem)', marginBottom: '1rem' }}>Why Choose <span className="text-gradient">aim.link</span>?</h2>
                        <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem' }}>
                            WBS map for breakdown. Flow map for schedule &amp; sequence. Focusing for deep work.
                        </p>
                    </div>

                    <div style={{
                        position: 'relative',
                        width: '100%',
                        overflow: 'hidden',
                        maskImage: 'linear-gradient(to right, transparent, black 5%, black 95%, transparent)',
                        WebkitMaskImage: 'linear-gradient(to right, transparent, black 5%, black 95%, transparent)',
                        padding: '1rem 0'
                    }}>
                        <motion.div
                            animate={{ x: ["0%", "-50%"] }}
                            transition={{
                                repeat: Infinity,
                                ease: "linear",
                                duration: 30,
                            }}
                            style={{
                                display: 'flex',
                                gap: '1.5rem',
                                width: 'max-content',
                                paddingLeft: '1rem'
                            }}
                        >
                            {[...Array(2)].map((_, setIndex) => (
                                <React.Fragment key={setIndex}>
                                    {whyCards.map((card, i) => (
                                        <motion.div
                                            key={`${setIndex}-${i}`}
                                            className="glass"
                                            whileHover="hover"
                                            initial="rest"
                                            animate="rest"
                                            style={{
                                                width: '240px',
                                                flexShrink: 0,
                                                borderRadius: '1.5rem',
                                                padding: '1.25rem',
                                                textAlign: 'left',
                                                background: `linear-gradient(135deg, ${card.color}08 0%, transparent 100%)`,
                                                border: `1px solid ${card.color}30`,
                                                display: 'flex',
                                                flexDirection: 'column',
                                                gap: '0.75rem',
                                                cursor: 'pointer',
                                                position: 'relative',
                                                overflow: 'hidden'
                                            }}
                                        >
                                            <div style={{
                                                width: '40px',
                                                height: '40px',
                                                borderRadius: '0.75rem',
                                                background: `${card.color}15`,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                color: card.color
                                            }}>
                                                <card.icon size={22} />
                                            </div>
                                            <div>
                                                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: card.color, marginBottom: '0.25rem' }}>{card.title}</h3>
                                                <p style={{ fontSize: '0.8rem', lineHeight: '1.4', color: 'var(--color-text-muted)', margin: 0 }}>{card.desc}</p>
                                                <motion.div
                                                    variants={{
                                                        rest: { height: 0, opacity: 0, marginTop: 0 },
                                                        hover: { height: 'auto', opacity: 1, marginTop: '0.5rem' }
                                                    }}
                                                    transition={{ duration: 0.3 }}
                                                >
                                                    <p style={{ fontSize: '0.75rem', color: 'var(--color-text)', lineHeight: '1.5' }}>
                                                        {card.longDesc}
                                                    </p>
                                                </motion.div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </React.Fragment>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </motion.section>

            <motion.section
                id="features"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                style={{ padding: '6rem 0', background: 'var(--color-bg)' }}
            >
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '2.5rem', maxWidth: '720px', margin: '0 auto 2.5rem' }}>
                        <h2 style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)', marginBottom: '0.75rem', fontWeight: 800, lineHeight: 1.2 }}>
                            Three capabilities.<br />
                            <a href={APP_SIGNIN.replace('/signin', '')} style={{ color: 'inherit', textDecoration: 'none' }}>
                                Workmap.aim.link
                            </a>
                        </h2>
                        <p style={{ fontSize: '1.15rem', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
                            Decompose on WBS map, arrange on Flow map, protect deep work with Focusing—product shots for maps, live Focusing float you can try.
                        </p>
                    </div>

                    <div className="feature-tabs-container" style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                        {featureTabs.map((tab, i) => (
                            <motion.button
                                key={i}
                                onClick={() => setActiveTab(i)}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.98 }}
                                className={`feature-tab-btn ${activeTab === i ? 'feature-tab-active' : ''}`}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    padding: '1rem 2rem',
                                    borderRadius: '50px',
                                    background: activeTab === i ? 'linear-gradient(135deg, var(--color-primary) 0%, #818cf8 100%)' : 'var(--glass-bg)',
                                    color: activeTab === i ? 'white' : 'var(--color-text-muted)',
                                    border: activeTab === i ? 'none' : '1px solid var(--color-border)',
                                    fontSize: '1rem',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                    boxShadow: activeTab === i ? '0 10px 30px -5px rgba(99,102,241,0.6)' : 'none'
                                }}
                            >
                                <tab.icon size={20} />
                                <span className="feature-tab-label">{tab.title}</span>
                            </motion.button>
                        ))}
                    </div>

                    <div className="glass grid-responsive" style={{
                        padding: 'clamp(1.25rem, 3vw, 3rem)',
                        borderRadius: '2rem',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.3)',
                        alignItems: 'flex-start',
                        overflow: 'hidden'
                    }}>
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                                drag="x"
                                dragConstraints={{ left: 0, right: 0 }}
                                dragElastic={0.2}
                                onDragEnd={(e, { offset }) => {
                                    const swipeSensitivity = 50;
                                    if (offset.x < -swipeSensitivity) {
                                        if (activeTab < featureTabs.length - 1) setActiveTab(activeTab + 1);
                                    } else if (offset.x > swipeSensitivity) {
                                        if (activeTab > 0) setActiveTab(activeTab - 1);
                                    }
                                }}
                                style={{ touchAction: 'pan-y' }}
                            >
                                <h3 style={{ fontSize: 'clamp(1.25rem, 4vw, 2.25rem)', marginBottom: '1rem', lineHeight: 1.2, fontWeight: 700 }}>{featureTabs[activeTab].heading}</h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                    {featureTabs[activeTab].bullets.map((bullet, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: i * 0.1 }}
                                            style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', color: 'var(--color-text-muted)', fontSize: '0.9rem', lineHeight: 1.4 }}
                                        >
                                            <div style={{ color: 'var(--color-primary)', flexShrink: 0, marginTop: '0.1rem' }}><CheckCircle size={18} /></div>
                                            <span>{bullet}</span>
                                        </motion.div>
                                    ))}
                                </div>
                                <div style={{ marginTop: '1.5rem' }}>
                                    <a href={APP_SIGNIN} className="btn btn-primary" style={{ padding: '0.75rem 1.5rem', fontSize: '0.9rem' }}>Open workmap.aim.link</a>
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        <motion.div
                            key={`panel-${activeTab}`}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                            style={
                                activeTab === FOCUSING_TAB
                                    ? {
                                        display: 'flex',
                                        justifyContent: 'center',
                                        alignItems: 'flex-start',
                                        minHeight: focusCompact ? 120 : 640,
                                        background: 'transparent',
                                        border: 'none',
                                        boxShadow: 'none',
                                    }
                                    : {
                                        borderRadius: '12px',
                                        overflow: 'visible',
                                        background: 'transparent',
                                        boxShadow: 'none',
                                        border: 'none',
                                    }
                            }
                        >
                            {activeTab === FOCUSING_TAB ? (
                                <div style={{ width: '100%' }}>
                                    {focusCompact ? (
                                        <p className="wm-focus-slot-hint">
                                            Mini Focusing is floating at the corner.
                                            <br />
                                            Use the expand icon to return here.
                                        </p>
                                    ) : null}
                                    <div id="wm-focusing-embed" style={{ width: '100%' }} />
                                </div>
                            ) : (
                                <img
                                    className="product-shot product-shot--feature"
                                    src={featureTabs[activeTab].image}
                                    alt={featureTabs[activeTab].title}
                                    width={3290}
                                    height={1916}
                                    decoding="async"
                                />
                            )}
                        </motion.div>
                    </div>
                </div>
            </motion.section>

            <motion.section
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                style={{ padding: '6rem 0', background: 'var(--color-bg)' }}
            >
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '4rem', maxWidth: '800px', margin: '0 auto 4rem' }}>
                        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1rem', fontWeight: 800 }}>How teams use the trio</h2>
                        <p style={{ fontSize: '1.15rem', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>Breakdown → arrangement → focused execution.</p>
                    </div>

                    <div className="testimonial-grid">
                        {[
                            {
                                quote: "We sketch phases and streams on WBS until the scope feels right—Auto layout and AI revise keep the tree readable without starting over.",
                                title: "Decompose on WBS map",
                                author: "Program lead",
                                role: "Scope",
                                color: "#818cf8"
                            },
                            {
                                quote: "Flow map puts the same streams on a week grid—length and position show duration, and dependency arcs keep blockers visible.",
                                title: "Arrange on Flow map",
                                author: "Delivery manager",
                                role: "Timing",
                                color: "#fb923c"
                            },
                            {
                                quote: "When it’s time to execute, Focusing binds to the task, tracks focused minutes, and lets us note the moment—without leaving the work.",
                                title: "Execute with Focusing",
                                author: "IC / lead",
                                role: "Deep work",
                                color: "#f59e0b"
                            }
                        ].map((testimonial, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.5 }}
                                className="glass testimonial-card"
                                style={{
                                    borderRadius: '1rem',
                                    border: `1px solid ${testimonial.color}30`,
                                    background: `linear-gradient(145deg, ${testimonial.color}05 0%, transparent 100%)`,
                                    padding: '1.25rem',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '0.75rem'
                                }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                    <h4 style={{ fontSize: '1rem', color: testimonial.color, fontWeight: 700, lineHeight: 1.3, flex: 1 }}>{testimonial.title}</h4>
                                    <div style={{
                                        width: '32px', height: '32px', borderRadius: '50%',
                                        background: testimonial.color, display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        color: 'white', fontWeight: 700, fontSize: '0.8rem', flexShrink: 0, marginLeft: '0.75rem'
                                    }}>
                                        {testimonial.author.charAt(0)}
                                    </div>
                                </div>

                                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', lineHeight: 1.5, fontStyle: 'italic', margin: 0 }}>
                                    "{testimonial.quote}"
                                </p>

                                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', fontSize: '0.75rem' }}>
                                    <span style={{ fontWeight: 700, color: 'var(--color-text)' }}>{testimonial.author}</span>
                                    <span style={{ color: 'var(--color-text-muted)' }}>• {testimonial.role}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.section>

            <motion.section
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                style={{ padding: '6rem 0', background: 'var(--color-surface)' }}
            >
                <div className="container">
                    <div style={{ maxWidth: 720, margin: '0 auto', textAlign: 'center' }}>
                        <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', marginBottom: '1.5rem', lineHeight: 1.1, fontWeight: 800 }}>
                            Plan once.<br />
                            Arrange with intent.<br />
                            <span className="text-gradient">Make every minute count.</span>
                        </h2>
                        <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem', lineHeight: 1.7, marginBottom: '2.5rem' }}>
                            <strong style={{ fontWeight: 800, color: 'var(--color-text)' }}>aim.link</strong> centers work on
                            WBS map, Flow map, and Focusing—so scope, schedule, and deep work stay in one place.
                            Try the live Focusing float in Features above, then open{' '}
                            <strong style={{ color: 'var(--color-text)' }}>workmap.aim.link</strong>.
                        </p>
                        <a href={APP_SIGNIN} className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.05rem' }}>
                            Get Started
                        </a>
                    </div>

                    <div className="grid-responsive" style={{ gap: '1.5rem', marginTop: '3rem' }}>
                        {[
                            { title: "Keyboard-first WBS", desc: "Sibling / child outlining with Auto layout", icon: BarChart },
                            { title: "Flow time grid", desc: "Week / day bars with section color wash", icon: Zap },
                            { title: "Honest dependencies", desc: "Curved links across streams on the grid", icon: CalendarClock },
                            { title: "Focusing dial", desc: "FOCUS / BREAK, remaining clock, moment notes", icon: Timer }
                        ].map((feature, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -5 }}
                                className="glass"
                                style={{
                                    padding: '1.25rem',
                                    borderRadius: '1rem',
                                    textAlign: 'left',
                                    border: '1px solid var(--glass-border)'
                                }}
                            >
                                <div style={{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '10px',
                                    background: 'rgba(99,102,241,0.1)',
                                    color: 'var(--color-primary)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginBottom: '0.75rem'
                                }}>
                                    <feature.icon size={20} />
                                </div>
                                <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.25rem', lineHeight: 1.2 }}>{feature.title}</h4>
                                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', lineHeight: 1.4 }}>{feature.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.section>

            <section style={{ padding: '8rem 0', position: 'relative', textAlign: 'center', background: 'var(--color-bg)' }}>
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6 }}
                        style={{ maxWidth: '800px', margin: '0 auto' }}
                    >
                        <h2 style={{ fontSize: '3.5rem', marginBottom: '2rem', letterSpacing: '-0.02em' }}>Ready to plan on aim.link?</h2>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                            <a href={APP_SIGNIN} className="btn btn-primary" style={{ padding: '1rem 3rem', fontSize: '1.1rem' }}>
                                Start at workmap.aim.link
                            </a>
                            <a href="/guide/work-map" className="btn btn-outline" style={{ padding: '1rem 3rem', fontSize: '1.1rem' }}>
                                Read the Guide
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>

            <motion.section
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6 }}
                style={{ padding: '4rem 0 2rem', background: 'var(--color-bg)' }}
            >
                <div className="container">
                    <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--color-text-muted)', marginBottom: '1rem', letterSpacing: '0.04em' }}>
                            Platform partner
                        </h3>
                        <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.6, margin: 0 }}>
                            Vertical apps such as <strong style={{ color: 'var(--color-text)' }}>Vouchap</strong> run on the aim.link platform.
                        </p>
                    </div>
                </div>
            </motion.section>
        </div>
    );
};

export default Home;
