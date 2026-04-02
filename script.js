let data = [];

window.onload = function () {
    const saved = JSON.parse(localStorage.getItem("projects"));
    const name = localStorage.getItem("username");

    if (saved) data = saved;
    if (name) document.getElementById("username").value = name;

    updateProjects();
};

function addProject() {
    const name = document.getElementById("projectName").value.trim();
    if (!name) return;

    data.push({ name, tasks: [] });
    updateProjects();
}

function updateProjects() {
    const select = document.getElementById("projectSelect");
    select.innerHTML = "";

    data.forEach((p, i) => {
        select.innerHTML += `<option value="${i}">${p.name}</option>`;
    });

    displayPreview();
}

function addTask() {
    const i = document.getElementById("projectSelect").value;
    const name = document.getElementById("taskName").value;
    const deadline = document.getElementById("taskDeadline").value;

    if (!name || !deadline) return;

    data[i].tasks.push({
        name,
        deadline,
        done: false
    });

    displayPreview();
}

function displayPreview() {
    const preview = document.getElementById("preview");
    preview.innerHTML = "";

    data.forEach(p => {
        preview.innerHTML += `<strong>${p.name}</strong><br>`;
        p.tasks.forEach(t => {
            preview.innerHTML += `- ${t.name}<br>`;
        });
    });
}

function goDashboard() {
    localStorage.setItem("username", document.getElementById("username").value);
    localStorage.setItem("projects", JSON.stringify(data));
    window.location.href = "dashboard.html";
}

/* ================= CALENDAR ================= */
/* ================= FINAL CALENDAR SYSTEM ================= */

let currentDate = new Date();
let selectedDate = null;

function openCalendar() {
    const box = document.getElementById("calendarBox");

    /* toggle */
    box.classList.toggle("hidden");

    /* reset time section */
    document.getElementById("timeSection").classList.add("hidden");

    /* if already selected → show that month */
    const existing = document.getElementById("taskDeadline").value;

    if (existing) {
        const d = new Date(existing);
        if (!isNaN(d)) {
            currentDate = new Date(d);
            selectedDate = new Date(d);
        }
    }

    renderCalendar();
}

function renderCalendar() {
    const daysContainer = document.getElementById("calendarDays");
    const monthYear = document.getElementById("monthYear");

    daysContainer.innerHTML = "";

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    monthYear.innerText =
        currentDate.toLocaleString("default", { month: "long" }) + " " + year;

    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    /* empty slots */
    for (let i = 0; i < firstDay; i++) {
        daysContainer.innerHTML += `<div></div>`;
    }

    for (let d = 1; d <= totalDays; d++) {
        const dayDiv = document.createElement("div");
        dayDiv.innerText = d;

        /* highlight previously selected */
        if (
            selectedDate &&
            selectedDate.getDate() === d &&
            selectedDate.getMonth() === month &&
            selectedDate.getFullYear() === year
        ) {
            dayDiv.classList.add("selected-day");
        }

        dayDiv.onclick = () => {
            selectedDate = new Date(year, month, d);

            document.querySelectorAll(".calendar-days div").forEach(el =>
                el.classList.remove("selected-day")
            );

            dayDiv.classList.add("selected-day");

            /* show time picker */
            document.getElementById("timeSection").classList.remove("hidden");
        };

        daysContainer.appendChild(dayDiv);
    }
}

function prevMonth() {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
}

function nextMonth() {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
}

function setDeadline() {
    const time = document.getElementById("timePicker").value;

    if (!selectedDate || !time) return;

    const [h, m] = time.split(":");

    selectedDate.setHours(h);
    selectedDate.setMinutes(m);

    document.getElementById("taskDeadline").value =
        selectedDate.toLocaleString();

    /* close + reset */
    document.getElementById("calendarBox").classList.add("hidden");
    document.getElementById("timeSection").classList.add("hidden");
}