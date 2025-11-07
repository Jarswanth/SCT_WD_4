const addBtn = document.getElementById("add-btn");
const taskInput = document.getElementById("task-input");
const taskDate = document.getElementById("task-date");
const taskList = document.getElementById("task-list");

addBtn.addEventListener("click", () => {
  if (taskInput.value.trim() === "") return;

  let li = document.createElement("li");

  li.innerHTML = `
    <span>${taskInput.value} <small>${taskDate.value}</small></span>
    <div class="controls">
        <button class="done">Done</button>
        <button class="edit">Edit</button>
        <button class="delete">Delete</button>
    </div>
  `;

  taskList.appendChild(li);

  taskInput.value = "";
  taskDate.value = "";
});

// Event Delegation for Buttons
taskList.addEventListener("click", function(e){
  let li = e.target.parentElement.parentElement;

  if (e.target.classList.contains("delete")) {
    li.remove();
  }

  else if (e.target.classList.contains("done")) {
    li.querySelector("span").classList.add("completed");
    e.target.innerText = "Undo";
    e.target.classList.remove("done");
    e.target.classList.add("undo");
  }

  else if (e.target.classList.contains("undo")) {
    li.querySelector("span").classList.remove("completed");
    e.target.innerText = "Done";
    e.target.classList.remove("undo");
    e.target.classList.add("done");
  }

  else if (e.target.classList.contains("edit")) {
    taskInput.value = li.querySelector("span").innerText;
    li.remove();
  }
});
