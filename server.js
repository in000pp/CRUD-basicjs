const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

// Database sederhana di memori
let tasks = [
  { id: 1, text: "Belajar Express", done: false },
  { id: 2, text: "Benerin To-Do List", done: false }
];

// 1. Ambil semua tugas
app.get('/api/todos', (req, res) => {
  res.json(tasks);
});

// 2. Tambah tugas baru
app.post('/api/todos', (req, res) => {
  const newTask = {
    id: Date.now(), // Generate ID unik pake timestamp
    text: req.body.text,
    done: false
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// 3. Update status (INI YANG TADI RUSAK)
app.put('/api/todos/:id', (req, res) => {
  const { id } = req.params;
  const { done } = req.body;
  
  // Cari index task berdasarkan ID
  const taskIndex = tasks.findIndex(t => t.id == id);
  
  if (taskIndex !== -1) {
    tasks[taskIndex].done = done; // Update status done di database
    res.json(tasks[taskIndex]);
  } else {
    res.status(404).send("Task kaga ketemu!");
  }
});

// 4. Hapus tugas
app.delete('/api/todos/:id', (req, res) => {
  const { id } = req.params;
  tasks = tasks.filter(t => t.id != id);
  res.status(204).send();
});

app.listen(port, () => {
  console.log(`Server hijau meluncur di http://localhost:${port}`);
});