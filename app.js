const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");

// JavaScript logic kommt als Nächstes

form.addEventListener("submit", function (event) {
  event.preventDefault(); // verhindert Seiten-Reload

  const taskText = input.value.trim();

  if (taskText === "") {
    return;
  }

  addTask(taskText);
  input.value = "";
});

function addTask(text) {
  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = text;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "X";
  deleteBtn.classList.add("delete-btn");

  deleteBtn.addEventListener("click", function () {
    li.remove();
  });

  li.appendChild(span);
  li.appendChild(deleteBtn);

  list.appendChild(li);
}