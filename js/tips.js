/* ALL TIPS */
const tips = [
["Provide clean water", "Keep shelter clean", "Regular exercise"],
["Avoid human food", "Brush your pet", "Check for ticks"],
["Visit vet regularly", "Vaccinate on time", "Healthy diet"],
["Keep environment safe", "Monitor behavior", "Daily playtime"],
["Clean food bowls", "Groom regularly", "Watch eating habits"],
["Provide fresh food", "Check fur condition", "Give attention"],
["Maintain hygiene", "Train properly", "Love and care"]
];

/* GET TODAY */
const day = new Date().getDay();

/* DISPLAY ALL TIPS */
const container = document.getElementById("allTips");

let html = "";

tips[day].forEach(t => {
    html += `<p>• ${t}</p>`;
});

container.innerHTML = html;