const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// 1. Load tasks from LocalStorage on startup
document.addEventListener('DOMContentLoaded', loadTasks);

// 2. Add Task Event
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') addTask();
});

function addTask() {
    const taskText = taskInput.value;
    if (taskText === '') return alert("Please write a task!");

    createTaskElement(taskText, false);
    saveTaskToLocalStorage(taskText, false);
    
    taskInput.value = ''; // Clear input
}

// 3. Create HTML Element for Task
function createTaskElement(text, isCompleted) {
    const li = document.createElement('li');
    if (isCompleted) li.classList.add('completed');

    const span = document.createElement('span');
    span.innerText = text;
    span.addEventListener('click', () => toggleComplete(li));

    const delBtn = document.createElement('button');
    delBtn.innerText = 'X';
    delBtn.classList.add('delete-btn');
    delBtn.addEventListener('click', () => removeTask(li, text));

    li.appendChild(span);
    li.appendChild(delBtn);
    taskList.appendChild(li);
}

// 4. Toggle Complete
function toggleComplete(li) {
    li.classList.toggle('completed');
    updateLocalStorage();
}

// 5. Remove Task
function removeTask(li, text) {
    li.remove();
    removeTaskFromLocalStorage(text);
}

// 6. LocalStorage Functions
function saveTaskToLocalStorage(text, isCompleted) {
    let tasks = getTasksFromStorage();
    tasks.push({ text, isCompleted });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function getTasksFromStorage() {
    let tasks;
    if (localStorage.getItem('tasks') === null) {
        tasks = [];
    } else {
        tasks = JSON.parse(localStorage.getItem('tasks'));
    }
    return tasks;
}

function loadTasks() {
    let tasks = getTasksFromStorage();
    tasks.forEach(task => createTaskElement(task.text, task.isCompleted));
}

function updateLocalStorage() {
    let tasks = [];
    document.querySelectorAll('li').forEach(li => {
        tasks.push({
            text: li.querySelector('span').innerText,
            isCompleted: li.classList.contains('completed')
        });
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function removeTaskFromLocalStorage(text) {
    let tasks = getTasksFromStorage();
    tasks = tasks.filter(task => task.text !== text);
    localStorage.setItem('tasks', JSON.stringify(tasks));
}
function filterTasks(filter) {
    const tasks = document.querySelectorAll('#taskList li');
    tasks.forEach(task => {
        switch (filter) {
            case 'all':
                task.style.display = 'flex';
                break;
            case 'completed':
                task.style.display = task.classList.contains('completed') ? 'flex' : 'none';
                break;
            case 'pending':
                task.style.display = !task.classList.contains('completed') ? 'flex' : 'none';
                break;
        }
    });
}

document.getElementById('filterAll').addEventListener('click', () => {
    filterTasks('all');
    setActiveFilter('filterAll');
});
document.getElementById('filterCompleted').addEventListener('click', () => {
    filterTasks('completed');
    setActiveFilter('filterCompleted');
}
);
document.getElementById('filterPending').addEventListener('click', () => {
    filterTasks('pending');
    setActiveFilter('filterPending');
});


function setActiveFilter(filterId) {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    }
    );
    document.getElementById(filterId).classList.add('active');
     
}