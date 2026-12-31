const loginModal = document.getElementById("loginModal");
const signupModal = document.getElementById("signupModal");
const signupBatchSelect = document.getElementById("signupBatch");
const toast = document.getElementById("toast");

function openModal(modal) {
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal(modal) {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

// Navbar Login & Sign Up buttons
document.getElementById("openLoginBtn").addEventListener("click", () => {
  openModal(loginModal);
});

document.getElementById("openSignupBtn").addEventListener("click", () => {
  openModal(signupModal);
});

// Close buttons & backdrop click
document.querySelectorAll("[data-close]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = document.getElementById(btn.getAttribute("data-close"));
    closeModal(target);
  });
});

[loginModal, signupModal].forEach((modal) => {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal(modal);
  });
});

// 2027, 2028, 2029 Join Class buttons
document.querySelectorAll(".btn-join").forEach((btn) => {
  btn.addEventListener("click", () => {
    const batch = btn.getAttribute("data-batch");
    signupBatchSelect.value = batch;
    openModal(signupModal);
  });
});

// Form submissions (demo)
document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  closeModal(loginModal);
  showToast("Logged in successfully!");
  e.target.reset();
});

document.getElementById("signupForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const batch = signupBatchSelect.value;
  closeModal(signupModal);
  showToast(`Welcome! You joined the ${batch} Class.`);
  e.target.reset();
});
