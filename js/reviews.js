/* ==========================================
   Paw Med Finder
   reviews.js
   Community Clinic Reviews
========================================== */

/* ---------- Configuration ---------- */

const REVIEW_COLLECTION = "clinicReviews";


const reviewList = document.getElementById("reviewList");
const reviewForm = document.getElementById("reviewForm");


/* ---------- Variables ---------- */

let currentRating = 0;
let firebaseEnabled = false;

/* ---------- Firebase ---------- */

try {

    if (typeof db !== "undefined") {
        firebaseEnabled = true;
    }

} catch (e) {
    firebaseEnabled = false;
}

/* ---------- Initialize ---------- */

document.addEventListener("DOMContentLoaded", () => {

    initializeStars();

    loadReviews();

    if (reviewForm) {
        reviewForm.addEventListener("submit", submitReview);
    }

});

/* ==========================================
   STAR RATING
========================================== */

function initializeStars() {

    const stars = document.querySelectorAll(".star");

    stars.forEach(star => {

        star.addEventListener("click", () => {

            currentRating = Number(star.dataset.value);

            updateStars(currentRating);

        });

    });

}

function updateStars(value) {

    const stars = document.querySelectorAll(".star");

    stars.forEach(star => {

        if (Number(star.dataset.value) <= value) {
            star.classList.add("selected");
        } else {
            star.classList.remove("selected");
        }

    });

}

/* ==========================================
   SUBMIT REVIEW
========================================== */

async function submitReview(event) {

    event.preventDefault();

    const clinic =
        document.getElementById("clinicName").value.trim();

    const user =
        document.getElementById("reviewName").value.trim();

    const message =
        document.getElementById("reviewText").value.trim();

    if (!clinic || !user || !message || currentRating === 0) {

        alert("Please complete all review fields.");

        return;

    }

    const review = {

        id: generateID(),

        clinic,

        user,

        message,

        rating: currentRating,

        date: new Date().toLocaleDateString(),

        owner: getCurrentUser()

    };

    if (firebaseEnabled) {

        try {

            await db.collection(REVIEW_COLLECTION).doc(review.id).set(review);

        } catch (error) {

            saveLocal(review);

        }

    } else {

        saveLocal(review);

    }

    reviewForm.reset();

    currentRating = 0;

    updateStars(0);

    loadReviews();

}

/* ==========================================
   LOAD REVIEWS
========================================== */

async function loadReviews() {

    if (!reviewList) return;

    reviewList.innerHTML = "";

    if (firebaseEnabled) {

        try {

            const snapshot = await db
                .collection(REVIEW_COLLECTION)
                .orderBy("date", "desc")
                .get();

            if (snapshot.empty) {

                loadLocal();

                return;

            }

            snapshot.forEach(doc => {

                createReviewCard(doc.data());

            });

        } catch (error) {

            loadLocal();

        }

    } else {

        loadLocal();

    }

}

/* ==========================================
   CREATE REVIEW CARD
========================================== */

function createReviewCard(review) {

    const div = document.createElement("div");

    div.className = "review";

    let stars = "";

    for (let i = 1; i <= 5; i++) {

        stars += i <= review.rating ? "★" : "☆";

    }

    const canDelete =
        review.owner === getCurrentUser();

    div.innerHTML = `

        <h4>${escapeHTML(review.user)}</h4>

        <strong>${escapeHTML(review.clinic)}</strong>

        <div class="stars">${stars}</div>

        <small>${review.date}</small>

        <p>${escapeHTML(review.message)}</p>

        ${
            canDelete
                ? `<button onclick="deleteReview('${review.id}')">
                    Delete
                   </button>`
                : ""
        }

    `;

    reviewList.appendChild(div);

}

/* ==========================================
   DELETE REVIEW
========================================== */

async function deleteReview(id) {

    if (!confirm("Delete this review?")) return;

    if (firebaseEnabled) {

        try {

            await db
                .collection(REVIEW_COLLECTION)
                .doc(id)
                .delete();

        } catch (error) {

            deleteLocal(id);

        }

    } else {

        deleteLocal(id);

    }

    loadReviews();

}

/* ==========================================
   LOCAL STORAGE
========================================== */

function saveLocal(review) {

    let reviews =
        JSON.parse(localStorage.getItem("clinicReviews")) || [];

    reviews.unshift(review);

    localStorage.setItem(
        "clinicReviews",
        JSON.stringify(reviews)
    );

}

function loadLocal() {

    const reviews =
        JSON.parse(localStorage.getItem("clinicReviews")) || [];

    reviewList.innerHTML = "";

    reviews.forEach(review => {

        createReviewCard(review);

    });

}

function deleteLocal(id) {

    let reviews =
        JSON.parse(localStorage.getItem("clinicReviews")) || [];

    reviews = reviews.filter(r => r.id !== id);

    localStorage.setItem(
        "clinicReviews",
        JSON.stringify(reviews)
    );

}

/* ==========================================
   HELPERS
========================================== */

function generateID() {

    return Date.now().toString() +
        Math.floor(Math.random() * 100000);

}

function getCurrentUser() {

    return localStorage.getItem("userEmail") ||
           localStorage.getItem("user") ||
           "guest";

}

function escapeHTML(text) {

    const div = document.createElement("div");

    div.textContent = text;

    return div.innerHTML;

}

/* ==========================================
   GLOBAL FUNCTIONS
========================================== */

window.deleteReview = deleteReview;