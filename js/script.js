// JS yang diperbarui

const form = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const dateInput = document.getElementById('date-input');
const todoList = document.getElementById('todo-list');
const filterInput = document.getElementById('filter-input');
const filterDateInput = document.getElementById('filter-date-input'); // Memilih input filter tanggal

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const task = todoInput.value.trim();
    const date = dateInput.value;

    if (!task || !date) {
        alert('Please fill out both fields.');
        return;
    }

    addTodo(task, date);
    form.reset();
});

function addTodo(task, date) {
    const li = document.createElement('li');
    // Menambahkan data atribut untuk tanggal agar mudah difilter
    li.setAttribute('data-date', date);
    li.innerHTML = `
        <span>
            ${task} - <small>${date}</small>
        </span>
        <button onclick="deleteTodo(this)">Delete</button>
    `;
    todoList.appendChild(li);
}

function deleteTodo(btn) {
    const li = btn.parentElement;
    todoList.removeChild(li);
}

// Fungsi untuk menerapkan semua filter
function applyFilters() {
    const filterText = filterInput.value.toLowerCase();
    const filterDate = filterDateInput.value;
    const todos = todoList.getElementsByTagName('li');

    Array.from(todos).forEach(function(todo) {
        const text = todo.textContent.toLowerCase();
        const todoDate = todo.getAttribute('data-date');
        
        const isTextMatch = text.includes(filterText);
        const isDateMatch = !filterDate || todoDate === filterDate; // Jika tidak ada tanggal yang dipilih, anggap cocok

        if (isTextMatch && isDateMatch) {
            todo.style.display = '';
        } else {
            todo.style.display = 'none';
        }
    });
}

// Event listener untuk kedua input filter
filterInput.addEventListener('keyup', applyFilters);
filterDateInput.addEventListener('change', applyFilters); // Menggunakan 'change' untuk input date