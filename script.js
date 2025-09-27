const taskInput = document.getElementById("taskInput");
const addTask = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

// Função para carregar tarefas do localStorage
function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => createTaskElement(task.text, task.completed, task.date, task.priority));
}

// Função para salvar tarefas no localStorage
function saveTasks() {
  const tasks = [];
  taskList.querySelectorAll("li").forEach(li => {
    tasks.push({
      text: li.querySelector(".task-text").textContent,
      completed: li.classList.contains("completed"),
      date: li.querySelector(".task-date").textContent,
      priority: li.dataset.priority
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Função para criar o elemento da tarefa
function createTaskElement(text, completed = false, date = null, priority = "Normal") {
  const li = document.createElement("li");
  li.dataset.priority = priority;

  // Texto da tarefa
  const span = document.createElement("span");
  span.classList.add("task-text");
  span.textContent = text;
  li.appendChild(span);

  // Data/hora da tarefa
  const spanDate = document.createElement("span");
  spanDate.classList.add("task-date");
  spanDate.style.marginLeft = "10px";
  spanDate.style.fontSize = "0.8rem";
  spanDate.style.color = "#555";

  const today = new Date();
  const options = { month: 'long', year: 'numeric' };
  spanDate.textContent = date || today.toLocaleDateString('pt-BR', options);

  li.appendChild(spanDate);
  // Marcar como concluída
  li.addEventListener("click", () => {
    li.classList.toggle("completed");
    saveTasks();
  });

  // Botão remover
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "🗑️";
  deleteBtn.style.marginLeft = "10px";
  deleteBtn.style.cursor = "pointer";
  deleteBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    li.remove();
    saveTasks();
  });
  li.appendChild(deleteBtn);

  taskList.appendChild(li);
  saveTasks();
}

// Função para adicionar nova tarefa
function addNewTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  // Perguntar prioridade
  const priority = prompt("Prioridade da tarefa? (Alta, Média, Normal)", "Normal") || "Normal";
  createTaskElement(taskText, false, null, priority);
  taskInput.value = "";
}

// Eventos
addTask.addEventListener("click", addNewTask);
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addNewTask();
});

// Carregar tarefas ao iniciar
loadTasks();