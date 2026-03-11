const API_URL = "http://localhost:3000/api/todos";
let tasks = [];

async function fetchTasks() {
    try {
        const response = await fetch(API_URL);
        tasks = await response.json();
        renderTasks();
    } catch (error) {
        console.error("Gagal mengambil data:", error);
    }
}

function renderTasks() {
    const list = document.getElementById("taskList");
    if (!list) return;
    list.innerHTML = "";

    tasks.forEach((task) => {
        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.done;
        // Gunakan onclick agar respons lebih cepat di browser
        checkbox.onclick = () => toggleTask(task.id, task.done);

        const span = document.createElement("span");
        span.textContent = task.text;
        
        // PENTING: Paksa class 'done' jika task.done bernilai truthy
        if (task.done) {
            span.classList.add("done");
        }

        const delBtn = document.createElement("span");
        delBtn.textContent = "✖";
        delBtn.className = "delete-btn";
        delBtn.onclick = () => deleteTask(task.id);

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(delBtn);

        list.appendChild(li);
    });
}

async function addTask() {
    const input = document.getElementById("taskInput");
    const text = input.value.trim();

    if (text === "") return;

    try {
        await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text: text, done: false })
        });
        input.value = "";
        fetchTasks();
    } catch (error) {
        console.error("Gagal menambah task:", error);
    }
}

async function deleteTask(id) {
    try {
        await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });
        fetchTasks();
    } catch (error) {
        console.error("Gagal menghapus task:", error);
    }
}

async function toggleTask(id, currentStatus) {
    try {
        await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ done: !currentStatus })
        });
        fetchTasks();
    } catch (error) {
        console.error("Gagal update status:", error);
    }
}

fetchTasks();