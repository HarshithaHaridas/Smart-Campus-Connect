// if (localStorage.getItem("loggedIn") !== "true") {
//     window.location.href = "index.html";
// }


if (localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "index.html";
}

// -----------------------------
// Auth Protection
// -----------------------------
if (localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "index.html";
}

// -----------------------------
// Attendance Chart (Chart.js)
// -----------------------------
const ctx = document.getElementById('attendanceChart');

new Chart(ctx, {
    type: 'doughnut',
    data: {
        labels: ['Present', 'Absent'],
        datasets: [{
            data: [87, 13],
            backgroundColor: ['#4a90e2', '#ccc']
        }]
    }
});


function loadData(type) {
    const title = document.getElementById("outputTitle");
    const content = document.getElementById("outputContent");

    if (type === "attendance") {
        title.textContent = "Attendance Overview";
        content.textContent = "Your attendance is 87%. You are eligible for exams.";
    }

    if (type === "grades") {
        title.textContent = "Academic Performance";
        content.textContent = "CGPA: 8.4 | Top Subject: Data Analytics";
    }

    if (type === "notices") {
        title.textContent = "Latest Notices";
        content.textContent = "📢 Internship forms open | 📢 Sports meet on 15th Feb";
    }
}

function logout() {
    window.location.href = "index.html";
}

