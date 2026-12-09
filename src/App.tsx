import { useEffect, useMemo, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import {
  ArrowDownRight, ArrowRight, BarChart3, Bookmark, BookOpen, Check,
  CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, Clock3, Compass,
  CreditCard, Globe2, GraduationCap, LayoutDashboard, LogOut, Menu, Moon,
  Play, Search, Settings2, ShieldCheck, Sparkles, Star, Sun, Trophy, User,
  Users, X, Zap
} from "lucide-react";
import { Link, NavLink, Route, Routes, useLocation, useNavigate, useParams } from "react-router-dom";
import { categories, courses, learningChapters, type Course } from "./data";

type Theme = "light" | "dark";
type Language = "id" | "en";

const copy = {
  id: {
    home: "Beranda", explore: "Jelajahi kelas", myLearning: "Pembelajaran saya",
    certificates: "Sertifikat", pricing: "Paket & harga", help: "Pusat bantuan",
    greeting: "Senang melihatmu kembali", continue: "Lanjutkan belajar",
    exploreAll: "Lihat semua", popular: "Kelas pilihan untukmu",
    popularSub: "Upgrade skill dengan kelas pilihan dari mentor berpengalaman.",
    categories: "Jelajahi berdasarkan kategori", overview: "Ringkasan belajarmu",
    hours: "Jam belajar", completed: "Kelas selesai", certificatesCount: "Sertifikat",
    search: "Cari kelas, topik, atau mentor...", seeAll: "Lihat semua kelas",
    start: "Mulai belajar", detail: "Lihat detail kelas", beginner: "Pemula",
    intermediate: "Menengah", lessons: "materi", students: "pelajar",
    duration: "Durasi", level: "Level", mentor: "Mentor", curriculum: "Kurikulum kelas",
    whatLearn: "Yang akan kamu pelajari", enroll: "Daftar kelas",
    dashboard: "Dashboard", signIn: "Masuk", signUp: "Daftar gratis",
    welcome: "Belajar hal baru, buka peluang baru.",
  },
  en: {
    home: "Home", explore: "Explore courses", myLearning: "My learning",
    certificates: "Certificates", pricing: "Plans & pricing", help: "Help center",
    greeting: "Welcome back", continue: "Continue learning",
    exploreAll: "Explore all", popular: "Picked for your next level",
    popularSub: "Upgrade your skills with courses led by experienced mentors.",
    categories: "Explore by category", overview: "Your learning overview",
    hours: "Learning hours", completed: "Completed courses", certificatesCount: "Certificates",
    search: "Search courses, topics, or mentors...", seeAll: "See all courses",
    start: "Start learning", detail: "Course details", beginner: "Beginner",
    intermediate: "Intermediate", lessons: "lessons", students: "learners",
    duration: "Duration", level: "Level", mentor: "Mentor", curriculum: "Course curriculum",
    whatLearn: "What you'll learn", enroll: "Enroll now",
    dashboard: "Dashboard", signIn: "Sign in", signUp: "Create account",
    welcome: "Learn something new. Create new opportunities.",
  }
};

function App() {
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem("skillora-theme") as Theme) || "light");
  const [language, setLanguage] = useState<Language>(() => (localStorage.getItem("skillora-language") as Language) || "id");
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = copy[language];
  const location = useLocation();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("skillora-theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("skillora-language", language);
    setMobileOpen(false);
  }, [language, location.pathname]);

  const toggleTheme = () => setTheme((current) => current === "light" ? "dark" : "light");

  return (
    <div className="app-shell">
      {mobileOpen && <button className="mobile-scrim" aria-label="Close menu" onClick={() => setMobileOpen(false)} />}
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <Link to="/" className="brand">
          <span className="brand-mark"><GraduationCap size={22} strokeWidth={2.5} /></span>
          <span>skillora<span className="brand-dot">.</span></span>
        </Link>
        <div className="workspace-label">WORKSPACE</div>
        <nav className="side-nav">
          <NavItem to="/" icon={<LayoutDashboard size={18} />} label={t.home} end />
          <NavItem to="/explore" icon={<Compass size={18} />} label={t.explore} />
          <NavItem to="/my-learning" icon={<BookOpen size={18} />} label={t.myLearning} />
          <NavItem to="/certificates" icon={<Trophy size={18} />} label={t.certificates} />
        </nav>
        <div className="workspace-label second-label">DISCOVER</div>
        <nav className="side-nav">
          <NavItem to="/pricing" icon={<CreditCard size={18} />} label={t.pricing} />
          <a className="side-link" href="mailto:hello@skillora.id"><ShieldCheck size={18} /><span>{t.help}</span></a>
        </nav>
        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <span className="upgrade-icon"><Sparkles size={17} /></span>
            <strong>Skillora Plus</strong>
            <p>Unlock your potential with unlimited learning.</p>
            <Link to="/pricing">Explore plans <ArrowRight size={14} /></Link>
          </div>
          <div className="sidebar-user">
            <div className="avatar avatar-small">DA</div>
            <div className="sidebar-user-copy"><strong>Daffa A.</strong><span>Free account</span></div>
            <button className="icon-button tiny" title="Settings"><Settings2 size={17} /></button>
          </div>
        </div>
      </aside>

      <div className="main-column">
        <header className="topbar">
          <button className="icon-button mobile-menu-button" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu size={20} /></button>
          <div className="breadcrumb"><span>Workspace</span><ChevronRight size={14} /><strong>{pageLabel(location.pathname, t)}</strong></div>
          <div className="topbar-actions">
            <label className="top-search"><Search size={16} /><input placeholder={t.search} onKeyDown={(e) => { if (e.key === "Enter") window.location.href = "/explore"; }} /></label>
            <button className="icon-button" onClick={() => setLanguage(language === "id" ? "en" : "id")} title="Change language"><Globe2 size={18} /><span className="language-label">{language.toUpperCase()}</span></button>
            <button className="icon-button" onClick={toggleTheme} title="Toggle theme">{theme === "light" ? <Moon size={18} /> : <Sun size={18} />}</button>
            <Link to="/login" className="top-avatar" title="Account"><span className="avatar">DA</span></Link>
          </div>
        </header>
        <main className="page-content">
          <Routes>
            <Route path="/" element={<Dashboard t={t} />} />
            <Route path="/explore" element={<Explore t={t} />} />
            <Route path="/course/:id" element={<CourseDetail t={t} />} />
            <Route path="/learn/:id" element={<LearningPage t={t} />} />
            <Route path="/my-learning" element={<MyLearning t={t} />} />
            <Route path="/certificates" element={<Certificates t={t} />} />
            <Route path="/pricing" element={<Pricing t={t} />} />
            <Route path="/login" element={<AuthPage mode="login" t={t} />} />
            <Route path="/register" element={<AuthPage mode="register" t={t} />} />
            <Route path="*" element={<NotFound t={t} />} />
          </Routes>
        </main>
        <footer className="app-footer"><span>© 2026 SKILLORA</span><span>Learn without limits <span className="footer-spark">✳</span></span></footer>
      </div>
    </div>
  );
}

function NavItem({ to, icon, label, end = false }: { to: string; icon: ReactNode; label: string; end?: boolean }) {
  return <NavLink to={to} end={end} className={({ isActive }) => `side-link ${isActive ? "active" : ""}`}>{icon}<span>{label}</span></NavLink>;
}

function pageLabel(path: string, t: typeof copy.id) {
  if (path.startsWith("/explore")) return t.explore;
  if (path.startsWith("/course")) return "Course details";
  if (path.startsWith("/learn")) return "Learning room";
  if (path.startsWith("/my-learning")) return t.myLearning;
  if (path.startsWith("/certificates")) return t.certificates;
  if (path.startsWith("/pricing")) return t.pricing;
  if (path.startsWith("/login") || path.startsWith("/register")) return "Account";
  return t.home;
}

function Dashboard({ t }: { t: typeof copy.id }) {
  const featured = courses[0];
  return (
    <div className="page-stack">
      <section className="welcome-row">
        <div><div className="eyebrow"><span className="eyebrow-dot" /> TUESDAY, DECEMBER 9, 2026</div><h1>{t.greeting}, Daffa <span className="wave">✦</span></h1><p className="muted">{t.welcome}</p></div>
        <Link to="/explore" className="button button-primary">{t.exploreAll}<ArrowRight size={16} /></Link>
      </section>

      <section className="hero-banner">
        <div className="hero-copy"><span className="hero-kicker"><Sparkles size={14} /> YOUR NEXT CHAPTER STARTS HERE</span><h2>Small steps today.<br /><em>Big things</em> tomorrow.</h2><p>One lesson at a time, build the skills that move you forward.</p><Link to="/explore" className="button button-white">Find your next course <ArrowRight size={16} /></Link></div>
        <div className="hero-art" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="hero-glass"><GraduationCap size={75} strokeWidth={1.2} /></div><div className="float-tag tag-one"><Zap size={15} /> Keep growing</div><div className="float-tag tag-two"><Star size={14} fill="currentColor" /> Your pace, your path</div><div className="hero-spark spark-a">✳</div><div className="hero-spark spark-b">✦</div></div>
      </section>

      <section className="stats-grid">
        <StatCard icon={<Clock3 size={19} />} label={t.hours} value="12.5" note="+2.5h this week" tone="violet" />
        <StatCard icon={<CheckCircle2 size={19} />} label={t.completed} value="08" note="Keep the momentum" tone="green" />
        <StatCard icon={<Trophy size={19} />} label={t.certificatesCount} value="03" note="Your achievements" tone="orange" />
        <StatCard icon={<BarChart3 size={19} />} label="Learning streak" value="6 days" note="You're on fire!" tone="blue" />
      </section>

      <section className="section-block">
        <SectionHeading title={t.continue} action="View learning" to="/my-learning" />
        <div className="continue-card">
          <div className="continue-image"><img src={featured.image} alt="" /><span className="image-label">IN PROGRESS</span></div>
          <div className="continue-info"><span className="course-category">{featured.category}</span><h3>{featured.title}</h3><p>Continue where you left off with Nadia Putri.</p><div className="progress-meta"><span>Course progress</span><strong>68%</strong></div><div className="progress-track"><span style={{ width: "68%" }} /></div><div className="continue-bottom"><span><BookOpen size={15} /> 21 of 32 lessons</span><Link to={`/learn/${featured.id}`} className="button button-primary button-small"><Play size={14} fill="currentColor" /> Continue</Link></div></div>
        </div>
      </section>

      <section className="section-block">
        <SectionHeading title={t.categories} action={t.seeAll} to="/explore" />
        <div className="category-grid">{categories.map((cat) => <Link key={cat.name} to="/explore" className={`category-card tone-${cat.tone}`}><span className="category-symbol">{cat.icon}</span><span className="category-text"><strong>{cat.name}</strong><small>{cat.total}</small></span><ArrowDownRight size={17} className="category-arrow" /></Link>)}</div>
      </section>

      <section className="section-block">
        <SectionHeading title={t.popular} subtitle={t.popularSub} action={t.seeAll} to="/explore" />
        <div className="course-grid">{courses.slice(1, 4).map((course) => <CourseCard key={course.id} course={course} />)}</div>
      </section>
    </div>
  );
}

function StatCard({ icon, label, value, note, tone }: { icon: ReactNode; label: string; value: string; note: string; tone: string }) {
  return <div className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><span className="stat-label">{label}</span><strong className="stat-value">{value}</strong><small>{note}</small></div>;
}

function SectionHeading({ title, subtitle, action, to }: { title: string; subtitle?: string; action: string; to: string }) {
  return <div className="section-heading"><div><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div><Link to={to} className="text-link">{action}<ArrowRight size={15} /></Link></div>;
}

function CourseCard({ course }: { course: Course }) {
  const [saved, setSaved] = useState(false);
  return <article className="course-card"><Link to={`/course/${course.id}`} className="course-image-link"><div className="course-image"><img src={course.image} alt="" /><span className="image-category">{course.category}</span></div></Link><div className="course-card-body"><div className="course-card-meta"><span><Star size={13} fill="currentColor" /> {course.rating}</span><span>{course.students} learners</span></div><Link to={`/course/${course.id}`} className="course-title-link"><h3>{course.title}</h3></Link><p className="course-mentor">By {course.mentor}</p><div className="course-card-footer"><strong>{course.price}</strong><button className={`bookmark-button ${saved ? "saved" : ""}`} aria-label="Save course" onClick={() => setSaved(!saved)}><Bookmark size={17} fill={saved ? "currentColor" : "none"} /></button></div></div></article>;
}

function Explore({ t }: { t: typeof copy.id }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("All");
  const filters = ["All", "Design", "Development", "Data", "Business"];
  const filtered = useMemo(() => courses.filter((course) => (active === "All" || course.category === active) && (course.title + course.mentor + course.category).toLowerCase().includes(query.toLowerCase())), [active, query]);
  return <div className="page-stack"><div className="page-intro"><div className="eyebrow"><span className="eyebrow-dot" /> LEARN SOMETHING NEW</div><h1>Explore <span className="text-gradient">courses.</span></h1><p>Discover practical skills, learn from industry experts, and make your next move.</p></div><div className="explore-toolbar"><label className="explore-search"><Search size={18} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search for courses, skills, or mentors..." /></label><button className="filter-button"><Settings2 size={16} /> Filters <ChevronDown size={14} /></button></div><div className="filter-pills">{filters.map((filter) => <button key={filter} onClick={() => setActive(filter)} className={active === filter ? "filter-pill active" : "filter-pill"}>{filter}</button>)}</div><div className="result-line"><strong>{filtered.length} courses</strong><span>Curated for curious minds</span></div>{filtered.length ? <div className="course-grid">{filtered.map((course) => <CourseCard key={course.id} course={course} />)}</div> : <div className="empty-state"><Search size={26} /><h3>No courses found</h3><p>Try another keyword or category.</p><button className="button button-soft" onClick={() => { setQuery(""); setActive("All"); }}>Clear filters</button></div>}</div>;
}

function CourseDetail({ t }: { t: typeof copy.id }) {
  const { id } = useParams();
  const course = courses.find((item) => item.id === id) || courses[0];
  return <div className="page-stack"><Link to="/explore" className="back-link"><ChevronLeft size={16} /> Back to courses</Link><div className="detail-layout"><div className="detail-main"><div className="detail-cover"><img src={course.image} alt="" /><span className="image-label">{course.category.toUpperCase()}</span><div className="cover-play"><Play size={22} fill="currentColor" /></div></div><div className="detail-heading"><div className="course-card-meta"><span><Star size={14} fill="currentColor" /> {course.rating}</span><span>{course.students} learners</span><span>{course.level}</span></div><h1>{course.title}</h1><p>{course.description}</p></div><div className="detail-section"><h2>{t.whatLearn}</h2><div className="learn-list">{["Understand the core concepts and essential workflow","Build practical projects from real-world case studies","Develop a portfolio-ready skill set","Learn proven tips from an industry professional"].map((item) => <span key={item}><CheckCircle2 size={17} /> {item}</span>)}</div></div><div className="detail-section"><h2>{t.curriculum}</h2><div className="curriculum-list">{learningChapters.map((chapter, index) => <div className="chapter-row" key={chapter}><span className="chapter-number">{String(index + 1).padStart(2, "0")}</span><span>{chapter}</span><small>{index % 2 === 0 ? "12 min" : "18 min"}</small><ChevronDown size={16} /></div>)}</div></div></div><aside className="enroll-card"><div className="enroll-price">{course.price}<span> one-time payment</span></div><Link to={`/learn/${course.id}`} className="button button-primary button-full">{t.enroll}<ArrowRight size={16} /></Link><p className="enroll-note"><ShieldCheck size={15} /> Lifetime access · Learn at your own pace</p><div className="enroll-divider" /><h3>This course includes</h3><span><Play size={15} /> {course.duration} on-demand video</span><span><BookOpen size={15} /> {course.lessons} learning materials</span><span><Trophy size={15} /> Certificate of completion</span><span><Users size={15} /> Community access</span><div className="mentor-box"><div className="avatar mentor-avatar">{course.mentor.split(" ").map((n) => n[0]).join("")}</div><div><small>YOUR INSTRUCTOR</small><strong>{course.mentor}</strong><span>{course.role}</span></div></div></aside></div></div>;
}

function LearningPage({ t }: { t: typeof copy.id }) {
  const { id } = useParams();
  const course = courses.find((item) => item.id === id) || courses[0];
  const [chapter, setChapter] = useState(0);
  const [done, setDone] = useState<number[]>([]);
  const completed = done.length;
  return <div className="learning-page"><div className="learning-top"><Link to="/my-learning" className="back-link"><ChevronLeft size={16} /> My learning</Link><span className="learning-course-name">{course.title}</span><span className="learning-progress-label">{Math.round(completed / learningChapters.length * 100)}% complete</span></div><div className="learning-layout"><div className="video-area"><div className="video-placeholder"><div className="video-glow" /><button className="big-play" onClick={() => setDone((prev) => prev.includes(chapter) ? prev : [...prev, chapter])}><Play size={27} fill="currentColor" /></button><span>LESSON {String(chapter + 1).padStart(2, "0")}</span><strong>{learningChapters[chapter]}</strong></div><div className="lesson-under"><span className="course-category">{course.category}</span><h1>{learningChapters[chapter]}</h1><p>Welcome to this lesson. Follow along with the material, take notes, and mark the lesson as complete when you're ready.</p><button className="button button-primary" onClick={() => setDone((prev) => prev.includes(chapter) ? prev : [...prev, chapter])}>{done.includes(chapter) ? <Check size={16} /> : <CheckCircle2 size={16} />}{done.includes(chapter) ? "Completed" : "Mark as complete"}</button></div></div><aside className="lesson-sidebar"><div className="lesson-side-head"><strong>Course content</strong><span>{completed}/{learningChapters.length} completed</span></div><div className="progress-track"><span style={{ width: `${completed / learningChapters.length * 100}%` }} /></div>{learningChapters.map((item, index) => <button key={item} className={`lesson-item ${chapter === index ? "active" : ""}`} onClick={() => setChapter(index)}><span className="lesson-check">{done.includes(index) ? <Check size={13} /> : String(index + 1).padStart(2, "0")}</span><span>{item}<small>{index % 2 === 0 ? "12 min" : "18 min"}</small></span><Play size={14} /></button>)}</aside></div></div>;
}

function MyLearning({ t }: { t: typeof copy.id }) {
  const activeCourses = courses.filter((course) => course.progress);
  return <div className="page-stack"><div className="page-intro"><div className="eyebrow"><span className="eyebrow-dot" /> YOUR PERSONAL SPACE</div><h1>My <span className="text-gradient">learning.</span></h1><p>Every lesson brings you one step closer to your goals.</p></div><div className="learning-tabs"><button className="active">In progress <span>2</span></button><button>Completed <span>8</span></button><button>Saved <span>4</span></button></div><div className="my-learning-list">{activeCourses.map((course) => <div className="my-course-row" key={course.id}><img src={course.image} alt="" /><div className="my-course-copy"><span className="course-category">{course.category}</span><h3>{course.title}</h3><p>By {course.mentor}</p><div className="progress-track"><span style={{ width: `${course.progress}%` }} /></div><small>{course.progress}% completed</small></div><Link to={`/learn/${course.id}`} className="button button-soft button-small">Continue <ArrowRight size={14} /></Link></div>)}</div></div>;
}

function Certificates({ t }: { t: typeof copy.id }) {
  return <div className="page-stack"><div className="page-intro"><div className="eyebrow"><span className="eyebrow-dot" /> YOUR ACHIEVEMENTS</div><h1>Made it <span className="text-gradient">happen.</span></h1><p>A little reminder of how far you've come. Keep going!</p></div><div className="certificate-grid"><div className="certificate-preview"><div className="cert-top">SKILLORA <span>✳</span></div><div className="cert-decoration">✳</div><span className="cert-kicker">CERTIFICATE OF COMPLETION</span><h2>Certificate<br />of Achievement</h2><p>This certificate is proudly presented to</p><strong>Daffa Alsyabana</strong><small>For successfully completing UI Design Fundamentals</small><div className="cert-bottom"><span>NADIA PUTRI<br /><small>COURSE INSTRUCTOR</small></span><span>SKILLORA<br /><small>DECEMBER 2026</small></span></div></div><div className="certificate-aside"><span className="stat-icon green"><Trophy size={20} /></span><h2>Keep collecting wins.</h2><p>You've earned 3 certificates so far. Every new skill is another achievement worth celebrating.</p><Link to="/explore" className="button button-primary">Find a new course <ArrowRight size={16} /></Link></div></div></div>;
}

function Pricing({ t }: { t: typeof copy.id }) {
  return <div className="page-stack"><div className="page-intro centered"><div className="eyebrow"><span className="eyebrow-dot" /> INVEST IN YOURSELF</div><h1>Choose your <span className="text-gradient">growth plan.</span></h1><p>Start learning for free. Upgrade when you're ready for more.</p></div><div className="pricing-grid"><PriceCard name="Free" price="Rp0" description="A great place to start your learning journey." features={["Access to free courses","Basic learning dashboard","Community access","Track your progress"]} /><PriceCard name="Plus" price="Rp79.000" suffix="/ month" description="For curious minds ready to go further." featured features={["Everything in Free","Unlimited premium courses","Downloadable resources","Verified certificates","Priority mentor Q&A"]} /><PriceCard name="Pro" price="Rp699.000" suffix="/ year" description="Your all-access pass to lifelong learning." features={["Everything in Plus","Save 26% with yearly billing","Exclusive learning paths","Career toolkit & templates","Early access to new courses"]} /></div><p className="pricing-footnote"><ShieldCheck size={15} /> No hidden fees. Cancel anytime. Secure checkout coming soon.</p></div>;
}

function PriceCard({ name, price, suffix, description, features, featured = false }: { name: string; price: string; suffix?: string; description: string; features: string[]; featured?: boolean }) {
  return <div className={`price-card ${featured ? "featured" : ""}`}>{featured && <span className="popular-badge"><Sparkles size={13} /> MOST POPULAR</span>}<span className="price-name">{name}</span><p>{description}</p><div className="price-amount">{price}<small>{suffix}</small></div><Link to="/register" className={featured ? "button button-primary button-full" : "button button-outline button-full"}>Get started <ArrowRight size={15} /></Link><div className="price-divider" /><strong>What's included</strong>{features.map((feature) => <span className="price-feature" key={feature}><CheckCircle2 size={16} /> {feature}</span>)}</div>;
}

function AuthPage({ mode, t }: { mode: "login" | "register"; t: typeof copy.id }) {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const isRegister = mode === "register";
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); navigate("/"); };
  return <div className="auth-wrap"><div className="auth-card"><Link to="/" className="brand auth-brand"><span className="brand-mark"><GraduationCap size={22} /></span><span>skillora<span className="brand-dot">.</span></span></Link><div className="eyebrow"><span className="eyebrow-dot" /> YOUR NEXT CHAPTER</div><h1>{isRegister ? "Create your account." : "Welcome back."}</h1><p>{isRegister ? "Start building the skills for your next big thing." : "Your next lesson is just one step away."}</p><form onSubmit={submit} className="auth-form">{isRegister && <label>Full name<input required placeholder="Your name" /></label>}<label>Email address<input required type="email" placeholder="you@example.com" /></label><label>Password<div className="password-field"><input required type={showPassword ? "text" : "password"} minLength={6} placeholder="At least 6 characters" /><button type="button" onClick={() => setShowPassword(!showPassword)}>{showPassword ? "Hide" : "Show"}</button></div></label>{!isRegister && <div className="auth-forgot"><label className="remember"><input type="checkbox" /> Remember me</label><a href="mailto:hello@skillora.id">Forgot password?</a></div>}<button className="button button-primary button-full" type="submit">{isRegister ? "Create account" : "Sign in"}<ArrowRight size={16} /></button></form><div className="auth-switch">{isRegister ? "Already have an account?" : "New to Skillora?"} <Link to={isRegister ? "/login" : "/register"}>{isRegister ? "Sign in" : "Create account"}</Link></div><div className="demo-note"><ShieldCheck size={15} /> Demo interface — authentication will connect to the backend later.</div></div></div>;
}

function NotFound({ t }: { t: typeof copy.id }) {
  return <div className="empty-state not-found"><span className="not-found-code">404</span><h1>Lost your way?</h1><p>This page doesn't exist, but your learning journey is still on track.</p><Link to="/" className="button button-primary">Back to home <ArrowRight size={16} /></Link></div>;
}

export default App;
