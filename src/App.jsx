import { useState } from "react";
import {Github, Linkedin, Mail, ExternalLink, BookOpenCheck, Rocket, MonitorCogIcon} from "lucide-react";

export default function Portfolio() {
    const [copied, setCopied] = useState(false);
    const email = "basitumair751@gmail.com";

    const copyEmail = async () => {
            await navigator.clipboard.writeText(email);
            setCopied(true);
            setTimeout(() => setCopied(false), 1600);
    };

    const projects = [
        {
            title: "CarryCheck",
            tagline: "VALORANT Performance Analyzer Discord Bot",
            tech: ["Python", "EasyOCR", "OpenCV", "SciPy", "Docker", "AWS EC2"],
            description:
                "A Discord bot that analyzes VALORANT post-match screenshots using EasyOCR and OpenCV to extract player names, performance scores, KDA statistics, and team assignments.",
            links: {
                repo: "https://github.com/MasterBasadi/CarryCheck",
            },
            icon: <MonitorCogIcon className="w-6 h-6"/>,
        },
        {
            title: "NFLRadar",
            tagline: "Predictive Sports Analytics Tool",
            tech: ["Python", "BeautifulSoup", "Pandas", "Scikit-learn", "XGBoost", "Matplotlib"],
            description:
                "An AI-powered NFL prediction system that forecasts game outcomes and team stats using Python, XGBoost, and 5 years of real league data.",
            links: {
                repo: "https://github.com/MasterBasadi/NFLRadar",
            },
            icon: <MonitorCogIcon className="w-6 h-6"/>,
        },
        {
            title: "BookTrackr",
            tagline: "Full‑stack textbook manager",
            tech: ["Java", "Spring Boot", "Thymeleaf", "PostgreSQL", "Maven"],
            description:
                "CRUD for textbooks/loans, role‑based auth (Spring Security), user‑scoped dashboards, CSV export.",
            links: {
                repo: "https://github.com/MasterBasadi/Booktrackr",
            },
            icon: <BookOpenCheck className="w-6 h-6"/>,
        },
    ];

    return (
        <div className="min-h-screen bg-neutral-950 text-neutral-100">
            {/* Nav */}
            <header className="sticky top-0 z-20 backdrop-blur bg-neutral-950/70 border-b border-neutral-800">
                <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
                    <div className="font-semibold tracking-tight">Basit Umair</div>
                    <nav className="flex gap-4 text-sm">
                        <a href="#projects" className="hover:text-white/90">Projects</a>
                        <a href="#about" className="hover:text-white/90">About</a>
                        <a href="#contact" className="hover:text-white/90">Contact</a>
                    </nav>
                </div>
            </header>

            {/* Hero */}
            <section className="max-w-5xl mx-auto px-4 pt-16 pb-10">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div>
                        <h1 className="text-3xl md:text-5xl font-bold leading-tight">
                            CS @ Carleton
                        </h1>
                        <p className="mt-4 text-neutral-300">
                            I enjoy building systems that turn messy data into insight. I recently built NFLRadar, an AI model that predicts NFL game outcomes using real stats and XGBoost. Now I’m diving into machine learning, and statistics.
                        </p>
                        <div className="mt-6 flex flex-wrap gap-3">
                            <a
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white text-neutral-900 font-medium shadow hover:opacity-90"
                                href="/Basit Umair Resume.pdf"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <Rocket className="w-4 h-4"/> Resume
                            </a>
                            <a
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl border border-neutral-700 hover:border-neutral-500"
                                href="https://github.com/MasterBasadi" target="_blank" rel="noreferrer"
                            >
                                <Github className="w-4 h-4"/> GitHub
                            </a>
                            <a
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl border border-neutral-700 hover:border-neutral-500"
                                href="https://linkedin.com/in/basit-umair-358066311" target="_blank" rel="noreferrer"
                            >
                                <Linkedin className="w-4 h-4"/> LinkedIn
                            </a>
                            <button
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl border border-neutral-700 hover:border-neutral-500"
                                onClick={copyEmail}
                            >
                                <Mail className="w-4 h-4"/> {copied ? "Copied!" : email}
                            </button>
                        </div>
                    </div>
                    <div className="border border-neutral-800 rounded-2xl p-6 bg-neutral-900/40">
                        <div className="text-sm text-neutral-300">Current skills</div>
                        <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
                            {[
                                "Java", "Spring Boot", "Thymeleaf", "PostgreSQL",
                                "Maven", "JavaScript", "Linux",
                                "Python", "Pandas", "Scikit-learn", "XGBoost", "Matplotlib", "BeautifulSoup",
                                "EasyOCR", "OpenCV", "SciPy", "Docker", "AWS EC2"
                            ].map((t) => (
                                <li key={t} className="px-3 py-2 rounded-xl border border-neutral-800 bg-neutral-900/60">{t}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* Projects */}
            <section id="projects" className="max-w-5xl mx-auto px-4 py-12">
                <h2 className="text-2xl md:text-3xl font-semibold">Projects</h2>
                <div className="mt-6 grid md:grid-cols-2 gap-6">
                    {projects.map((p) => (
                        <article key={p.title} className="group border border-neutral-800 rounded-2xl p-5 bg-neutral-900/40 hover:bg-neutral-900/70 transition">
                            <div className="flex items-center gap-2 text-neutral-300">
                                {p.icon}
                                <h3 className="text-lg font-semibold text-white">{p.title}</h3>
                            </div>
                            <p className="mt-2 text-sm text-neutral-300">{p.tagline}</p>
                            <p className="mt-3 text-sm text-neutral-300">{p.description}</p>
                            <div className="mt-4 flex flex-wrap gap-2">
                                {p.tech.map((t) => (
                                    <span key={t} className="text-xs px-2 py-1 rounded-lg border border-neutral-800">{t}</span>
                                ))}
                            </div>
                            <div className="mt-4 flex gap-3 text-sm">
                                {p.links.repo && (
                                    <a href={p.links.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
                                        <Github className="w-4 h-4"/> Repo <ExternalLink className="w-3 h-3"/>
                                    </a>
                                )}
                                {p.links.demo && (
                                    <a href={p.links.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
                                        Live <ExternalLink className="w-3 h-3"/>
                                    </a>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            {/* About */}
            <section id="about" className="max-w-5xl mx-auto px-4 py-12">
                <h2 className="text-2xl md:text-3xl font-semibold">About</h2>
                <p className="mt-4 text-neutral-300 leading-relaxed">
                    Computer Science @ Carleton — passionate about AI, data science, and algorithmic systems. I’m building a foundation in ML and software engineering to eventually work on smarter, data-driven products.
                </p>
            </section>

            {/* Contact */}
            <section id="contact" className="max-w-5xl mx-auto px-4 pb-16">
                <div className="border border-neutral-800 rounded-2xl p-6 bg-neutral-900/40">
                    <h2 className="text-2xl md:text-3xl font-semibold">Contact</h2>
                    <p className="mt-3 text-neutral-300">Email me. Open to internship opportunities, student dev roles, and collabs.</p>
                    <div className="mt-4 flex gap-3">
                        <a className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl border border-neutral-700 hover:border-neutral-500" href="https://github.com/MasterBasadi" target="_blank" rel="noreferrer"><Github className="w-4 h-4"/> GitHub</a>
                        <a className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl border border-neutral-700 hover:border-neutral-500" href="https://www.linkedin.com/in/basitumair/" target="_blank" rel="noreferrer"><Linkedin className="w-4 h-4"/> LinkedIn</a>
                        <button onClick={copyEmail} className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl border border-neutral-700 hover:border-neutral-500"><Mail className="w-4 h-4"/> {copied ? "Copied!" : email}</button>
                    </div>
                </div>
            </section>
        </div>
    );
}
