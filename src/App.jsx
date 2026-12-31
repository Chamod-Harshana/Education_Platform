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

export default function App() {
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

  // Modals & UI state
  const [authModal, setAuthModal] = useState(null); // "login" | "signup" | null
  const [loginForm, setLoginForm] = useState({ username: "", password: "" });
  const [signupForm, setSignupForm] = useState({
    username: "",
    password: "",
    batch: "2027",
  });
  const [authError, setAuthError] = useState("");

  // Admin add-year modal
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
    const found = users.find(
      (u) =>
        u.username.toLowerCase() === loginForm.username.trim().toLowerCase() &&
        u.password === loginForm.password
    );
    if (!found) {
      setAuthError("Invalid username or password.");
      return;
    }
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
    setYearError("");
    const trimmedYear = newYear.trim();
    if (!/^\d{4}$/.test(trimmedYear)) {
      setYearError("Please enter a valid 4-digit year (e.g. 2030).");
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
    setBatches((prev) => prev.filter((b) => b.year !== year));
    showToast(`Deleted ${year} Class.`);
  };

  const studentJoined =
    currentUser && currentUser.role === "student"
      ? joinedBatches[currentUser.username] || []
      : [];

  return (
    <div className="app">
      {/* Snowfall Effect */}
      <div className="snowflakes" aria-hidden="true">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="snowflake"
            style={{
              left: `${(i * 3.33) % 100}%`,
              animationDuration: `${6 + (i % 6) * 1.5}s`,
              animationDelay: `${(i % 7) * 0.8}s`,
              fontSize: `${0.7 + (i % 4) * 0.35}rem`,
              opacity: 0.55 + (i % 3) * 0.15,
            }}
          >
            ❄
          </div>
        ))}
      </div>

      {/* Top Navigation Bar */}
      <header className="navbar">
        <div className="container nav-content">
          <a href="#home" className="brand">
            <span className="brand-icon">BP</span>
            <span className="brand-text">
              BrightPath <span>Tuition</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Main navigation">
            <a href="#home">Home</a>
            <a href="#classes">Classes</a>
            <a href="#features">Why Us</a>
          </nav>

          <div className="nav-actions">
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
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => {
                    setAuthError("");
                    setAuthModal("login");
                  }}
                >
                  Login
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    setAuthError("");
                    setAuthModal("signup");
                  }}
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <main id="home">
        {/* Admin Dashboard View */}
        {currentUser?.role === "admin" ? (
          <section className="hero">
            <div className="container hero-inner">
              <span className="badge">Admin Dashboard</span>
              <h1>Manage Tuition Classes</h1>
              <p className="hero-subtitle">
                Add new class years or remove existing ones. Changes appear
                immediately for all students.
              </p>

              <div id="classes" className="batch-grid">
                {batches.map((batch) => (
                  <div key={batch.id} className="batch-card">
                    <div className="batch-card-top">
                      <div className="batch-year">{batch.year}</div>
                      <button
                        type="button"
                        className="btn-delete"
                        onClick={() => handleDeleteYear(batch.year)}
                        title={`Delete ${batch.year} Class`}
                        aria-label={`Delete ${batch.year} Class`}
                      >
                        Delete
                      </button>
                    </div>
                    <h2>{batch.title}</h2>
                    <p>{batch.description}</p>
                    <div className="admin-status">Visible to Students</div>
                  </div>
                ))}

                {/* Plus Icon Box to Add New Year */}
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
          /* Student / Public Home View */
          <section className="hero">
            <div className="container hero-inner">
              <span className="badge">
                Admissions Open for{" "}
                {batches.map((b) => b.year).join(" • ") || "Upcoming Batches"}
              </span>
              <h1>Learn Smarter. Achieve Your Top Results.</h1>
              <p className="hero-subtitle">
                Structured lessons, clear explanations, and guided exam practice
                designed to help you excel in your upcoming A/L &amp; O/L
                batches.
              </p>

              <div id="classes" className="batch-grid">
                {batches.map((batch) => {
                  const isJoined = studentJoined.includes(batch.year);
                  return (
                    <div
                      key={batch.id}
                      className={`batch-card ${
                        batch.featured ? "batch-card-featured" : ""
                      }`}
                    >
                      {batch.featured && (
                        <div className="batch-tag">Popular</div>
                      )}
                      <div className="batch-year">{batch.year}</div>
                      <h2>{batch.title}</h2>
                      <p>{batch.description}</p>
                      <button
                        type="button"
                        className={`btn btn-join ${
                          isJoined ? "btn-joined" : ""
                        }`}
                        onClick={() => handleJoinClass(batch.year)}
                      >
                        {isJoined
                          ? `Joined ${batch.year} ✓`
                          : `Join ${batch.year} Class`}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* Highlights Section */}
        <section id="features" className="features">
          <div className="container">
            <div className="features-grid">
              <div className="feature-item">
                <div className="feature-icon">📘</div>
                <h3>Clear Study Notes</h3>
                <p>Well-organized PDFs and summary sheets for every lesson.</p>
              </div>
              <div className="feature-item">
                <div className="feature-icon">🎥</div>
                <h3>Live &amp; Recorded</h3>
                <p>
                  Attend live sessions or rewatch recordings anytime you need.
                </p>
              </div>
              <div className="feature-item">
                <div className="feature-icon">📝</div>
                <h3>Weekly Assessments</h3>
                <p>
                  Track your progress with regular quizzes and past-paper
                  discussions.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-content">
          <p>&copy; 2026 BrightPath Tuition. All rights reserved.</p>
        </div>
      </footer>

      {/* Login Modal */}
      {authModal === "login" && (
        <div
          className="modal-backdrop open"
          onClick={(e) => e.target === e.currentTarget && setAuthModal(null)}
        >
          <div className="modal" role="dialog" aria-labelledby="loginTitle">
            <button
              type="button"
              className="modal-close"
              onClick={() => setAuthModal(null)}
              aria-label="Close"
            >
              &times;
            </button>
            <h2 id="loginTitle">Login</h2>
            <p className="modal-desc">
              Sign in as Admin or Student to continue.
            </p>
            {authError && <div className="form-error">{authError}</div>}
            <form onSubmit={handleLogin} className="auth-form">
              <label>
                Username
                <input
                  type="text"
                  required
                  placeholder="Enter username"
                  value={loginForm.username}
                  onChange={(e) =>
                    setLoginForm({ ...loginForm, username: e.target.value })
                  }
                />
              </label>
              <label>
                Password
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={loginForm.password}
                  onChange={(e) =>
                    setLoginForm({ ...loginForm, password: e.target.value })
                  }
                />
              </label>
              <button type="submit" className="btn btn-primary btn-full">
                Login
              </button>
            </form>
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

      {/* Toast Notification */}
      {toast && (
        <div className="toast show" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
