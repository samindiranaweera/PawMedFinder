/* ==========================================
   Paw Med Finder
   app.js
========================================== */

/* ---------- Veterinary Clinic Data ---------- */

const clinics = [
    {
        name: "Best Care Animal Hospital",
        city: "Colombo",
        district: "Colombo",
        phone: "011 245 8899",
        hours: "8.00 AM - 8.00 PM",
        rating: "4.8",
        image: "images/vet1.jpg",
        description: "General consultation, surgery, vaccination, diagnostics, grooming and emergency care."
    },
    {
        name: "City Pet Care Centre",
        city: "Gampaha",
        district: "Gampaha",
        phone: "033 229 7788",
        hours: "9.00 AM - 7.00 PM",
        rating: "4.3",
        image: "images/vet2.jpg",
        description: "Veterinary consultation, surgery, vaccination and pet wellness services."
    },
    {
        name: "Happy Paws Veterinary Hospital",
        city: "Kandy",
        district: "Kandy",
        phone: "081 447 5588",
        hours: "24 Hour Emergency",
        rating: "5.0",
        image: "images/vet3.jpg",
        description: "Emergency treatment, surgery, X-Ray, dental care and specialist consultation."
    },
    {
        name: "Southern Pet Clinic",
        city: "Matara",
        district: "Matara",
        phone: "041 225 4455",
        hours: "8.30 AM - 6.00 PM",
        rating: "4.6",
        image: "images/vet4.jpg",
        description: "Pet vaccination, medical examinations and preventive healthcare."
    },
    {
        name: "Negombo Veterinary Centre",
        city: "Negombo",
        district: "Gampaha",
        phone: "031 222 5588",
        hours: "9.00 AM - 8.00 PM",
        rating: "4.7",
        image: "images/vet5.jpg",
        description: "Experienced veterinarians providing complete animal healthcare."
    },
    {
        name: "Kurunegala Pet Hospital",
        city: "Kurunegala",
        district: "Kurunegala",
        phone: "037 223 7788",
        hours: "8.00 AM - 6.00 PM",
        rating: "4.5",
        image: "images/vet6.jpg",
        description: "Professional veterinary services including surgery and diagnostics."
    }
];

/* ---------- DOM Elements ---------- */

const searchInput = document.getElementById("searchInput");
const clinicGrid = document.getElementById("clinicGrid");
const recentContainer = document.querySelector(".recent");
const mapFrame = document.querySelector("iframe");

/* ---------- Load Page ---------- */

document.addEventListener("DOMContentLoaded", () => {
    displayClinics(clinics);
    loadRecentSearches();
});

/* ---------- Search ---------- */

function searchClinic() {

    const keyword = searchInput.value.trim().toLowerCase();

    if (keyword === "") {
        displayClinics(clinics);
        return;
    }

    const results = clinics.filter(clinic =>
        clinic.name.toLowerCase().includes(keyword) ||
        clinic.city.toLowerCase().includes(keyword) ||
        clinic.district.toLowerCase().includes(keyword)
    );

    displayClinics(results);
    updateMap(keyword);
    saveRecentSearch(keyword);
}

/* ---------- Search on Enter ---------- */

if (searchInput) {
    searchInput.addEventListener("keypress", function (e) {
        if (e.key === "Enter") {
            searchClinic();
        }
    });
}

/* ---------- Display Clinics ---------- */

function displayClinics(list) {

    clinicGrid.innerHTML = "";

    if (list.length === 0) {

        clinicGrid.innerHTML = `
        <div class="no-results">
            <h3>No veterinary clinics found.</h3>
            <p>Please try another city, district or clinic name.</p>
        </div>
        `;

        return;
    }

    list.forEach(clinic => {

        clinicGrid.innerHTML += `

        <div class="card">

            <img src="${clinic.image}" alt="${clinic.name}">

            <div class="card-content">

                <h3>${clinic.name}</h3>

                <div class="info">
                    <i class="fa-solid fa-location-dot"></i>
                    ${clinic.city}
                </div>

                <div class="info">
                    <i class="fa-solid fa-phone"></i>
                    ${clinic.phone}
                </div>

                <div class="info">
                    <i class="fa-solid fa-clock"></i>
                    ${clinic.hours}
                </div>

                <p>${clinic.description}</p>

                <div class="rating">

                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star-half-stroke"></i>

                    ${clinic.rating}

                </div>

            </div>

        </div>

        `;
    });

}

/* ---------- Update Google Map ---------- */

function updateMap(location) {

    if (!mapFrame) return;

    mapFrame.src =
        `https://www.google.com/maps?q=${encodeURIComponent(location + " veterinary clinic Sri Lanka")}&output=embed`;

}

/* ---------- Save Recent Search ---------- */

function saveRecentSearch(search) {

    let recent = JSON.parse(localStorage.getItem("recentSearches")) || [];

    recent = recent.filter(item => item !== search);

    recent.unshift(search);

    if (recent.length > 6) {
        recent.pop();
    }

    localStorage.setItem("recentSearches", JSON.stringify(recent));

    loadRecentSearches();

}

/* ---------- Load Recent Searches ---------- */

function loadRecentSearches() {

    if (!recentContainer) return;

    const recent = JSON.parse(localStorage.getItem("recentSearches")) || [];

    recentContainer.innerHTML = "";

    if (recent.length === 0) {

        const defaults = [
            "Colombo",
            "Gampaha",
            "Kandy",
            "Negombo",
            "Matara",
            "Kurunegala"
        ];

        defaults.forEach(item => {
            createRecentTag(item);
        });

        return;
    }

    recent.forEach(item => {
        createRecentTag(item);
    });

}

/* ---------- Create Recent Search Tag ---------- */

function createRecentTag(text) {

    const tag = document.createElement("div");

    tag.className = "tag";

    tag.textContent = text;

    tag.addEventListener("click", () => {

        searchInput.value = text;

        searchClinic();

    });

    recentContainer.appendChild(tag);

}

/* ---------- Clear Search ---------- */

function clearSearch() {

    searchInput.value = "";

    displayClinics(clinics);

    if (mapFrame) {
        mapFrame.src = "https://www.google.com/maps?q=veterinary%20clinic%20Sri%20Lanka&output=embed";
    }

}

/* ---------- Expose Functions ---------- */

window.searchClinic = searchClinic;
window.clearSearch = clearSearch;