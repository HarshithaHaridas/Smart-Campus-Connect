function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;
    const msg = document.getElementById("loginMsg");

    if (user === "student" && pass === "1234") {
        localStorage.setItem("loggedIn", "true");
        window.location.href = "dashboard.html";
    } else {
        msg.style.color = "red";
        msg.innerText = "Invalid credentials";
    }
}



function goToDashboard() {
    window.location.href = "dashboard.html";
}


// Popup Alert
function showAlert() {
    alert("Welcome to Smart Campus Connect!");
}

const themeBtn = document.getElementById("themeBtn");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
});



// Form Validation
const form = document.getElementById("contactForm");
const msg = document.getElementById("msg");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    if (name === "" || email === "") {
        msg.style.color = "red";
        msg.textContent = "Please fill all fields!";
    } else {
        msg.style.color = "green";
        msg.textContent = "Form submitted successfully!";
        form.reset();
    }
});

setTimeout(() => {
    document.getElementById("modal").style.display = "block";
}, 3000);

function closeModal() {
    document.getElementById("modal").style.display = "none";
}

function animateValue(id, start, end, speed) {
    let current = start;
    const element = document.getElementById(id);

    const timer = setInterval(() => {
        current++;
        element.innerText = current;
        if (current === end) clearInterval(timer);
    }, speed);
}

animateValue("students", 0, 1200, 2);
animateValue("courses", 0, 85, 30);
animateValue("placements", 0, 94, 40);
