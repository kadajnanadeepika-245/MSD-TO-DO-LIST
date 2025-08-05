const form = document.getElementById("todo-form");
const input = document.getElementById("new-task");
const taskList = document.getElementById("task-list");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const taskText = input.value.trim();
  if (taskText === "") return;

  const li = document.createElement("li");
  li.innerHTML = `
    <span>${taskText}</span>
    <button class="delete-btn">Delete</button>
  `;

  li.addEventListener("click", function () {
    li.classList.toggle("completed");
  });

  li.querySelector(".delete-btn").addEventListener("click", function (e) {
    e.stopPropagation();
    li.remove();
  });

  taskList.appendChild(li);
  input.value = "";
});
