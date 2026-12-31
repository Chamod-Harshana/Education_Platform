import React, { useState, useEffect } from "react";

const DEFAULT_BATCHES = [
  {
    id: "2027",
    year: "2027",
    title: "2027 Batch",
    description:
      "Revision & Paper Class focus with full syllabus coverage and timed mock exams.",
    featured: false,
  },
  {
    id: "2028",
    year: "2028",
    title: "2028 Batch",
    description:
      "Theory & Practical mastery with weekly assessments and personalized feedback.",
    featured: true,
  },
  {
    id: "2029",
    year: "2029",
    title: "2029 Batch",
    description:
      "Foundation & Core Concepts built step-by-step from the very beginning.",
    featured: false,
  },
];

const INITIAL_USERS = [
  { username: "dhanushka", password: "dhanushka123#", role: "admin" },
  { username: "pasindu", password: "pasindu123#", role: "student" },
];

const TEXT = {
  en: {
    navHome: "Home",
    navClasses: "Classes",
    navAbout: "About",
    signIn: "Sign in",
    logout: "Logout",
    heroTag: "A/L COMBINED MATHEMATICS",
    heroTitle1: "Combined Maths",
    heroTitle2: "Made Clear & Simple.",
    heroDesc:
      "Master Pure & Applied Mathematics with structured theory lessons, step-by-step past paper discussions, and weekly assessments.",
    joinBtn: "Join Classes →",
    aboutBtn: "About Teacher",
    stat1Val: "100%",
    stat1Label: "Syllabus Coverage",
    stat2Val: "Weekly",
    stat2Label: "Paper Discussions",
    stat3Val: "90%+",
    stat3Label: "A/B Pass Rate",
    classesTitle: "Available Tuition Batches",
    classesSub: "Select your A/L batch to join and access class materials.",
    popularBadge: "Popular",
    batchTitleSuffix: "Batch",
    joinBatchPrefix: "Join",
    joinBatchSuffix: "Class",
    joinedBatchPrefix: "Joined",
    teacherBadge: "MEET YOUR TEACHER",
    teacherName: "Dhanushka",
    teacherDegree: "B.Sc. Eng. (Hons) Electrical & Electronic Engineering (UG)",
    teacherUni: "Faculty of Engineering, University of Peradeniya",
    teacherBio:
      "Passionate about making A/L Combined Mathematics intuitive and exam-ready. With a strong engineering foundation from Peradeniya, every lesson breaks down complex Pure and Applied Maths concepts into clear, logical steps.",
    aboutTitle: "Why Learn With Us?",
    f1Title: "Clear Study Notes",
    f1Desc: "Well-organized PDFs and summary sheets for every lesson.",
    f2Title: "Live & Recorded",
    f2Desc: "Attend live sessions or rewatch recordings anytime you need.",
    f3Title: "Weekly Assessments",
    f3Desc: "Track your progress with regular quizzes and past-paper discussions.",
    loginTitle: "Welcome Back 👋",
    loginSub: "Sign in to access your class materials.",
    usernameLabel: "Username",
    passwordLabel: "Password",
    loginBtn: "Sign In",
    noAccount: "Don't have an account?",
    registerHere: "Register here",
  },
  si: {
    navHome: "මුල් පිටුව",
    navClasses: "පන්ති",
    navAbout: "අප ගැන",
    signIn: "Sign in",
    logout: "Logout",
    heroTag: "උසස් පෙළ සංයුක්ත ගණිතය",
    heroTitle1: "සංයුක්ත ගණිතය",
    heroTitle2: "පැහැදිලිව සහ සරලව",
    heroDesc:
      "ක්‍රමවත් සිද්ධාන්ත පාඩම්, පියවරෙන් පියවර පසුගිය ප්‍රශ්න පත්‍ර සාකච්ඡා සහ සතිපතා ඇගයීම් සමඟ ශුද්ධ හා ව්‍යවහාරික ගණිතය ජය ගන්න.",
    joinBtn: "පන්තියට එක්වන්න →",
    aboutBtn: "ගුරුවරයා ගැන",
    stat1Val: "100%",
    stat1Label: "විෂය නිර්දේශ ආවරණය",
    stat2Val: "සතිපතා",
    stat2Label: "ප්‍රශ්න පත්‍ර සාකච්ඡා",
    stat3Val: "90%+",
    stat3Label: "A/B සාමාර්ථ අනුපාතය",
    classesTitle: "පවතින පන්ති කණ්ඩායම්",
    classesSub: "පන්තියට එක්වී පාඩම් ද්‍රව්‍ය ලබා ගැනීමට ඔබේ උසස් පෙළ වර්ෂය තෝරන්න.",
    popularBadge: "ජනප්‍රිය",
    batchTitleSuffix: "කණ්ඩායම",
    joinBatchPrefix: "",
    joinBatchSuffix: "පන්තියට එක්වන්න",
    joinedBatchPrefix: "සම්බන්ධ විය",
    teacherBadge: "ඔබේ ගුරුවරයා ගැන",
    teacherName: "ධනුෂ්ක (Dhanushka)",
    teacherDegree: "B.Sc. Eng. (Hons) Electrical & Electronic Engineering (UG)",
    teacherUni: "ඉංජිනේරු පීඨය, පේරාදෙණිය විශ්වවිද්‍යාලය (UOP)",
    teacherBio:
      "උසස් පෙළ සංයුක්ත ගණිතය සරලව හා තාර්කිකව අවබෝධ කර දෙමින්, ශුද්ධ හා ව්‍යවහාරික ගණිතයේ ඕනෑම ගැටලුවක් විභාගයේදී විශ්වාසයෙන් යුතුව විසඳීමට සිසුන් පුහුණු කරයි.",
    aboutTitle: "අපගේ විශේෂත්වය",
    f1Title: "පැහැදිලි සටහන් (PDF)",
    f1Desc: "සෑම පාඩමක් සඳහාම පිළිවෙලට සකස් කළ PDF සටහන්.",
    f2Title: "Live & Recorded",
    f2Desc: "සජීවී පන්ති වලට සහභාගී වීමට හෝ පටිගත කිරීම් නැරඹීමට.",
    f3Title: "සතිපතා ඇගයීම්",
    f3Desc: "නිරන්තර ප්‍රශ්න පත්‍ර හා පසුගිය විභාග ගැටලු සාකච්ඡා.",
    loginTitle: "නැවත සාදරයෙන් පිළිගනිමු 👋",
    loginSub: "පන්ති පාඩම් වෙත පිවිසීමට ඇතුළු වන්න.",
    usernameLabel: "පරිශීලක නාමය",
    passwordLabel: "මුරපදය",
    loginBtn: "ඇතුළු වන්න",
    noAccount: "ගිණුමක් නැද්ද?",
    registerHere: "ලියාපදිංචි වන්න",
  },
};

export default function App() {
  const [lang, setLang] = useState("en");
  const t = TEXT[lang];

  const [batches, setBatches] = useState(() => {
    const saved = localStorage.getItem("bp_batches");
    return saved ? JSON.parse(saved) : DEFAULT_BATCHES;
  });

  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem("bp_users");
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem("bp_current_user");
    return saved ? JSON.parse(saved) : null;
  });

  const [joinedBatches, setJoinedBatches] = useState(() => {
    const saved = localStorage.getItem("bp_joined");
    return saved ? JSON.parse(saved) : {};
  });

  const [authModal, setAuthModal] = useState(null); // "login" | "signup" | null
  const [loginForm, setLoginForm] = useState({ username: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockUntil, setLockUntil] = useState(0);
  const [signupForm, setSignupForm] = useState({
    username: "",
    password: "",
    batch: "2027",
  });
  const [authError, setAuthError] = useState("");

  const [showAddYearModal, setShowAddYearModal] = useState(false);
  const [newYear, setNewYear] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [yearError, setYearError] = useState("");

  const [toast, setToast] = useState("");

  useEffect(() => {
    localStorage.setItem("bp_batches", JSON.stringify(batches));
  }, [batches]);

  useEffect(() => {
    localStorage.setItem("bp_users", JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("bp_current_user", JSON.stringify(currentUser));
    } else {
      localStorage.removeItem("bp_current_user");
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem("bp_joined", JSON.stringify(joinedBatches));
  }, [joinedBatches]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setAuthError("");
    const now = Date.now();
    if (now < lockUntil) {
      const secs = Math.ceil((lockUntil - now) / 1000);
      setAuthError(`Too many failed attempts. Please wait ${secs}s.`);
      return;
    }
    const found = users.find(
      (u) =>
        u.username.toLowerCase() === loginForm.username.trim().toLowerCase() &&
        u.password === loginForm.password
    );
    if (!found) {
      const nextFails = failedAttempts + 1;
      setFailedAttempts(nextFails);
      if (nextFails >= 5) {
        setLockUntil(Date.now() + 30000);
        setFailedAttempts(0);
        setAuthError("Too many failed attempts. Please wait 30s.");
      } else {
        setAuthError("Incorrect username or password");
      }
      return;
    }
    setFailedAttempts(0);
    setCurrentUser({ username: found.username, role: found.role });
    setAuthModal(null);
    setLoginForm({ username: "", password: "" });
    showToast(`Welcome back, ${found.username}!`);
  };

  const handleSignup = (e) => {
    e.preventDefault();
    setAuthError("");
    const uname = signupForm.username.trim();
    if (!uname || !signupForm.password) {
      setAuthError("Please fill in all fields.");
      return;
    }
    if (users.some((u) => u.username.toLowerCase() === uname.toLowerCase())) {
      setAuthError("Username already exists.");
      return;
    }
    const newUser = {
      username: uname,
      password: signupForm.password,
      role: "student",
    };
    setUsers((prev) => [...prev, newUser]);
    setCurrentUser({ username: newUser.username, role: "student" });
    setJoinedBatches((prev) => ({
      ...prev,
      [newUser.username]: [signupForm.batch],
    }));
    setAuthModal(null);
    setSignupForm({ username: "", password: "", batch: batches[0]?.year || "2027" });
    showToast(`Account created! Joined ${signupForm.batch} Class.`);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    showToast("Logged out successfully.");
  };

  const handleJoinClass = (year) => {
    if (!currentUser) {
      setSignupForm((prev) => ({ ...prev, batch: year }));
      setAuthError("");
      setAuthModal("login");
      return;
    }
    if (currentUser.role === "admin") {
      showToast("Logged in as Admin. Switch to a student account to join.");
      return;
    }
    const userBatches = joinedBatches[currentUser.username] || [];
    if (userBatches.includes(year)) {
      showToast(`You have already joined the ${year} Class.`);
      return;
    }
    setJoinedBatches((prev) => ({
      ...prev,
      [currentUser.username]: [...userBatches, year],
    }));
    showToast(`Successfully joined the ${year} Class!`);
  };

  const handleAddYear = (e) => {
    e.preventDefault();
    if (currentUser?.role !== "admin") {
      setYearError("Only a logged-in admin can add batches.");
      return;
    }
    setYearError("");
    const trimmedYear = newYear.trim();
    const yearNum = Number(trimmedYear);
    if (!/^\d{4}$/.test(trimmedYear) || yearNum < 2026 || yearNum > 2035) {
      setYearError("Please enter a realistic A/L year (2026–2035).");
      return;
    }
    if (batches.some((b) => b.year === trimmedYear)) {
      setYearError(`${trimmedYear} Class already exists.`);
      return;
    }
    const newBatch = {
      id: trimmedYear,
      year: trimmedYear,
      title: `${trimmedYear} Batch`,
      description:
        newDesc.trim() ||
        "Structured lessons, clear explanations, and guided exam practice.",
      featured: false,
    };
    setBatches((prev) =>
      [...prev, newBatch].sort((a, b) => Number(a.year) - Number(b.year))
    );
    setNewYear("");
    setNewDesc("");
    setShowAddYearModal(false);
    showToast(`Added ${trimmedYear} Class!`);
  };

  const handleDeleteYear = (year) => {
    if (currentUser?.role !== "admin") {
      showToast("Only a logged-in admin can delete batches.");
      return;
    }
    setBatches((prev) => prev.filter((b) => b.year !== year));
    showToast(`Deleted ${year} Class.`);
  };

  const studentJoined =
    currentUser && currentUser.role === "student"
      ? joinedBatches[currentUser.username] || []
      : [];

  return (
    <div className={`app ${lang === "si" ? "lang-si" : "lang-en"}`}>
      {/* Top Navigation Bar */}
      <header className="navbar">
        <div className="container nav-content">
          {/* Left: Brand Logo */}
          <a href="#home" className="brand">
            <span className="brand-icon">∑</span>
            <div className="brand-info">
              <span className="brand-title">Maths with Dhanushka</span>
              <span className="brand-sub">COMBINED MATHS • A/L</span>
            </div>
          </a>

          {/* Center: Navigation Links */}
          <nav className="nav-links" aria-label="Main navigation">
            <a href="#home">{t.navHome}</a>
            <a href="#classes">{t.navClasses}</a>
            <a href="#about">{t.navAbout}</a>
          </nav>

          {/* Right: Language Toggle & Sign In */}
          <div className="nav-actions">
            <div className="lang-toggle" role="group" aria-label="Language">
              <button
                type="button"
                className={`lang-btn ${lang === "si" ? "active" : ""}`}
                onClick={() => setLang("si")}
              >
                සිං
              </button>
              <button
                type="button"
                className={`lang-btn ${lang === "en" ? "active" : ""}`}
                onClick={() => setLang("en")}
              >
                EN
              </button>
            </div>

            {currentUser ? (
              <>
                <span className="user-pill">
                  {currentUser.role === "admin" ? "Admin" : "Student"}:{" "}
                  <strong>{currentUser.username}</strong>
                </span>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={handleLogout}
                >
                  {t.logout}
                </button>
              </>
            ) : (
              <button
                type="button"
                className="btn btn-signin"
                onClick={() => {
                  setAuthError("");
                  setAuthModal("login");
                }}
              >
                <span>↪</span> {t.signIn}
              </button>
            )}
          </div>
        </div>
      </header>

      <main id="home">
        {currentUser?.role === "admin" ? (
          /* Admin Dashboard View */
          <section className="classes-section">
            <div className="container">
              <div className="section-header">
                <span className="badge">Admin Dashboard</span>
                <h1>Manage Tuition Classes</h1>
                <p>
                  Add new class years or remove existing ones. Changes appear
                  immediately for all students.
                </p>
              </div>

              <div id="classes" className="batch-grid">
                {batches.map((batch) => (
                  <div key={batch.id} className="batch-card">
                    <div className="batch-card-top">
                      <div className="batch-year">{batch.year}</div>
                      <button
                        type="button"
                        className="btn-delete"
                        onClick={() => handleDeleteYear(batch.year)}
                      >
                        Delete
                      </button>
                    </div>
                    <h2>{batch.title}</h2>
                    <p>{batch.description}</p>
                    <div className="admin-status">Visible to Students</div>
                  </div>
                ))}

                <button
                  type="button"
                  className="batch-card add-year-box"
                  onClick={() => {
                    setYearError("");
                    setShowAddYearModal(true);
                  }}
                >
                  <div className="plus-circle">+</div>
                  <h2>Add New Year</h2>
                  <p>Click to create a new tuition class batch.</p>
                </button>
              </div>
            </div>
          </section>
        ) : (
          <>
            {/* Hero Section */}
            <section className="hero">
              <div className="hero-blob blob-1" aria-hidden="true" />
              <div className="hero-blob blob-2" aria-hidden="true" />
              <div className="hero-blob blob-3" aria-hidden="true" />
              <span className="float-sym fs-1" aria-hidden="true">∫</span>
              <span className="float-sym fs-2" aria-hidden="true">Σ</span>
              <span className="float-sym fs-3" aria-hidden="true">π</span>
              <span className="float-sym fs-4" aria-hidden="true">√</span>
              <span className="float-sym fs-5" aria-hidden="true">θ</span>

              <div className="container hero-grid">
                <div className="hero-left">
                  <div className="hero-tag">
                    <span className="dot" /> {t.heroTag}
                  </div>
                  <h1>
                    {t.heroTitle1}{" "}
                    <span className="highlight-gradient">{t.heroTitle2}</span>
                  </h1>
                  <p className="hero-desc">{t.heroDesc}</p>

                  <div className="hero-cta">
                    <a href="#classes" className="btn btn-primary-lg">
                      {t.joinBtn}
                    </a>
                    <a href="#about" className="btn btn-outline-lg">
                      {t.aboutBtn}
                    </a>
                  </div>

                  <div className="hero-stats">
                    <div className="stat-card stat-blue">
                      <span className="stat-icon">📘</span>
                      <div>
                        <strong>{t.stat1Val}</strong>
                        <span>{t.stat1Label}</span>
                      </div>
                    </div>
                    <div className="stat-card stat-purple">
                      <span className="stat-icon">📝</span>
                      <div>
                        <strong>{t.stat2Val}</strong>
                        <span>{t.stat2Label}</span>
                      </div>
                    </div>
                    <div className="stat-card stat-orange">
                      <span className="stat-icon">🏆</span>
                      <div>
                        <strong>{t.stat3Val}</strong>
                        <span>{t.stat3Label}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: Colourful Maths Illustration + Teacher Image */}
                <div className="hero-right">
                  <div className="teacher-box">
                    <span className="math-sym sym-1">π</span>
                    <span className="math-sym sym-2">∑</span>
                    <span className="math-sym sym-3">∫</span>
                    <span className="math-sym sym-4">√</span>
                    <span className="math-sym sym-5">θ</span>
                    <span className="math-sym sym-6">∞</span>
                    <span className="math-sym sym-7">Δ</span>
                    <div className="geo-triangle" aria-hidden="true" />
                    <img
                      src="/sir.png"
                      alt="Dhanushka Sir - Combined Maths"
                      className="teacher-img"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Classes Section */}
            <section id="classes" className="classes-section">
              <div className="container">
                <div className="section-header">
                  <h2>{t.classesTitle}</h2>
                  <p>{t.classesSub}</p>
                </div>

                <div className="batch-grid">
                  {batches.map((batch, idx) => {
                    const isJoined = studentJoined.includes(batch.year);
                    const accents = ["blue", "purple", "pink", "orange"];
                    const accent = accents[idx % accents.length];
                    const joinLabel =
                      lang === "si"
                        ? isJoined
                          ? `${batch.year} ${t.joinedBatchPrefix} ✓`
                          : `${batch.year} ${t.joinBatchSuffix}`
                        : isJoined
                        ? `${t.joinedBatchPrefix} ${batch.year} ✓`
                        : `${t.joinBatchPrefix} ${batch.year} ${t.joinBatchSuffix}`;

                    return (
                      <div
                        key={batch.id}
                        className={`batch-card batch-accent-${accent}`}
                      >
                        {batch.year === "2028" && (
                          <div className="batch-tag">{t.popularBadge}</div>
                        )}
                        <div className="batch-year-box">
                          {batch.year} {t.batchTitleSuffix}
                        </div>
                        <p>{batch.description}</p>
                        <button
                          type="button"
                          className={`btn-3d btn-3d-${accent} ${
                            isJoined ? "btn-3d-joined" : ""
                          }`}
                          onClick={() => handleJoinClass(batch.year)}
                        >
                          {joinLabel}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          </>
        )}

        {/* About Teacher Section */}
        <section id="about" className="about-teacher-section">
          <div className="container about-grid">
            <div className="about-image-wrap">
              <div className="about-image-box">
                <img
                  src="/sir-about.png"
                  alt="Dhanushka - University of Peradeniya"
                  className="about-teacher-img"
                />
              </div>
            </div>
            <div className="about-content">
              <span className="hero-tag">
                <span className="dot" /> {t.teacherBadge}
              </span>
              <h2>{t.teacherName}</h2>
              <div className="uni-card">
                <div className="uni-crest" aria-hidden="true">🏛️</div>
                <div>
                  <strong>{t.teacherDegree}</strong>
                  <span>{t.teacherUni}</span>
                </div>
              </div>
              <p className="about-bio">{t.teacherBio}</p>
            </div>
          </div>
        </section>

        {/* Why Learn With Us Section */}
        <section className="features">
          <div className="container">
            <div className="section-header">
              <h2>{t.aboutTitle}</h2>
            </div>
            <div className="features-grid">
              <div className="feature-item feature-blue">
                <div className="feature-icon">📘</div>
                <h3>{t.f1Title}</h3>
                <p>{t.f1Desc}</p>
              </div>
              <div className="feature-item feature-purple">
                <div className="feature-icon">🎥</div>
                <h3>{t.f2Title}</h3>
                <p>{t.f2Desc}</p>
              </div>
              <div className="feature-item feature-pink">
                <div className="feature-icon">📝</div>
                <h3>{t.f3Title}</h3>
                <p>{t.f3Desc}</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-content">
          <p>&copy; 2027 Maths with Dhanushka. All rights reserved.</p>
        </div>
      </footer>

      {/* Login Modal */}
      {authModal === "login" && (
        <div
          className="modal-backdrop open"
          onClick={(e) => e.target === e.currentTarget && setAuthModal(null)}
        >
          <div className="modal modal-split" role="dialog" aria-labelledby="loginTitle">
            <button
              type="button"
              className="modal-close"
              onClick={() => setAuthModal(null)}
              aria-label="Close"
            >
              &times;
            </button>

            <div className="modal-left">
              <div className="modal-grad-header">
                <span className="modal-float-sym ms-1">∫</span>
                <span className="modal-float-sym ms-2">π</span>
                <span className="modal-float-sym ms-3">√</span>
                <span className="modal-float-sym ms-4">Σ</span>
                <h2 id="loginTitle">{t.loginTitle}</h2>
                <p>{t.loginSub}</p>
              </div>

              <div className="modal-form-body">
                {authError && <div className="form-error">{authError}</div>}
                <form onSubmit={handleLogin} className="auth-form">
                  <label>
                    {t.usernameLabel}
                    <div className="input-icon-wrap">
                      <span className="input-icon" aria-hidden="true">👤</span>
                      <input
                        type="text"
                        required
                        placeholder={t.usernameLabel}
                        value={loginForm.username}
                        onChange={(e) =>
                          setLoginForm({ ...loginForm, username: e.target.value })
                        }
                      />
                    </div>
                  </label>
                  <label>
                    {t.passwordLabel}
                    <div className="input-icon-wrap">
                      <span className="input-icon" aria-hidden="true">🔒</span>
                      <input
                        type={showPassword ? "text" : "password"}
                        required
                        placeholder="••••••••"
                        value={loginForm.password}
                        onChange={(e) =>
                          setLoginForm({ ...loginForm, password: e.target.value })
                        }
                      />
                      <button
                        type="button"
                        className="toggle-pw-btn"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                      >
                        {showPassword ? "🙈" : "👁️"}
                      </button>
                    </div>
                  </label>
                  <button type="submit" className="btn-3d btn-3d-blue">
                    {t.loginBtn}
                  </button>
                </form>

                <p className="modal-switch">
                  {t.noAccount}{" "}
                  <button
                    type="button"
                    className="link-btn"
                    onClick={() => {
                      setAuthModal(null);
                      const el = document.getElementById("classes");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    {t.registerHere}
                  </button>
                </p>
              </div>
            </div>

            <div className="modal-right" aria-hidden="true">
              <img
                src="/sir-login.jpg"
                alt="Dhanushka Sir"
                className="modal-teacher-photo"
              />
            </div>
          </div>
        </div>
      )}

      {/* Sign Up Modal */}
      {authModal === "signup" && (
        <div
          className="modal-backdrop open"
          onClick={(e) => e.target === e.currentTarget && setAuthModal(null)}
        >
          <div className="modal" role="dialog" aria-labelledby="signupTitle">
            <button
              type="button"
              className="modal-close"
              onClick={() => setAuthModal(null)}
              aria-label="Close"
            >
              &times;
            </button>
            <h2 id="signupTitle">Create Student Account</h2>
            <p className="modal-desc">
              Sign up to join your tuition class batch.
            </p>
            {authError && <div className="form-error">{authError}</div>}
            <form onSubmit={handleSignup} className="auth-form">
              <label>
                Username
                <input
                  type="text"
                  required
                  placeholder="Choose a username"
                  value={signupForm.username}
                  onChange={(e) =>
                    setSignupForm({ ...signupForm, username: e.target.value })
                  }
                />
              </label>
              <label>
                Select Batch
                <select
                  value={signupForm.batch}
                  onChange={(e) =>
                    setSignupForm({ ...signupForm, batch: e.target.value })
                  }
                >
                  {batches.map((b) => (
                    <option key={b.id} value={b.year}>
                      {b.year} Class
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Password
                <input
                  type="password"
                  required
                  placeholder="Create a password"
                  value={signupForm.password}
                  onChange={(e) =>
                    setSignupForm({ ...signupForm, password: e.target.value })
                  }
                />
              </label>
              <button type="submit" className="btn btn-primary btn-full">
                Sign Up
              </button>
            </form>
            <p className="modal-switch">
              Already have an account?{" "}
              <button
                type="button"
                className="link-btn"
                onClick={() => {
                  setAuthError("");
                  setAuthModal("login");
                }}
              >
                Sign In
              </button>
            </p>
          </div>
        </div>
      )}

      {/* Admin Add Year Modal */}
      {showAddYearModal && (
        <div
          className="modal-backdrop open"
          onClick={(e) =>
            e.target === e.currentTarget && setShowAddYearModal(false)
          }
        >
          <div className="modal" role="dialog" aria-labelledby="addYearTitle">
            <button
              type="button"
              className="modal-close"
              onClick={() => setShowAddYearModal(false)}
              aria-label="Close"
            >
              &times;
            </button>
            <h2 id="addYearTitle">Add New Class Year</h2>
            <p className="modal-desc">
              Students will immediately see this class on the home page.
            </p>
            {yearError && <div className="form-error">{yearError}</div>}
            <form onSubmit={handleAddYear} className="auth-form">
              <label>
                Year (e.g. 2030)
                <input
                  type="text"
                  required
                  placeholder="2030"
                  value={newYear}
                  onChange={(e) => setNewYear(e.target.value)}
                />
              </label>
              <label>
                Description (optional)
                <input
                  type="text"
                  placeholder="Foundation & Core Concepts..."
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                />
              </label>
              <button type="submit" className="btn btn-primary btn-full">
                Add Class
              </button>
            </form>
          </div>
        </div>
      )}

      {toast && (
        <div className="toast show" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
