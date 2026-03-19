import { useState, useEffect, useRef } from "react";

const TEAM = [
    { name: "Clemens", role: "President/ Partnerships", emoji: "🌙" },
    { name: "Iga", role: "Vice President/ Marketing", emoji: "⚡" },
    { name: "Sander", role: "Events", emoji: "🎉" },
    { name: "Theo", role: "Organisation", emoji: "📡" },
    { name: "Christoph", role: "Treasurer", emoji: "💎" },
    { name: "Tobias", role: "Internal Affairs", emoji: "🌐" },
];

const EVENTS = [
    {
        date: "MAR 07",
        title: "Spring Kickoff Mixer",
        desc: "Kick off the semester with music, drinks & new faces.",
        location: "Campus Hall B",
        tag: "Social",
    },
    {
        date: "MAR 14",
        title: "Study × Socialize Night",
        desc: "Pomodoro sessions mixed with social breaks. Bring your laptop.",
        location: "Library Rooftop",
        tag: "Hybrid",
    },
    {
        date: "MAR 21",
        title: "Community Cleanup Day",
        desc: "Give back to the neighbourhood — gloves and snacks provided.",
        location: "City Park East",
        tag: "Community",
    },
    {
        date: "APR 04",
        title: "Cultural Potluck",
        desc: "Share a dish from your culture. Every cuisine, every story welcome.",
        location: "Student Centre",
        tag: "Culture",
    },
];

export default function HomePage() {
    const [activeSection, setActiveSection] = useState("home");
    const [formState, setFormState] = useState({ name: "", email: "", message: "" });
    const [submitted, setSubmitted] = useState(false);
    const heroRef = useRef<HTMLDivElement>(null);
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        const onScroll = () => setScrollY(window.scrollY);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        const sections = ["home", "about", "events", "team", "contact"];
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) setActiveSection(e.target.id);
                });
            },
            { threshold: 0.4 }
        );
        sections.forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });
        return () => observer.disconnect();
    }, []);

    const scrollTo = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <div style={{ fontFamily: "'IBM Plex Sans', sans-serif", background: "#1C1C1C", color: "#EEEEEE", minHeight: "100vh", overflowX: "hidden" }}>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #1C1C1C; }
        ::-webkit-scrollbar-thumb { background: #FF0031; border-radius: 0; }

        .nav-link {
          background: none; border: none; color: #888; cursor: pointer;
          font-family: 'IBM Plex Mono', monospace; font-size: 0.75rem; letter-spacing: 0.1em;
          text-transform: uppercase; padding: 0.4rem 0.8rem; transition: color 0.2s;
        }
        .nav-link:hover, .nav-link.active { color: #EEEEEE; }
        .nav-link.active { color: #FF0031; }

        .hero-word {
          display: block;
          opacity: 0;
          transform: translateY(40px);
          animation: slideUp 0.7s forwards;
        }
        .hero-word:nth-child(1) { animation-delay: 0.1s; }
        .hero-word:nth-child(2) { animation-delay: 0.25s; }
        .hero-word:nth-child(3) { animation-delay: 0.4s; }

        @keyframes slideUp {
          to { opacity: 1; transform: translateY(0); }
        }

        .glow-dot {
          width: 8px; height: 8px; border-radius: 0; background: #FF0031;
          box-shadow: 0 0 10px #FF003180;
          display: inline-block; animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.4); opacity: 0.7; }
        }

        .cta-btn {
          background: #FF0031; color: #EEEEEE; border: none; padding: 1rem 2.5rem;
          font-family: 'IBM Plex Mono', monospace; font-size: 0.82rem; font-weight: 600;
          letter-spacing: 0.08em; cursor: pointer; border-radius: 0;
          transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
          text-transform: uppercase;
        }
        .cta-btn:hover { background: #FF4C4C; transform: translateY(-2px); box-shadow: 0 8px 24px #FF003145; }

        .ghost-btn {
          background: none; border: 1px solid #333; color: #888; padding: 1rem 2.5rem;
          font-family: 'IBM Plex Mono', monospace; font-size: 0.82rem; font-weight: 500;
          letter-spacing: 0.08em; cursor: pointer; border-radius: 0;
          transition: border-color 0.2s, color 0.2s; text-transform: uppercase;
        }
        .ghost-btn:hover { border-color: #FF0031; color: #EEEEEE; }

        .event-card {
          background: #242424; border: 1px solid #2e2e2e; border-radius: 0;
          padding: 2rem; position: relative; overflow: hidden;
          transition: border-color 0.25s, transform 0.25s;
          cursor: default;
        }
        .event-card::before {
          content: ''; position: absolute; top: 0; left: 0; width: 3px; height: 0;
          background: #FF0031; transition: height 0.3s ease;
        }
        .event-card:hover { border-color: #FF003140; transform: translateY(-4px); }
        .event-card:hover::before { height: 100%; }

        .team-card {
          background: #242424; border: 1px solid #2e2e2e; border-radius: 0;
          padding: 2rem 1.5rem; text-align: center;
          transition: border-color 0.25s, transform 0.25s;
        }
        .team-card:hover { border-color: #FF003160; transform: translateY(-6px); }

        .input-field {
          background: #242424; border: 1px solid #2e2e2e; color: #EEEEEE;
          padding: 0.9rem 1.2rem; font-family: 'IBM Plex Sans', sans-serif; font-size: 0.95rem;
          border-radius: 0; width: 100%; transition: border-color 0.2s;
          outline: none;
        }
        .input-field:focus { border-color: #FF0031; }
        .input-field::placeholder { color: #444; }

        .section-label {
          font-family: 'IBM Plex Mono', monospace; font-size: 0.72rem; letter-spacing: 0.2em;
          text-transform: uppercase; color: #FF0031; font-weight: 600; margin-bottom: 1rem;
          display: flex; align-items: center; gap: 0.6rem;
        }
        .section-label::after {
          content: ''; flex: 1; height: 1px; background: #2e2e2e; max-width: 40px;
        }

        .grid-bg {
          background-image: linear-gradient(#2e2e2e18 1px, transparent 1px),
                            linear-gradient(90deg, #2e2e2e18 1px, transparent 1px);
          background-size: 60px 60px;
        }

        .noise {
          position: fixed; inset: 0; pointer-events: none; z-index: 999; opacity: 0.03;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
        }

        .tag { 
          display: inline-block; padding: 0.2rem 0.65rem; font-size: 0.68rem; letter-spacing: 0.12em;
          text-transform: uppercase; border: 1px solid #FF003150; color: #FF4C4C;
          border-radius: 0; font-weight: 600; font-family: 'IBM Plex Mono', monospace;
        }

        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .mobile-menu { display: flex; }
          .hero-title { font-size: clamp(2.8rem, 10vw, 5rem) !important; }
          .events-grid { grid-template-columns: 1fr !important; }
          .team-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>

            {/* Noise overlay */}
            <div className="noise" />

            {/* ── NAV ── */}
            <nav style={{
                position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
                background: scrollY > 40 ? "#1C1C1Cee" : "transparent",
                backdropFilter: scrollY > 40 ? "blur(16px)" : "none",
                borderBottom: scrollY > 40 ? "1px solid #2e2e2e" : "1px solid transparent",
                transition: "all 0.3s", padding: "1.2rem 2.5rem",
                display: "flex", alignItems: "center", justifyContent: "space-between",
            }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.7rem", cursor: "pointer" }} onClick={() => scrollTo("home")}>
                    <div className="glow-dot" />
                    <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.85rem", fontWeight: 600, letterSpacing: "0.1em", color: "#EEEEEE" }}>
            C3
          </span>
                </div>

                <div className="nav-desktop" style={{ display: "flex", gap: "0.3rem" }}>
                    {["home", "about", "events", "team", "contact"].map((s) => (
                        <button key={s} className={`nav-link ${activeSection === s ? "active" : ""}`} onClick={() => scrollTo(s)}>
                            {s}
                        </button>
                    ))}
                </div>

                <button className="cta-btn" style={{ padding: "0.6rem 1.4rem", fontSize: "0.78rem" }} onClick={() => scrollTo("contact")}>
                    Join Us
                </button>
            </nav>

            {/* ── HERO ── */}
            <section id="home" ref={heroRef} className="grid-bg" style={{
                minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center",
                padding: "6rem 2.5rem 4rem", position: "relative", overflow: "hidden",
            }}>
                {/* decorative orbs */}
                <div style={{
                    position: "absolute", top: "20%", right: "8%", width: 400, height: 400,
                    borderRadius: "50%", background: "radial-gradient(circle, #1d4ed820, transparent 70%)",
                    pointerEvents: "none", transform: `translateY(${scrollY * 0.08}px)`,
                }} />
                <div style={{
                    position: "absolute", bottom: "15%", left: "5%", width: 300, height: 300,
                    borderRadius: "50%", background: "radial-gradient(circle, #FF4C4C10, transparent 70%)",
                    pointerEvents: "none",
                }} />

                <div style={{ maxWidth: 900, position: "relative" }}>
                    <div className="section-label" style={{ marginBottom: "2rem" }}>
                        <span>CBS Code Club</span>
                    </div>

                    <h1 className="hero-title" style={{
                        fontFamily: "'IBM Plex Sans', sans-serif",
                        fontSize: "clamp(3.5rem, 7vw, 6.5rem)",
                        fontWeight: 700, lineHeight: 1.05, letterSpacing: "-0.02em",
                        marginBottom: "2.5rem",
                    }}>
                        <span className="hero-word">WHERE</span>
                        <span className="hero-word" style={{ color: "#FF0031" }}>BUSINESS AND TECHNOLOGY</span>
                        <span className="hero-word">ABRIDGE.</span>
                    </h1>

                    <p style={{
                        color: "#888", fontSize: "1.1rem", lineHeight: 1.8, maxWidth: 520,
                        marginBottom: "3rem",
                        opacity: 0, animation: "slideUp 0.7s 0.6s forwards",
                    }}>
                        A community-first organisation dedicated to building real connections, unforgettable events, and a home away from home — for every student.
                    </p>

                    <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", opacity: 0, animation: "slideUp 0.7s 0.75s forwards" }}>
                        <button className="cta-btn" onClick={() => scrollTo("events")}>See Events</button>
                        <button className="ghost-btn" onClick={() => scrollTo("about")}>Learn More</button>
                    </div>

                    <div style={{ marginTop: "5rem", display: "flex", gap: "3rem", flexWrap: "wrap", opacity: 0, animation: "slideUp 0.7s 0.9s forwards" }}>
                        {[["30+", "Members"], ["40+", "Events/year"], ["1", "Year running"]].map(([n, l]) => (
                            <div key={l}>
                                <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "1.8rem", fontWeight: 600, color: "#EEEEEE" }}>{n}</div>
                                <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.72rem", color: "#555", letterSpacing: "0.12em", textTransform: "uppercase", marginTop: "0.2rem" }}>{l}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── ABOUT ── */}
            <section id="about" style={{ padding: "7rem 2.5rem", maxWidth: 1100, margin: "0 auto" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }}>
                    <div>
                        <div className="section-label">About Us</div>
                        <h2 style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: 700, lineHeight: 1.2, marginBottom: "1.8rem" }}>
                            More than a club.<br /><span style={{ color: "#FF0031" }}>A community.</span>
                        </h2>
                        <p style={{ color: "#888", lineHeight: 1.9, marginBottom: "1.4rem" }}>
                            CBS Code Club was founded by students who felt there was a gap between the business classes taught, and the technical skills required for the professional life. We believe the skills, memories, and experiences you build outside the classroom are just as important as what's inside.
                        </p>
                        <p style={{ color: "#888", lineHeight: 1.9 }}>
                            We host regular events, build inclusive spaces, and make it easy for anyone to feel at home on campus. Whether you've just arrived or you're in your final year, there's a place for you here.
                        </p>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                        {[
                            { icon: "🤝", title: "Inclusive", text: "Open to every student, every background" },
                            { icon: "⚡", title: "Active", text: "Events and meeting every week throughout the year" },
                            { icon: "🌐", title: "Connected", text: "Partnerships with student organisations" },
                            { icon: "💬", title: "Community", text: "A safe space to meet and grow" },
                        ].map(({ icon, title, text }) => (
                            <div key={title} style={{ background: "#242424", border: "1px solid #2e2e2e", borderRadius: 0, padding: "1.5rem" }}>
                                <div style={{ fontSize: "1.5rem", marginBottom: "0.6rem" }}>{icon}</div>
                                <div style={{ fontWeight: 600, fontSize: "0.9rem", marginBottom: "0.3rem" }}>{title}</div>
                                <div style={{ color: "#666", fontSize: "0.82rem", lineHeight: 1.6 }}>{text}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── EVENTS ── */}
            <section id="events" style={{ padding: "7rem 2.5rem", background: "#161616" }}>
                <div style={{ maxWidth: 1100, margin: "0 auto" }}>
                    <div className="section-label">Upcoming Events</div>
                    <h2 style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: 700, marginBottom: "3rem" }}>
                        What's on
                    </h2>

                    <div className="events-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1.2rem" }}>
                        {EVENTS.map((ev) => (
                            <div key={ev.title} className="event-card">
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
                                    <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.72rem", color: "#FF0031", fontWeight: 600, letterSpacing: "0.12em" }}>
                                        {ev.date}
                                    </div>
                                    <span className="tag">{ev.tag}</span>
                                </div>
                                <h3 style={{ fontSize: "1.15rem", fontWeight: 600, marginBottom: "0.6rem" }}>{ev.title}</h3>
                                <p style={{ color: "#888", fontSize: "0.88rem", lineHeight: 1.7, marginBottom: "1.2rem" }}>{ev.desc}</p>
                                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#555", fontSize: "0.8rem", fontFamily: "'IBM Plex Mono', monospace" }}>
                                    <span>📍</span> {ev.location}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── TEAM ── */}
            <section id="team" style={{ padding: "7rem 2.5rem" }}>
                <div style={{ maxWidth: 1100, margin: "0 auto" }}>
                    <div className="section-label">The Team</div>
                    <h2 style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: 700, marginBottom: "3rem" }}>
                        People behind<br /><span style={{ color: "#FF0031" }}>the community</span>
                    </h2>

                    <div className="team-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.2rem" }}>
                        {TEAM.map(({ name, role, emoji }) => (
                            <div key={name} className="team-card">
                                <div style={{
                                    width: 72, height: 72, borderRadius: 0, background: "#2a2a2a",
                                    border: "1px solid #FF003140", display: "flex", alignItems: "center",
                                    justifyContent: "center", fontSize: "1.8rem", margin: "0 auto 1.2rem",
                                }}>
                                    {emoji}
                                </div>
                                <div style={{ fontWeight: 600, fontSize: "0.95rem", marginBottom: "0.3rem" }}>{name}</div>
                                <div style={{ color: "#FF4C4C", fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.72rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>{role}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CONTACT ── */}
            <section id="contact" style={{ padding: "7rem 2.5rem", background: "#161616" }}>
                <div style={{ maxWidth: 560, margin: "0 auto" }}>
                    <div className="section-label">Get In Touch</div>
                    <h2 style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: 700, marginBottom: "1rem" }}>
                        Join the community
                    </h2>
                    <p style={{ color: "#888", lineHeight: 1.8, marginBottom: "3rem" }}>
                        Do you have a question, idea, or just want to say hi? Fill in the form and we'll get back to you!
                    </p>

                    {submitted ? (
                        <div style={{
                            background: "#2a0a0f", border: "1px solid #FF0031", borderRadius: 0,
                            padding: "3rem", textAlign: "center",
                        }}>
                            <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>✉️</div>
                            <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: 600, fontSize: "1rem", marginBottom: "0.5rem" }}>Message NOT sent!</div>
                            <div style={{ color: "#888", fontSize: "0.9rem" }}>This is a WIP, contact us on Linkedin or Instagram (We'll be in touch soon. Welcome to the club 🎉)</div>
                        </div>
                    ) : (
                        <form
                            name="contact"
                            method="POST"
                            data-netlify="true"
                            onSubmit={handleSubmit}
                            style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}
                        >
                            <input type="hidden" name="form-name" value="contact" />

                            <div>
                                <label style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "#555", display: "block", marginBottom: "0.5rem" }}>Name</label>
                                <input
                                    className="input-field"
                                    type="text"
                                    name="name"
                                    placeholder="Your full name"
                                    value={formState.name}
                                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                                    required
                                />
                            </div>

                            <div>
                                <label style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "#555", display: "block", marginBottom: "0.5rem" }}>Email</label>
                                <input
                                    className="input-field"
                                    type="email"
                                    name="email"
                                    placeholder="you@university.edu"
                                    value={formState.email}
                                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                                    required
                                />
                            </div>

                            <div>
                                <label style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "#555", display: "block", marginBottom: "0.5rem" }}>Message</label>
                                <textarea
                                    className="input-field"
                                    name="message"
                                    placeholder="What's on your mind?"
                                    rows={5}
                                    style={{ resize: "vertical" }}
                                    value={formState.message}
                                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                                    required
                                />
                            </div>

                            <button type="submit" className="cta-btn" style={{ alignSelf: "flex-start", marginTop: "0.5rem" }}>
                                Send Message →
                            </button>
                        </form>
                    )}
                </div>
            </section>



            {/* ── FOOTER ── */}
            <footer style={{
                borderTop: "1px solid #2e2e2e",
                padding: "2.5rem 2.5rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "1rem",
            }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.7rem" }}>
                    <div className="glow-dot" />
                    <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.1em" }}>CBS Code Club</span>
                </div>
                <div style={{ color: "#444", fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.75rem" }}>© 2026 CBS Code Club. All rights reserved.</div>
                <div style={{ display: "flex", gap: "1.5rem" }}>
                    {[
                        { label: "Instagram", url: "https://instagram.com/cbscodeclub" },
                        { label: "Linkedin", url: "https://www.linkedin.com/company/cbs-code-club/" },
                        { label: "Email", url: "mailto:cbscodeclub@gmail.com" },
                    ].map(({ label, url }) => (
                        <a
                            key={label}
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ fontFamily: "'IBM Plex Mono', monospace", color: "#555", fontSize: "0.78rem", textDecoration: "none", transition: "color 0.2s" }}
                            onMouseEnter={(e) => (e.currentTarget.style.color = "#FF4C4C")}
                            onMouseLeave={(e) => (e.currentTarget.style.color = "#555")}
                        >
                            {label}
                        </a>
                    ))}
                </div>
            </footer>

        </div>
    );
}