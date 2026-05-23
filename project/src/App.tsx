import { useState, useEffect, useRef } from 'react';
import {
  Code2, Brain, Database, Server, GitBranch, Terminal,
  Mail, Phone, MapPin, Linkedin, Github, ExternalLink,
  Award, BookOpen, Briefcase, ChevronDown, Menu, X,
  Cpu, Layers, Shield, Zap, Star, ArrowRight
} from 'lucide-react';

// ── PORTFOLIO CONFIGURATION ──
// Easily modify any contact detail, bio, social link or role here in one place!
const PORTFOLIO_CONFIG = {
  name: 'Asha H.D',
  username: 'asha_hd',
  email: 'ashahdhananjaya@gmail.com',
  phone: '+91 82770 31968',
  location: 'Thirthahalli, India',
  github: 'https://github.com/ashahdhananjaya',
  linkedin: 'https://linkedin.com/in/ashahdhananjaya',
  profileImage: '/profile.png',
  resumeUrl: '/resume.pdf',
  roles: [
    'Full Stack Developer',
    'AI/ML Engineer',
    'Backend Specialist',
    'Problem Solver',
  ],
  bio: 'Building intelligent, scalable applications at the intersection of software engineering and artificial intelligence. From semantic search platforms to ML-powered medical prediction systems.',
};

const NAV_LINKS = ['About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact'];

const SKILLS = [
  { category: 'Languages', icon: Code2, color: '#1e8aff', items: ['Java', 'Python', 'JavaScript', 'C', 'HTML/CSS'], level: 88, rating: 'Expert' },
  { category: 'Frameworks', icon: Layers, color: '#00d2b4', items: ['Spring Boot', 'React.js', 'FastAPI', 'Node.js', 'Express.js'], level: 82, rating: 'Advanced' },
  { category: 'AI / ML', icon: Brain, color: '#f59e0b', items: ['XGBoost', 'LSTM', 'NLP Embeddings', 'Semantic Search', 'Scikit-learn'], level: 78, rating: 'Advanced' },
  { category: 'Databases', icon: Database, color: '#10b981', items: ['PostgreSQL', 'MySQL', 'MongoDB'], level: 80, rating: 'Advanced' },
  { category: 'Architecture', icon: Server, color: '#8b5cf6', items: ['REST APIs', 'JWT Auth', 'Microservices', 'Docker'], level: 75, rating: 'Proficient' },
  { category: 'Tools', icon: GitBranch, color: '#ef4444', items: ['Git', 'GitHub', 'VS Code', 'IntelliJ IDEA'], level: 85, rating: 'Expert' },
];

const PROJECTS = [
  {
    title: 'AI-Powered Knowledge Management System',
    stack: ['React.js', 'Spring Boot', 'FastAPI', 'PostgreSQL', 'Docker'],
    color: '#1e8aff',
    icon: Brain,
    description: 'Full-stack AI-powered knowledge platform enabling secure note creation, semantic search, and intelligent retrieval using scalable microservice architecture.',
    highlights: [
      'FastAPI AI microservice with SentenceTransformers for contextual semantic search',
      'AI-based note summarization and semantic similarity search',
      'Spring Boot backend with JWT authentication and Dockerized deployment',
      'Modular REST APIs with optimized database interactions',
    ],
    tag: 'Full Stack + AI',
    link: 'https://github.com/ashahdhananjaya/ai-knowledge-system',
  },
  {
    title: 'ML-Based Insulin Dosage Prediction System',
    stack: ['Python', 'XGBoost', 'LSTM', 'Scikit-learn'],
    color: '#00d2b4',
    icon: Cpu,
    description: 'AI-driven system to predict patient-specific insulin dosage using continuous glucose monitoring data for clinical decision-support.',
    highlights: [
      'Preprocessing, feature engineering, and time-series analysis on medical datasets',
      'XGBoost and LSTM model comparison for structured & sequential data',
      'RMSE and MAE metrics evaluation for clinical accuracy',
      'Hyperparameter tuning and comparative ML algorithm analysis',
    ],
    tag: 'ML / Healthcare',
    link: 'https://github.com/ashahdhananjaya/insulin-dosage-prediction',
  },
];

const EXPERIENCE = [
  {
    role: 'Software Developer Intern',
    company: 'Vithsuthra Technologies Pvt Ltd',
    period: 'Completed',
    status: 'complete',
    points: [
      'Built Alva\'s Global Alumni Portal using React.js, Node.js, Express.js, and MongoDB',
      'Developed responsive frontend modules: registration, dashboards, profile management, admin interfaces',
      'Implemented REST APIs, JWT authentication, bcrypt encryption, and middleware validation',
      'Collaborated on debugging, API integration, testing, and deployment',
    ],
  },
];

const EDUCATION = [
  {
    degree: 'B.E. in Information Science & Engineering',
    institution: 'Alva\'s Institute of Engineering and Technology',
    year: '2022 – 2026',
    score: 'CGPA: 8.4 / 10',
    current: false,
  },
  {
    degree: 'Pre-University (PCMC)',
    institution: 'Vagdevi PU College',
    year: '2022',
    score: '89.33%',
    current: false,
  },
  {
    degree: 'SSLC',
    institution: 'Govt. High School Ramakrishnapura',
    year: '2020',
    score: '91.84%',
    current: false,
  },
];

const ACHIEVEMENTS = [
  { icon: Award, title: 'NPTEL Cloud Computing', desc: 'Silver Grade', color: '#f59e0b' },
  { icon: Code2, title: 'Programming in Java', desc: 'NPTEL Certified', color: '#1e8aff' },
  { icon: Zap, title: 'SAP HackFest 2025', desc: 'Hackathon Participant', color: '#00d2b4' },
  { icon: Star, title: '250+ DSA Problems', desc: 'LeetCode · HackerRank · CodeChef', color: '#10b981' },
];

const STATS = [
  { value: '8.4', label: 'CGPA', suffix: '/10' },
  { value: '250+', label: 'DSA Problems', suffix: '' },
  { value: '2', label: 'AI Projects', suffix: '+' },
  { value: '4+', label: 'Tech Stacks', suffix: '' },
];

function TypewriterText({ texts }: { texts: string[] }) {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = texts[index];
    
    if (!isDeleting && displayed === currentText) {
      const timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 1800);
      return () => clearTimeout(timeout);
    }

    if (isDeleting && displayed === '') {
      setIsDeleting(false);
      setIndex((prevIndex) => (prevIndex + 1) % texts.length);
      return;
    }

    const speed = isDeleting ? 40 : 80;
    const timeout = setTimeout(() => {
      setDisplayed((prev) => {
        if (isDeleting) {
          return currentText.slice(0, prev.length - 1);
        } else {
          return currentText.slice(0, prev.length + 1);
        }
      });
    }, speed);

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, index, texts]);

  return (
    <span className="gradient-text">
      {displayed}
      <span className="cursor-blink text-cyan-400">|</span>
    </span>
  );
}

function SkillCard({ skill, delay }: { skill: typeof SKILLS[0]; delay: number }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="card-hover rounded-xl p-5 bg-[#0d1117]"
      style={{ animationDelay: `${delay}ms`, opacity: visible ? 1 : 0, transition: `opacity 0.5s ease ${delay}ms` }}
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: `${skill.color}18`, border: `1px solid ${skill.color}40` }}>
          <skill.icon size={16} style={{ color: skill.color }} />
        </div>
        <h3 className="font-semibold text-slate-200 text-sm">{skill.category}</h3>
        <span className="ml-auto font-mono text-xs uppercase tracking-wider px-2 py-0.5 rounded bg-slate-900 border border-slate-800" style={{ color: skill.color }}>{skill.rating}</span>
      </div>

      <div className="h-1.5 bg-slate-800 rounded-full mb-4 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: visible ? `${skill.level}%` : '0%',
            background: `linear-gradient(90deg, ${skill.color}, ${skill.color}99)`,
            transitionDelay: `${delay + 200}ms`,
            boxShadow: `0 0 8px ${skill.color}60`,
          }}
        />
      </div>

      <div className="flex flex-wrap gap-1.5">
        {skill.items.map((item) => (
          <span key={item} className="tech-tag">{item}</span>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ project, index }: { project: typeof PROJECTS[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative rounded-2xl p-6 bg-[#0d1117] card-hover cursor-default overflow-hidden"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Glowing corner accent */}
      <div
        className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-10 blur-2xl transition-opacity duration-500"
        style={{ background: project.color, opacity: hovered ? 0.2 : 0.06 }}
      />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: `${project.color}15`, border: `1px solid ${project.color}30` }}>
              <project.icon size={20} style={{ color: project.color }} />
            </div>
            <span className="text-xs font-mono px-2.5 py-1 rounded-full" style={{ background: `${project.color}15`, color: project.color, border: `1px solid ${project.color}30` }}>
              {project.tag}
            </span>
          </div>
          {project.link && (
            <a 
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-cyan-400 transition-colors mt-0.5"
              title="View Repository"
            >
              <ExternalLink size={16} />
            </a>
          )}
        </div>

        <h3 className="text-lg font-semibold text-slate-100 mb-2 leading-snug">{project.title}</h3>
        <p className="text-slate-500 text-sm mb-4 leading-relaxed">{project.description}</p>

        <ul className="space-y-2 mb-5">
          {project.highlights.map((h, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-slate-400">
              <span className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0" style={{ background: project.color }} />
              {h}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-800">
          {project.stack.map((tech) => (
            <span key={tech} className="tech-tag" style={{ borderColor: `${project.color}25`, color: `${project.color}cc` }}>
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [navOpen, setNavOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = NAV_LINKS.map((n) => n.toLowerCase());
      for (const section of sections.reverse()) {
        const el = document.getElementById(section);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
    setNavOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#060a14] noise-bg">

      {/* Background decorations */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full opacity-5 blur-3xl" style={{ background: 'radial-gradient(circle, #1e8aff, transparent)' }} />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full opacity-5 blur-3xl" style={{ background: 'radial-gradient(circle, #00d2b4, transparent)' }} />
        <div className="hex-pattern absolute inset-0" />
      </div>

      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#060a14]/90 backdrop-blur-xl border-b border-slate-800/50' : ''}`}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #1e8aff, #00d2b4)' }}>
              <Terminal size={14} className="text-white" />
            </div>
            <span className="font-mono font-semibold text-slate-200 text-sm">{PORTFOLIO_CONFIG.username}.dev</span>
          </div>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link)}
                className={`relative text-sm transition-colors duration-200 ${
                  activeSection === link.toLowerCase()
                    ? 'text-white nav-active'
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                {link}
              </button>
            ))}
            <a
              href={PORTFOLIO_CONFIG.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white border border-slate-700 hover:border-slate-500 text-xs px-4 py-2 rounded-lg font-medium transition-all"
            >
              Resume
            </a>
            <a
              href={`mailto:${PORTFOLIO_CONFIG.email}`}
              className="glow-btn text-white text-sm px-4 py-2 rounded-lg font-medium"
            >
              Let's Connect
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden text-slate-400 hover:text-white transition-colors"
            onClick={() => setNavOpen(!navOpen)}
          >
            {navOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile dropdown */}
        {navOpen && (
          <div className="mobile-menu md:hidden bg-[#0d1117]/95 backdrop-blur-xl border-b border-slate-800 px-6 py-4 space-y-3">
            {NAV_LINKS.map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link)}
                className="block w-full text-left text-sm text-slate-400 hover:text-white py-2 transition-colors"
              >
                {link}
              </button>
            ))}
            <div className="pt-2 border-t border-slate-800 flex gap-2">
              <a
                href={PORTFOLIO_CONFIG.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center py-2 rounded-lg border border-slate-700 text-slate-300 text-xs font-medium"
              >
                Resume
              </a>
              <a
                href={`mailto:${PORTFOLIO_CONFIG.email}`}
                className="flex-1 text-center py-2 rounded-lg glow-btn text-white text-xs font-medium"
              >
                Let's Connect
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section id="about" className="min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-16 relative">
        <div className="max-w-6xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Hero Content */}
            <div className="lg:col-span-7 text-center lg:text-left order-2 lg:order-1">
              <p className="font-mono text-cyan-400 text-sm mb-3 tracking-widest uppercase">Hello, World. I'm</p>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight tracking-tight">
                {PORTFOLIO_CONFIG.name}
              </h1>
              <div className="text-2xl md:text-3xl font-medium mb-6 h-10">
                <TypewriterText texts={PORTFOLIO_CONFIG.roles} />
              </div>
              <p className="text-slate-400 max-w-xl mx-auto lg:mx-0 text-base leading-relaxed mb-8">
                {PORTFOLIO_CONFIG.bio}
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-10">
                <a href={`mailto:${PORTFOLIO_CONFIG.email}`} className="glow-btn px-6 py-3 rounded-xl text-white font-medium text-sm flex items-center gap-2">
                  <Mail size={15} /> Let's Connect
                </a>
                <a 
                  href={PORTFOLIO_CONFIG.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-xl text-slate-300 font-medium text-sm flex items-center gap-2 border border-slate-700 hover:border-slate-500 hover:text-white transition-all"
                >
                  Download Resume
                </a>
                <button
                  onClick={() => scrollTo('Projects')}
                  className="px-6 py-3 rounded-xl text-slate-300 font-medium text-sm flex items-center gap-2 border border-slate-700 hover:border-slate-500 hover:text-white transition-all"
                >
                  View Projects <ArrowRight size={15} />
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-xl mx-auto lg:mx-0">
                {STATS.map((stat) => (
                  <div key={stat.label} className="stat-card p-4 text-center">
                    <div className="gradient-text text-xl md:text-2xl font-bold font-mono">{stat.value}{stat.suffix}</div>
                    <div className="text-slate-500 text-xs mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Visual Elements (Photo & Terminal) */}
            <div className="lg:col-span-5 flex flex-col items-center gap-6 order-1 lg:order-2">
              
              {/* Profile Photo Wrapper */}
              <div className="relative group float-anim">
                {/* Glowing Background Rings */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-cyan-500 to-blue-600 blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500" />
                <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-cyan-400 to-blue-500 opacity-20 group-hover:opacity-45 transition-opacity duration-300" />
                
                {/* Image Container with futuristic border */}
                <div className="relative w-64 h-64 md:w-72 md:h-72 rounded-3xl overflow-hidden border border-slate-700/80 bg-[#0d1117]/85 backdrop-blur-md p-2">
                  <div className="relative w-full h-full rounded-2xl overflow-hidden border border-cyan-500/20 group-hover:border-cyan-400/50 transition-all duration-300">
                    <img 
                      src={PORTFOLIO_CONFIG.profileImage} 
                      alt={PORTFOLIO_CONFIG.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                      onError={(e) => {
                        // Fallback in case photo is missing
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=640';
                      }}
                    />
                    
                    {/* Futuristic Scanline / Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060a14]/60 via-transparent to-transparent opacity-60" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                      <span className="text-[10px] font-mono text-cyan-400 bg-slate-900/80 px-2 py-0.5 rounded border border-cyan-500/30">
                        SYS: ONLINE
                      </span>
                      <span className="text-[10px] font-mono text-slate-400 bg-slate-900/80 px-2 py-0.5 rounded border border-slate-700/30">
                        @{PORTFOLIO_CONFIG.username}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Terminal window */}
              <div className="terminal-window p-4 w-full max-w-sm">
                <div className="flex items-center gap-2 mb-2">
                  <div className="terminal-dot bg-red-500/80" />
                  <div className="terminal-dot bg-yellow-500/80" />
                  <div className="terminal-dot bg-green-500/80" />
                  <span className="ml-2 font-mono text-[10px] text-slate-500">~/profile-info</span>
                </div>
                <div className="font-mono text-xs text-slate-400 space-y-1 text-left">
                  <div><span className="text-cyan-400">$</span> <span className="text-slate-300">whoami</span></div>
                  <div className="text-green-400">{PORTFOLIO_CONFIG.username}</div>
                  <div><span className="text-cyan-400">$</span> <span className="text-slate-300">cat location.json</span></div>
                  <div className="text-yellow-500/80">{`{ "country": "India", "status": "active" }`}</div>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-slate-700 animate-bounce">
          <ChevronDown size={20} />
        </div>
      </section>

      {/* Divider */}
      <div className="section-divider max-w-4xl" />

      {/* ── SKILLS ── */}
      <section id="skills" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="font-mono text-cyan-400 text-xs tracking-widest uppercase mb-2">Expertise</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Technical Skills</h2>
            <p className="text-slate-500 text-sm max-w-md mx-auto">Technologies I work with to build production-grade systems</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SKILLS.map((skill, i) => (
              <SkillCard key={skill.category} skill={skill} delay={i * 80} />
            ))}
          </div>

          {/* Core CS */}
          <div className="mt-8 p-5 rounded-xl bg-[#0d1117] border border-slate-800 text-center">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Shield size={14} className="text-slate-500" />
              <span className="text-slate-500 text-xs font-mono uppercase tracking-wider">Core Computer Science</span>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {['Data Structures & Algorithms', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'].map((item) => (
                <span key={item} className="tech-tag">{item}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider max-w-4xl mx-auto" />

      {/* ── EXPERIENCE ── */}
      <section id="experience" className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <p className="font-mono text-cyan-400 text-xs tracking-widest uppercase mb-2">Work History</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Experience</h2>
          </div>

          {EXPERIENCE.map((exp, i) => (
            <div key={i} className="relative pl-8">
              {/* Timeline line */}
              <div className="absolute left-3.5 top-7 bottom-0 w-px bg-gradient-to-b from-blue-500/40 to-transparent" />
              <div className="absolute left-1.5 top-5 timeline-dot" />

              <div className="card-hover rounded-2xl p-6 bg-[#0d1117] mb-6">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{exp.role}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <Briefcase size={13} className="text-slate-500" />
                      <span className="text-slate-400 text-sm">{exp.company}</span>
                    </div>
                  </div>
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
                    {exp.period}
                  </span>
                </div>

                <ul className="space-y-2.5">
                  {exp.points.map((point, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm text-slate-400">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-500 flex-shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 pt-4 border-t border-slate-800 flex flex-wrap gap-1.5">
                  {['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST API'].map((tech) => (
                    <span key={tech} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="section-divider max-w-4xl mx-auto" />

      {/* ── PROJECTS ── */}
      <section id="projects" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="font-mono text-cyan-400 text-xs tracking-widest uppercase mb-2">Portfolio</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Featured Projects</h2>
            <p className="text-slate-500 text-sm max-w-md mx-auto">Production-grade systems built with modern architectures</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {PROJECTS.map((project, i) => (
              <ProjectCard key={i} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider max-w-4xl mx-auto" />

      {/* ── EDUCATION ── */}
      <section id="education" className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <p className="font-mono text-cyan-400 text-xs tracking-widest uppercase mb-2">Academic Background</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Education</h2>
          </div>

          <div className="space-y-4 mb-16">
            {EDUCATION.map((edu, i) => (
              <div key={i} className="relative flex gap-5">
                <div className="flex flex-col items-center">
                  <div className="timeline-dot mt-1.5" style={edu.current ? {} : { background: 'rgba(30, 138, 255, 0.4)', boxShadow: 'none' }} />
                  {i < EDUCATION.length - 1 && <div className="flex-1 w-px bg-slate-800 mt-2" />}
                </div>

                <div className={`card-hover rounded-xl p-5 bg-[#0d1117] flex-1 mb-4 ${edu.current ? 'border-blue-500/20' : ''}`}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-slate-100 text-sm mb-1">{edu.degree}</h3>
                      <div className="flex items-center gap-2">
                        <BookOpen size={12} className="text-slate-600" />
                        <span className="text-slate-500 text-xs">{edu.institution}</span>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="font-mono text-xs text-slate-500">{edu.year}</div>
                      <div className="font-mono text-xs gradient-text font-semibold mt-0.5">{edu.score}</div>
                    </div>
                  </div>
                  {edu.current && (
                    <div className="mt-3 inline-flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                      <span className="text-green-400 text-xs font-mono">Currently Enrolled</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Achievements */}
          <div>
            <div className="text-center mb-8">
              <p className="font-mono text-cyan-400 text-xs tracking-widest uppercase mb-2">Recognition</p>
              <h2 className="text-2xl font-bold text-white">Achievements & Certifications</h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {ACHIEVEMENTS.map((ach, i) => (
                <div key={i} className="achievement-badge p-4 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${ach.color}15`, border: `1px solid ${ach.color}30` }}>
                    <ach.icon size={18} style={{ color: ach.color }} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-200 text-sm">{ach.title}</h4>
                    <p className="text-slate-500 text-xs mt-0.5">{ach.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Coursework */}
            <div className="mt-8 p-5 rounded-xl bg-[#0d1117] border border-slate-800">
              <div className="flex items-center gap-2 mb-3">
                <BookOpen size={14} className="text-slate-500" />
                <span className="text-slate-500 text-xs font-mono uppercase tracking-wider">Relevant Coursework</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Data Structures & Algorithms', 'Database Management Systems', 'Operating Systems', 'Computer Networks', 'Object-Oriented Programming'].map((course) => (
                  <span key={course} className="tech-tag">{course}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider max-w-4xl mx-auto" />

      {/* ── CONTACT ── */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <p className="font-mono text-cyan-400 text-xs tracking-widest uppercase mb-2">Let's Connect</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Open to Opportunities</h2>
          <p className="text-slate-500 text-sm leading-relaxed mb-10">
            Whether it's a full-time role, internship, or exciting project — I'm always open to discussing how I can contribute.
          </p>

          <div className="grid sm:grid-cols-3 gap-4 mb-10">
            {[
              { icon: Mail, label: 'Email', value: PORTFOLIO_CONFIG.email, href: `mailto:${PORTFOLIO_CONFIG.email}`, color: '#1e8aff' },
              { icon: Phone, label: 'Phone', value: PORTFOLIO_CONFIG.phone, href: `tel:${PORTFOLIO_CONFIG.phone.replace(/\s+/g, '')}`, color: '#00d2b4' },
              { icon: MapPin, label: 'Location', value: PORTFOLIO_CONFIG.location, href: '#', color: '#10b981' },
            ].map((contact) => (
              <a
                key={contact.label}
                href={contact.href}
                className="card-hover rounded-xl p-5 bg-[#0d1117] text-center block"
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3" style={{ background: `${contact.color}12`, border: `1px solid ${contact.color}30` }}>
                  <contact.icon size={16} style={{ color: contact.color }} />
                </div>
                <div className="text-slate-500 text-xs mb-1">{contact.label}</div>
                <div className="text-slate-300 text-xs font-medium break-all">{contact.value}</div>
              </a>
            ))}
          </div>

          <div className="flex items-center justify-center gap-4 mb-12">
            {[
              { icon: Linkedin, label: 'LinkedIn', href: PORTFOLIO_CONFIG.linkedin },
              { icon: Github, label: 'GitHub', href: PORTFOLIO_CONFIG.github },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-700 hover:border-slate-500 text-slate-400 hover:text-white transition-all text-sm"
              >
                <social.icon size={16} />
                {social.label}
              </a>
            ))}
          </div>

          <a
            href={`mailto:${PORTFOLIO_CONFIG.email}`}
            className="glow-btn inline-flex items-center gap-2 px-8 py-3.5 rounded-xl text-white font-medium"
          >
            <Mail size={16} />
            Send a Message
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/50 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #1e8aff, #00d2b4)' }}>
              <Terminal size={11} className="text-white" />
            </div>
            <span className="font-mono text-xs text-slate-600">{PORTFOLIO_CONFIG.name} — Portfolio 2026</span>
          </div>
          <div className="font-mono text-xs text-slate-700">
            Built with React + Tailwind CSS
          </div>
        </div>
      </footer>
    </div>
  );
}
