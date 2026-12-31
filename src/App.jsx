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
  {
    username: "dhanushka",
    password: "dhanushka123#",
    role: "admin",
    fullName: "Dhanushka",
    phone: "0770000000",
    batch: "ALL",
    status: "ACTIVE",
    createdAt: "2027-01-01",
  },
  {
    username: "pasindu",
    password: "pasindu123#",
    role: "student",
    fullName: "Pasindu Perera",
    phone: "0771234567",
    batch: "2028",
    status: "ACTIVE",
    createdAt: "2027-01-01",
  },
];

const TEXT = {
  en: {
    navHome: "Home",
    navClasses: "Classes",
    navAbout: "About",
    navMyCourse: "My Course",
    navAdminPanel: "Admin Panel",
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
    navMyCourse: "මගේ පාඨමාලාව",
    navAdminPanel: "Admin Panel",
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

  const [activePage, setActivePage] = useState("home"); // "home" | "my-course"
  const [zoomLinks, setZoomLinks] = useState(() => {
    const saved = localStorage.getItem("bp_zoom_links");
    return saved ? JSON.parse(saved) : [];
  });
  const [zoomForm, setZoomForm] = useState({
    batch: "2028",
    title: "",
    link: "",
    date: "",
    time: "",
  });
  const [pdfs, setPdfs] = useState(() => {
    const saved = localStorage.getItem("bp_pdfs");
    return saved ? JSON.parse(saved) : [];
  });
  const [pdfBatch, setPdfBatch] = useState("2028");
  const [pdfTitle, setPdfTitle] = useState("");
  const [selectedPdfFile, setSelectedPdfFile] = useState(null);
  const [adminBatchTab, setAdminBatchTab] = useState("2028");
  const [studentSearch, setStudentSearch] = useState("");
  const [studentFilter, setStudentFilter] = useState("ALL"); // "ALL" | "PENDING" | "ACTIVE"

  const [authModal, setAuthModal] = useState(null); // "login" | "signup" | null
  const [loginForm, setLoginForm] = useState({ username: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockUntil, setLockUntil] = useState(0);
  const [signupForm, setSignupForm] = useState({
    fullName: "",
    age: "",
    school: "",
    phone: "",
    attempt: "1st",
    username: "",
    password: "",
    confirmPassword: "",
    batch: "2028",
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

  useEffect(() => {
    localStorage.setItem("bp_zoom_links", JSON.stringify(zoomLinks));
  }, [zoomLinks]);

  useEffect(() => {
    localStorage.setItem("bp_pdfs", JSON.stringify(pdfs));
  }, [pdfs]);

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
    setCurrentUser({
      username: found.username,
      role: found.role,
      fullName: found.fullName || found.username,
      batch: found.batch || "2028",
      status: found.status || "ACTIVE",
    });
    setAuthModal(null);
    setLoginForm({ username: "", password: "" });
    if (found.role === "student") {
      setActivePage("my-course");
    } else if (found.role === "admin") {
      setActivePage("admin");
    }
    showToast(`Welcome back, ${found.fullName || found.username}!`);
  };

  const handleSignup = (e) => {
    e.preventDefault();
    setAuthError("");
    const uname = signupForm.username.trim();
    const fname = signupForm.fullName.trim();
    const age = signupForm.age.trim();
    const school = signupForm.school.trim();
    const phone = signupForm.phone.trim();
    if (
      !fname ||
      !age ||
      !school ||
      !phone ||
      !uname ||
      !signupForm.password ||
      !signupForm.confirmPassword
    ) {
      setAuthError("Please fill in all fields.");
      return;
    }
    if (signupForm.password !== signupForm.confirmPassword) {
      setAuthError("Passwords do not match.");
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
      fullName: fname,
      age,
      school,
      phone,
      attempt: signupForm.attempt,
      batch: signupForm.batch,
      status: "PENDING",
      createdAt: new Date().toLocaleDateString(),
    };
    setUsers((prev) => [...prev, newUser]);
    setCurrentUser({
      username: newUser.username,
      role: "student",
      fullName: newUser.fullName,
      batch: newUser.batch,
      status: "PENDING",
    });
    setJoinedBatches((prev) => ({
      ...prev,
      [newUser.username]: [signupForm.batch],
    }));
    setAuthModal(null);
    setSignupForm({
      fullName: "",
      age: "",
      school: "",
      phone: "",
      attempt: "1st",
      username: "",
      password: "",
      confirmPassword: "",
      batch: batches[0]?.year || "2028",
    });
    setActivePage("my-course");
    showToast("Registration successful! Your account is pending payment confirmation.");
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActivePage("home");
    showToast("Logged out successfully.");
  };

  const handleToggleStudentStatus = (username, currentStatus) => {
    if (currentUser?.role !== "admin") return;
    const nextStatus = currentStatus === "ACTIVE" ? "PENDING" : "ACTIVE";
    const confirmMsg =
      nextStatus === "ACTIVE"
        ? `Allow class access for ${username}?`
        : `Remove class access for ${username}?`;
    if (!window.confirm(confirmMsg)) return;
    setUsers((prev) =>
      prev.map((u) => (u.username === username ? { ...u, status: nextStatus } : u))
    );
    showToast(
      nextStatus === "ACTIVE"
        ? `Access allowed for ${username}`
        : `Access removed for ${username}`
    );
  };

  const handleSaveZoom = (e) => {
    e.preventDefault();
    if (currentUser?.role !== "admin") return;
    if (!zoomForm.link.trim() || !zoomForm.title.trim()) return;
    const newZoom = {
      id: Date.now().toString(),
      batch: zoomForm.batch,
      title: zoomForm.title.trim(),
      link: zoomForm.link.trim(),
      date: zoomForm.date || "Upcoming",
      time: zoomForm.time || "",
    };
    setZoomLinks((prev) => [newZoom, ...prev]);
    setZoomForm({ ...zoomForm, title: "", link: "", date: "", time: "" });
    showToast(`Zoom link added for ${zoomForm.batch} Batch!`);
  };

  const handleDeleteZoom = (id) => {
    if (currentUser?.role !== "admin") return;
    setZoomLinks((prev) => prev.filter((z) => z.id !== id));
    showToast("Zoom link deleted.");
  };

  const handlePdfSubmit = (e) => {
    e.preventDefault();
    if (!selectedPdfFile || currentUser?.role !== "admin") {
      showToast("Please choose a PDF file first.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const newPdf = {
        id: Date.now().toString(),
        batch: pdfBatch,
        title: pdfTitle.trim() || selectedPdfFile.name,
        fileName: selectedPdfFile.name,
        dataUrl: reader.result,
        uploadedAt: new Date().toLocaleDateString(),
      };
      setPdfs((prev) => [newPdf, ...prev]);
      setPdfTitle("");
      setSelectedPdfFile(null);
      e.target.reset();
      showToast(`PDF uploaded for ${pdfBatch} Batch!`);
    };
    reader.readAsDataURL(selectedPdfFile);
  };

  const handleDeletePdf = (id) => {
    if (currentUser?.role !== "admin") return;
    setPdfs((prev) => prev.filter((p) => p.id !== id));
    showToast("PDF deleted.");
  };

  const handleJoinClass = (year) => {
    if (!currentUser) {
      setSignupForm((prev) => ({ ...prev, batch: year }));
      setAuthError("");
      setAuthModal("signup");
      return;
    }
    if (currentUser.role === "student") {
      setActivePage("my-course");
      return;
    }
    showToast("Logged in as Admin.");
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
            <a href="#home" onClick={() => setActivePage("home")}>{t.navHome}</a>
            <a href="#classes" onClick={() => setActivePage("home")}>{t.navClasses}</a>
            <a href="#about" onClick={() => setActivePage("home")}>{t.navAbout}</a>
            <button
              type="button"
              className="nav-my-course"
              onClick={() => {
                if (!currentUser) {
                  setAuthError("");
                  setAuthModal("login");
                } else if (currentUser.role === "admin") {
                  setActivePage("admin");
                } else {
                  setActivePage("my-course");
                }
              }}
            >
              {currentUser?.role === "admin" ? t.navAdminPanel : t.navMyCourse}
            </button>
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
        {currentUser?.role === "admin" && activePage === "admin" ? (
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

              {/* Admin: Students Management by Batch */}
              <div className="admin-students-panel">
                <div className="admin-panel-top">
                  <div>
                    <h2>Registered Students</h2>
                    <p>Manage payment access per batch.</p>
                  </div>
                  <div className="admin-filters">
                    <input
                      type="text"
                      className="admin-search"
                      placeholder="Search name, username, phone..."
                      value={studentSearch}
                      onChange={(e) => setStudentSearch(e.target.value)}
                    />
                    <select
                      value={studentFilter}
                      onChange={(e) => setStudentFilter(e.target.value)}
                      className="admin-filter-select"
                    >
                      <option value="ALL">All Status</option>
                      <option value="PENDING">Pending</option>
                      <option value="ACTIVE">Active</option>
                    </select>
                  </div>
                </div>

                <div className="batch-tabs">
                  {batches.map((b) => {
                    const count = users.filter(
                      (u) => u.role === "student" && u.batch === b.year
                    ).length;
                    return (
                      <button
                        key={b.id}
                        type="button"
                        className={`batch-tab ${
                          adminBatchTab === b.year ? "active" : ""
                        }`}
                        onClick={() => setAdminBatchTab(b.year)}
                      >
                        {b.year} Batch <span className="tab-count">{count}</span>
                      </button>
                    );
                  })}
                </div>

                {(() => {
                  const filteredStudents = users.filter((u) => {
                    if (u.role !== "student" || u.batch !== adminBatchTab)
                      return false;
                    if (studentFilter !== "ALL" && u.status !== studentFilter)
                      return false;
                    const q = studentSearch.trim().toLowerCase();
                    if (!q) return true;
                    return (
                      (u.fullName || "").toLowerCase().includes(q) ||
                      u.username.toLowerCase().includes(q) ||
                      (u.phone || "").toLowerCase().includes(q)
                    );
                  });

                  if (filteredStudents.length === 0) {
                    return (
                      <div className="empty-state">
                        No students found in {adminBatchTab} Batch.
                      </div>
                    );
                  }

                  return (
                    <div className="students-table-wrap">
                      <table className="students-table">
                        <thead>
                          <tr>
                            <th>Name</th>
                            <th>Age</th>
                            <th>School</th>
                            <th>Attempt</th>
                            <th>Username</th>
                            <th>Phone</th>
                            <th>Signed Up</th>
                            <th>Status</th>
                            <th>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredStudents.map((st) => (
                            <tr key={st.username}>
                              <td data-label="Name">{st.fullName || st.username}</td>
                              <td data-label="Age">{st.age || "-"}</td>
                              <td data-label="School">{st.school || "-"}</td>
                              <td data-label="Attempt">{st.attempt || "-"}</td>
                              <td data-label="Username">{st.username}</td>
                              <td data-label="Phone">{st.phone || "-"}</td>
                              <td data-label="Signed Up">{st.createdAt || "-"}</td>
                              <td data-label="Status">
                                <span
                                  className={`status-badge ${
                                    st.status === "ACTIVE"
                                      ? "status-active"
                                      : "status-pending"
                                  }`}
                                >
                                  {st.status || "PENDING"}
                                </span>
                              </td>
                              <td data-label="Action">
                                <button
                                  type="button"
                                  className={
                                    st.status === "ACTIVE"
                                      ? "btn-remove-access"
                                      : "btn-allow-access"
                                  }
                                  onClick={() =>
                                    handleToggleStudentStatus(
                                      st.username,
                                      st.status || "PENDING"
                                    )
                                  }
                                >
                                  {st.status === "ACTIVE"
                                    ? "Remove Access"
                                    : "Allow Access"}
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  );
                })()}
              </div>

              {/* Admin: Zoom Links & Weekly PDFs */}
              <div className="admin-tools-grid">
                <div className="admin-tool-card admin-tool-blue">
                  <div className="tool-card-header">
                    <span className="tool-icon">🎥</span>
                    <div>
                      <h3>Zoom Links (Per Batch)</h3>
                      <p>Only ACTIVE students in the selected batch will see this.</p>
                    </div>
                  </div>
                  <form onSubmit={handleSaveZoom} className="admin-inline-form">
                    <select
                      value={zoomForm.batch}
                      onChange={(e) =>
                        setZoomForm({ ...zoomForm, batch: e.target.value })
                      }
                    >
                      {batches.map((b) => (
                        <option key={b.id} value={b.year}>
                          {b.year} Batch
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      required
                      placeholder="Class Title (e.g. Pure Maths - Integration)"
                      value={zoomForm.title}
                      onChange={(e) =>
                        setZoomForm({ ...zoomForm, title: e.target.value })
                      }
                    />
                    <input
                      type="url"
                      required
                      placeholder="https://zoom.us/j/..."
                      value={zoomForm.link}
                      onChange={(e) =>
                        setZoomForm({ ...zoomForm, link: e.target.value })
                      }
                    />
                    <div className="form-row-2">
                      <input
                        type="date"
                        value={zoomForm.date}
                        onChange={(e) =>
                          setZoomForm({ ...zoomForm, date: e.target.value })
                        }
                      />
                      <input
                        type="time"
                        value={zoomForm.time}
                        onChange={(e) =>
                          setZoomForm({ ...zoomForm, time: e.target.value })
                        }
                      />
                    </div>
                    <button type="submit" className="btn-3d btn-3d-blue">
                      Add Zoom Link
                    </button>
                  </form>
                  {zoomLinks.length > 0 && (
                    <ul className="admin-pdf-list">
                      {zoomLinks.map((z) => (
                        <li key={z.id}>
                          <div className="list-item-info">
                            <strong>🎥 [{z.batch}] {z.title}</strong>
                            <span>{z.date} {z.time}</span>
                          </div>
                          <button
                            type="button"
                            className="btn-delete"
                            onClick={() => handleDeleteZoom(z.id)}
                          >
                            Delete
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="admin-tool-card admin-tool-purple">
                  <div className="tool-card-header">
                    <span className="tool-icon">📄</span>
                    <div>
                      <h3>Upload Weekly PDF (Per Batch)</h3>
                      <p>Only ACTIVE students in the selected batch can download.</p>
                    </div>
                  </div>
                  <form onSubmit={handlePdfSubmit} className="admin-pdf-upload">
                    <select
                      value={pdfBatch}
                      onChange={(e) => setPdfBatch(e.target.value)}
                    >
                      {batches.map((b) => (
                        <option key={b.id} value={b.year}>
                          {b.year} Batch
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      placeholder="PDF Title (optional)"
                      value={pdfTitle}
                      onChange={(e) => setPdfTitle(e.target.value)}
                    />
                    <label className="file-drop-label">
                      <input
                        type="file"
                        accept="application/pdf"
                        onChange={(e) =>
                          setSelectedPdfFile(e.target.files?.[0] || null)
                        }
                      />
                      <span>
                        {selectedPdfFile
                          ? `📎 ${selectedPdfFile.name}`
                          : "📁 Choose PDF File..."}
                      </span>
                    </label>
                    <button type="submit" className="btn-3d btn-3d-purple">
                      Upload PDF
                    </button>
                  </form>
                  {pdfs.length > 0 && (
                    <ul className="admin-pdf-list">
                      {pdfs.map((pdf) => (
                        <li key={pdf.id}>
                          <div className="list-item-info">
                            <strong>📄 [{pdf.batch || "ALL"}] {pdf.title}</strong>
                            <span>{pdf.uploadedAt}</span>
                          </div>
                          <button
                            type="button"
                            className="btn-delete"
                            onClick={() => handleDeletePdf(pdf.id)}
                          >
                            Delete
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </section>
        ) : activePage === "my-course" && currentUser ? (
          /* Student My Course Page */
          <section className="my-course-section">
            <div className="container">
              <div className="my-course-header">
                <div>
                  <span className="hero-tag">
                    <span className="dot" />{" "}
                    {lang === "si" ? "මගේ පාඨමාලාව" : "MY COURSE"}
                  </span>
                  <h1>
                    {lang === "si"
                      ? `ආයුබෝවන්, ${currentUser.username}! 👋`
                      : `Welcome back, ${currentUser.username}! 👋`}
                  </h1>
                  <p>
                    {lang === "si"
                      ? "ඔබගේ සජීවී පන්ති සහ සතිපතා PDF සටහන් මෙතැනින් ලබාගන්න."
                      : "Access your live Zoom classes and weekly study PDFs below."}
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => setActivePage("home")}
                >
                  ← {lang === "si" ? "මුල් පිටුවට" : "Back to Home"}
                </button>
              </div>

              {(() => {
                const liveStudent =
                  users.find((u) => u.username === currentUser.username) ||
                  currentUser;
                const isPending = liveStudent.status !== "ACTIVE";
                const myBatch = liveStudent.batch || "2028";
                const myZooms = isPending
                  ? []
                  : zoomLinks.filter((z) => z.batch === myBatch);
                const myPdfs = isPending
                  ? []
                  : pdfs.filter((p) => !p.batch || p.batch === myBatch);

                if (isPending) {
                  return (
                    <div className="pending-payment-card">
                      <div className="pending-lock-icon" aria-hidden="true">
                        🔒
                      </div>
                      <div>
                        <h2>
                          {lang === "si"
                            ? "ගෙවීම් තහවුරු කර නැත"
                            : "Payment Pending"}
                        </h2>
                        <p>
                          {lang === "si"
                            ? "ඔබගේ ගෙවීම තවම තහවුරු කර නැත. පන්ති දිගටම කරගෙන යාමට කරුණාකර ඉක්මනින් ගෙවීම් කටයුතු සම්පූර්ණ කරන්න."
                            : "Your payment is not confirmed yet. Please complete your payment soon to continue your classes."}
                        </p>
                      </div>
                    </div>
                  );
                }

                return (
                  <div className="my-course-grid">
                    {/* Zoom Link Card */}
                    <div className="course-card zoom-card">
                      <div className="course-card-icon">🎥</div>
                      <h2>
                        {lang === "si"
                          ? `සජීවී Zoom පන්තිය (${myBatch})`
                          : `Live Zoom Class (${myBatch} Batch)`}
                      </h2>
                      {myZooms.length === 0 ? (
                        <p>
                          {lang === "si"
                            ? "දැනට Zoom link එකක් දමා නොමැත."
                            : "No live Zoom link has been posted yet."}
                        </p>
                      ) : (
                        <div className="zoom-list">
                          {myZooms.map((z) => (
                            <div key={z.id} className="zoom-item">
                              <div className="zoom-meta">
                                <strong>{z.title}</strong>
                                <span>
                                  📅 {z.date} {z.time ? `• ⏰ ${z.time}` : ""}
                                </span>
                              </div>
                              <a
                                href={z.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-3d btn-3d-blue"
                              >
                                {lang === "si"
                                  ? "Zoom පන්තියට එක්වන්න →"
                                  : "Join Zoom Class →"}
                              </a>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Weekly Plan & PDFs Card */}
                    <div className="course-card pdf-card">
                      <div className="course-card-icon">📅</div>
                      <h2>
                        {lang === "si"
                          ? `සතිපතා සැලැස්ම (${myBatch})`
                          : `Weekly Plan & PDFs (${myBatch} Batch)`}
                      </h2>
                      {myPdfs.length === 0 ? (
                        <p>
                          {lang === "si"
                            ? "දැනට PDF සටහන් upload කර නොමැත."
                            : "No PDFs uploaded yet for this week."}
                        </p>
                      ) : (
                        <ul className="student-pdf-list">
                          {myPdfs.map((pdf) => (
                            <li key={pdf.id}>
                              <div>
                                <strong>📄 {pdf.title}</strong>
                                <span>{pdf.uploadedAt}</span>
                              </div>
                              <a
                                href={pdf.dataUrl}
                                download={pdf.fileName}
                                className="btn btn-primary"
                              >
                                {lang === "si" ? "Download" : "Download PDF"}
                              </a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                );
              })()}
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
                      setAuthError("");
                      setAuthModal("signup");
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

      {/* Registration Modal */}
      {authModal === "signup" && (
        <div
          className="modal-backdrop open"
          onClick={(e) => e.target === e.currentTarget && setAuthModal(null)}
        >
          <div className="modal modal-register" role="dialog" aria-labelledby="signupTitle">
            <button
              type="button"
              className="modal-close"
              onClick={() => setAuthModal(null)}
              aria-label="Close"
            >
              &times;
            </button>
            <div className="modal-grad-header">
              <span className="modal-float-sym ms-1">∫</span>
              <span className="modal-float-sym ms-2">π</span>
              <span className="modal-float-sym ms-3">√</span>
              <span className="modal-float-sym ms-4">Σ</span>
              <h2 id="signupTitle">
                {lang === "si" ? "පන්තියට ලියාපදිංචි වන්න" : "Student Registration"}
              </h2>
              <p>
                {lang === "si"
                  ? "ඔබේ තොරතුරු ඇතුළත් කර ලියාපදිංචි වන්න."
                  : "Fill in your details to join your A/L Combined Maths batch."}
              </p>
            </div>
            <div className="modal-form-body">
              {authError && <div className="form-error">{authError}</div>}
              <form onSubmit={handleSignup} className="auth-form">
                <label>
                  {lang === "si" ? "පූර්ණ නම" : "Full Name"}
                  <input
                    type="text"
                    required
                    placeholder="Kasun Perera"
                    value={signupForm.fullName}
                    onChange={(e) =>
                      setSignupForm({ ...signupForm, fullName: e.target.value })
                    }
                  />
                </label>
                <div className="form-row-2">
                  <label>
                    {lang === "si" ? "වයස" : "Age"}
                    <input
                      type="number"
                      min="14"
                      max="30"
                      required
                      placeholder="18"
                      value={signupForm.age}
                      onChange={(e) =>
                        setSignupForm({ ...signupForm, age: e.target.value })
                      }
                    />
                  </label>
                  <label>
                    {lang === "si" ? "දුරකථන අංකය" : "Phone Number"}
                    <input
                      type="tel"
                      required
                      placeholder="0771234567"
                      value={signupForm.phone}
                      onChange={(e) =>
                        setSignupForm({ ...signupForm, phone: e.target.value })
                      }
                    />
                  </label>
                </div>
                <label>
                  {lang === "si" ? "පාසල" : "School"}
                  <input
                    type="text"
                    required
                    placeholder="Royal College, Colombo"
                    value={signupForm.school}
                    onChange={(e) =>
                      setSignupForm({ ...signupForm, school: e.target.value })
                    }
                  />
                </label>
                <div className="form-row-2">
                  <label>
                    {lang === "si" ? "වර්ෂය" : "Batch Year"}
                    <select
                      value={signupForm.batch}
                      onChange={(e) =>
                        setSignupForm({ ...signupForm, batch: e.target.value })
                      }
                    >
                      {batches.map((b) => (
                        <option key={b.id} value={b.year}>
                          {b.year}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    {lang === "si" ? "වාරය (Shy)" : "Attempt"}
                    <div className="attempt-pills">
                      {["1st", "2nd", "3rd"].map((att) => (
                        <button
                          key={att}
                          type="button"
                          className={`attempt-btn ${
                            signupForm.attempt === att ? "active" : ""
                          }`}
                          onClick={() =>
                            setSignupForm({ ...signupForm, attempt: att })
                          }
                        >
                          {att}
                        </button>
                      ))}
                    </div>
                  </label>
                </div>
                <label>
                  {lang === "si" ? "පරිශීලක නාමය" : "Username"}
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
                <div className="form-row-2">
                  <label>
                    {lang === "si" ? "මුරපදය" : "Password"}
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={signupForm.password}
                      onChange={(e) =>
                        setSignupForm({ ...signupForm, password: e.target.value })
                      }
                    />
                  </label>
                  <label>
                    {lang === "si" ? "මුරපදය තහවුරු කරන්න" : "Confirm Password"}
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={signupForm.confirmPassword}
                      onChange={(e) =>
                        setSignupForm({
                          ...signupForm,
                          confirmPassword: e.target.value,
                        })
                      }
                    />
                  </label>
                </div>
                <button type="submit" className="btn-3d btn-3d-blue">
                  {lang === "si" ? "දැන් ලියාපදිංචි වන්න" : "Register Now"}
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

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/94773046844"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Chat on WhatsApp"
      >
        <svg
          className="whatsapp-icon"
          viewBox="0 0 24 24"
          width="26"
          height="26"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-.984-.328-1.688-.641-2.969-1.281-4.906-4.281-5.063-4.484-.141-.203-1.203-1.609-1.203-3.063 0-1.453.766-2.172 1.031-2.469.266-.297.578-.375.766-.375.203 0 .391.016.563.016.172 0 .406-.063.641.484.234.563.797 1.953.875 2.094.078.141.125.313.031.5-.094.203-.141.328-.281.5-.141.172-.297.375-.422.5-.141.141-.281.297-.125.578.156.281.703 1.156 1.516 1.875 1.047.922 1.922 1.203 2.203 1.344.281.141.438.125.609-.063.172-.203.719-.844.906-1.125.188-.281.391-.234.656-.141.266.094 1.688.797 1.984.938.297.141.484.219.563.344.078.125.078.719-.172 1.422z" />
        </svg>
        <span className="whatsapp-text">Chat on WhatsApp</span>
      </a>
    </div>
  );
}
