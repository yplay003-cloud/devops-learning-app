// Configuration
const API_BASE_URL = 'http://localhost:3000/api';

// DOM elements
const taskList = document.getElementById('task-list');
const addTaskForm = document.getElementById('add-task-form');
const taskTitleInput = document.getElementById('task-title');
const taskDescriptionInput = document.getElementById('task-description');

// Stats elements
const totalTasksEl = document.getElementById('total-tasks');
const statTotal = document.getElementById('stat-total');
const statCompleted = document.getElementById('stat-completed');
const statPending = document.getElementById('stat-pending');

let tasks = [];
let isLoading = false;

// Initialize the app
async function init() {
  showLoading(true);
  try {
    await loadTasks();
    updateStats();
    renderTasks();
    showLoading(false);
  } catch (error) {
    console.error('Error initializing app:', error);
  }
}

// Load tasks from API
async function loadTasks() {
  isLoading = true;
  try {
    const response = await fetch(`${API_BASE_URL}/tasks`);
    if (!response.ok) {
      throw new Error('Failed to fetch tasks');
    }
    tasks = await response.json();
  } catch (error) {
    console.error('Error loading tasks:', error);
    tasks = [];
  } finally {
    isLoading = false;
  }
}

// Update statistics
function updateStats() {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;

  totalTasksEl.textContent = total;
  statTotal.textContent = total;
  statCompleted.textContent = completed;
  statPending.textContent = pending;
}

// Render tasks to DOM
function renderTasks() {
  taskList.innerHTML = '';

  if (tasks.length === 0) {
    taskList.innerHTML = '<div class="empty-state">No tasks found. Add one to get started!</div>';
    return;
  }

  tasks.forEach(task => {
    const taskElement = createTaskElement(task);
    taskList.appendChild(taskElement);
  });
}

// Create task DOM element
function createTaskElement(task) {
  const taskItem = document.createElement('div');
  taskItem.className = `task-item ${task.completed ? 'completed' : ''}`;

  const titleEl = document.createElement('div');
  titleEl.className = 'task-title';
  titleEl.textContent = task.title;

  const descriptionEl = document.createElement('div');
  descriptionEl.className = 'task-description';
  descriptionEl.textContent = task.description || '';

  const metaEl = document.createElement('div');
  metaEl.className = 'task-meta';
  const createdAt = new Date(task.created_at).toLocaleDateString();
  metaEl.innerHTML = `<span>${createdAt}</span><span>ID: ${task.id}</span>`;

  const actionsEl = document.createElement('div');
  actionsEl.className = 'task-actions';

  const completeBtn = document.createElement('button');
  completeBtn.className = `btn-small ${task.completed ? 'completed' : 'btn-complete'}`;
  completeBtn.textContent = task.completed ? 'Mark as Incomplete' : 'Complete';
  completeBtn.onclick = () => toggleTaskCompletion(task.id, !task.completed);

  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'btn-small btn-delete';
  deleteBtn.textContent = 'Delete';
  deleteBtn.onclick = () => deleteTask(task.id);

  actionsEl.appendChild(completeBtn);
  actionsEl.appendChild(deleteBtn);

  taskItem.appendChild(titleEl);
  taskItem.appendChild(descriptionEl);
  taskItem.appendChild(metaEl);
  taskItem.appendChild(actionsEl);

  return taskItem;
}

// Toggle task completion
async function toggleTaskCompletion(id, completed) {
  try {
    const response = await fetch(`${API_BASE_URL}/tasks/${id}/completed`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed })
    });

    if (!response.ok) throw new Error('Failed to update task');

    const updatedTask = await response.json();

    tasks = tasks.map(t => t.id === updatedTask.id ? updatedTask : t);
    renderTasks();
    updateStats();
  } catch (error) {
    console.error('Error updating task:', error);
    alert('Failed to update task. Please try again.');
  }
}

// Delete task
async function deleteTask(id) {
  if (!confirm('Are you sure you want to delete this task?')) return;

  try {
    const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
      method: 'DELETE'
    });

    if (!response.ok) throw new Error('Failed to delete task');

    tasks = tasks.filter(t => t.id !== id);
    renderTasks();
    updateStats();
  } catch (error) {
    console.error('Error deleting task:', error);
    alert('Failed to delete task. Please try again.');
  }
}

// Add new task
async function addTask(event) {
  event.preventDefault();

  const title = taskTitleInput.value.trim();
  const description = taskDescriptionInput.value.trim();

  if (!title) {
    alert('Please enter a task title');
    return;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description })
    });

    if (!response.ok) throw new Error('Failed to add task');

    const newTask = await response.json();

    tasks.unshift(newTask);
    renderTasks();
    updateStats();

    addTaskForm.reset();
  } catch (error) {
    console.error('Error adding task:', error);
    alert('Failed to add task. Please try again.');
  }
}

// UI helpers
function showLoading(show) {
  if (show) {
    taskList.innerHTML = '<div class="loading">Loading tasks...</div>';
  }
}

// Event listeners
addTaskForm.addEventListener('submit', addTask);

// Initialize the app when the page loads
window.addEventListener('load', init);

// Log for debugging
console.log('DevOps Learning App - Client loaded successfully');