/* ==========================================
   Paw Med Finder
   auth.js
   Firebase Authentication
========================================== */

/* ---------- DOM Elements ---------- */

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const logoutBtn = document.getElementById("logoutBtn");

const profileIcon = document.getElementById("profileIcon");
const loginLink = document.getElementById("loginLink");
const signupLink = document.getElementById("signupLink");

/* ==========================================
   AUTH STATE
========================================== */

auth.onAuthStateChanged((user) => {

    if (user) {

        localStorage.setItem("user", user.uid);
        localStorage.setItem("userEmail", user.email);

        showAuthenticatedUI();

    } else {

        localStorage.removeItem("user");
        localStorage.removeItem("userEmail");

        showGuestUI();

    }

});

/* ==========================================
   REGISTER
========================================== */

if (signupForm) {

    signupForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const name =
            document.getElementById("signupName").value.trim();

        const email =
            document.getElementById("signupEmail").value.trim();

        const password =
            document.getElementById("signupPassword").value;

        if (!name || !email || !password) {

            alert("Please complete all fields.");

            return;

        }

        try {

            const result =
                await auth.createUserWithEmailAndPassword(
                    email,
                    password
                );

            await result.user.updateProfile({
                displayName: name
            });

            alert("Registration successful.");

            window.location.href = "index.html";

        } catch (error) {

            alert(error.message);

        }

    });

}

/* ==========================================
   LOGIN
========================================== */

if (loginForm) {

    loginForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const email =
            document.getElementById("loginEmail").value.trim();

        const password =
            document.getElementById("loginPassword").value;

        if (!email || !password) {

            alert("Please enter email and password.");

            return;

        }

        try {

            await auth.signInWithEmailAndPassword(
                email,
                password
            );

            window.location.href = "index.html";

        } catch (error) {

            alert(error.message);

        }

    });

}

/* ==========================================
   LOGOUT
========================================== */

if (logoutBtn) {

    logoutBtn.addEventListener("click", async () => {

        try {

            await auth.signOut();

            localStorage.removeItem("user");
            localStorage.removeItem("userEmail");

            window.location.href = "login.html";

        } catch (error) {

            alert(error.message);

        }

    });

}

/* ==========================================
   AUTHENTICATED UI
========================================== */

function showAuthenticatedUI() {

    if (profileIcon) {

        profileIcon.style.display = "inline-block";

    }

    if (logoutBtn) {

        logoutBtn.style.display = "inline-block";

    }

    if (loginLink) {

        loginLink.style.display = "none";

    }

    if (signupLink) {

        signupLink.style.display = "none";

    }

}

/* ==========================================
   GUEST UI
========================================== */

function showGuestUI() {

    if (profileIcon) {

        profileIcon.style.display = "none";

    }

    if (logoutBtn) {

        logoutBtn.style.display = "none";

    }

    if (loginLink) {

        loginLink.style.display = "inline-block";

    }

    if (signupLink) {

        signupLink.style.display = "inline-block";

    }

}

/* ==========================================
   SESSION PERSISTENCE
========================================== */

auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL)
    .catch((error) => {

        console.error(error);

    });

/* ==========================================
   PROTECT PRIVATE PAGES
========================================== */

function requireAuthentication() {

    auth.onAuthStateChanged((user) => {

        if (!user) {

            window.location.href = "login.html";

        }

    });

}

/* ==========================================
   CURRENT USER
========================================== */

function getCurrentUser() {

    return auth.currentUser;

}

/* ==========================================
   USER PROFILE
========================================== */

function getUserName() {

    const user = auth.currentUser;

    if (!user) {

        return "";

    }

    return user.displayName || user.email;

}

/* ==========================================
   GLOBAL FUNCTIONS
========================================== */

window.requireAuthentication = requireAuthentication;
window.getCurrentUser = getCurrentUser;
window.getUserName = getUserName;