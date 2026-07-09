const user = localStorage.getItem("user");

const userEmail = document.getElementById("userEmail");
const loginLink = document.getElementById("loginLink");
const logoutBtn = document.getElementById("logoutBtn");

if (user) {
    userEmail.textContent = user;
    loginLink.style.display = "none";
    logoutBtn.style.display = "inline-block";
} else {
    userEmail.textContent = "";
    loginLink.style.display = "inline-block";
    logoutBtn.style.display = "none";
}

logoutBtn.onclick = () => {
    localStorage.removeItem("user");
    window.location.href = "index.html";
};