const tips = [
["Provide clean water", "Keep shelter clean", "Regular exercise"],
["Avoid human food", "Brush your pet", "Check for ticks"],
["Visit vet regularly", "Vaccinate on time", "Healthy diet"],
["Keep environment safe", "Monitor behavior", "Daily playtime"],
["Clean food bowls", "Groom regularly", "Watch eating habits"],
["Provide fresh food", "Check fur condition", "Give attention"],
["Maintain hygiene", "Train properly", "Love and care"]
];

const day = new Date().getDay();

const homeList = document.getElementById("homeTips");

let html = "";

tips[day].forEach(t => {
    html += `<li>${t}</li>`;
});

homeList.innerHTML = html;