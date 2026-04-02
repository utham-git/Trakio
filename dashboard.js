let projects = JSON.parse(localStorage.getItem("projects")) || [];

let total = 0, done = 0, pending = 0, overdue = 0;

let totalList = [], doneList = [], pendingList = [], overdueList = [];

const now = new Date();

/* RESET UI */
document.getElementById("taskList").innerHTML = "";
document.getElementById("completedTasks").innerHTML = "";

/* PROCESS */
projects.forEach((p, pi) => {
    p.tasks.forEach((t, ti) => {

        total++;
        totalList.push(t.name);

        const deadline = new Date(t.deadline);

        if (t.done) {
            done++;
            doneList.push(t.name);

            document.getElementById("completedTasks").innerHTML += `
                <div class="completed-item">
                    <strong>${p.name}</strong><br>
                    ${t.name}<br>
                    <span>Completed at: ${t.completedAt || "Unknown"}</span>
                </div>
            `;

        } else if (deadline < now) {
            overdue++;
            overdueList.push(t.name);

            document.getElementById("taskList").innerHTML += `
                <div class="task-item">
                    <strong>${t.name}</strong><br>
                    <span class="overdue-text">${deadline.toLocaleString()}</span><br>
                    <button class="done-btn" onclick="markDone(${pi},${ti})">Done</button>
                </div>
            `;

        } else {
            pending++;
            pendingList.push(t.name);

            document.getElementById("taskList").innerHTML += `
                <div class="task-item">
                    <strong>${t.name}</strong><br>
                    <span>${deadline.toLocaleString()}</span><br>
                    <button class="done-btn" onclick="markDone(${pi},${ti})">Done</button>
                </div>
            `;
        }
    });
});

/* UPDATE STATS */
document.getElementById("totalTasks").innerText = total;
document.getElementById("doneTasks").innerText = done;
document.getElementById("pendingTasks").innerText = pending;
document.getElementById("overdueTasks").innerText = overdue;

/* ================= HOVER LIST FIX ================= */

function renderHover(id, list) {
    const el = document.getElementById(id);

    if (!el) return;

    if (list.length === 0) {
        el.innerHTML = "No tasks";
    } else {
        el.innerHTML = list.map(t => `<div>${t}</div>`).join("");
    }
}

renderHover("totalList", totalList);
renderHover("doneList", doneList);
renderHover("pendingList", pendingList);
renderHover("overdueList", overdueList);

/* ================= SMART INSIGHTS ================= */

const insights = document.getElementById("insights");
insights.innerHTML = "";

function addInsight(text, type) {
    insights.innerHTML += `<li class="${type}">${text}</li>`;
}

/* 🔥 Intelligent logic */

if (pending === 0 && overdue === 0 && total > 0) {
    addInsight("System clear. All objectives completed.", "success");
}

if (pending > 0 && pending <= 2) {
    addInsight("Low workload. Everything under control.", "info");
}

if (pending > 2) {
    addInsight("Workload increasing. Prioritize immediately.", "warning");
}

if (overdue > 0) {
    addInsight("Critical delay detected. Take action now.", "danger");
}

if (done > 0 && pending > 0) {
    addInsight("Execution in progress. Maintain consistency.", "progress");
}

if (done === total && total > 0) {
    addInsight("Full completion streak achieved.", "success");
}

/* ================= DONE BUTTON ================= */

function markDone(pi, ti) {
    projects[pi].tasks[ti].done = true;
    projects[pi].tasks[ti].completedAt = new Date().toLocaleString();

    localStorage.setItem("projects", JSON.stringify(projects));

    location.reload();
}

/* NAV */
function goSetup() {
    window.location.href = "setup.html";
}