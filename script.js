const themeBtn = document.getElementById('theme-btn');
themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
});

const addBtn = document.getElementById('add-btn');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const counter = document.getElementById('counter');

function updateCounter() {
  const total = taskList.querySelectorAll('li').length;
  counter.textContent = total;
}

function addTask() {
  const text = taskInput.value.trim();

  if (!text) {
    taskInput.style.outline = '2px solid red';
    taskInput.focus();
    setTimeout(() => { taskInput.style.outline = ''; }, 1000);
    return;
  }

  const li = document.createElement('li');

  const span = document.createElement('span');
  span.className = 'task-text';
  span.textContent = text;

  span.addEventListener('click', () => {
    li.classList.toggle('done');
  });

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Удалить';

  deleteBtn.addEventListener('click', () => {
    li.remove();
    updateCounter();
  });

  li.appendChild(span);
  li.appendChild(deleteBtn);

  taskList.appendChild(li);

  taskInput.value = '';
  taskInput.focus();
  updateCounter();
}

addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    addTask();
  }
});

updateCounter();