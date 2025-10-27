const task = document.getElementById("task");
const addTodo = document.getElementById("addTodo");
const todoList = document.getElementById("todos");
const empty = document.getElementById("msg");
let editLi = null;
addTodo.addEventListener("click", function () {
  if (task.value === "") {
    empty.innerHTML = "Please enter a task";
    return;
  }
  if (editLi) {
    editLi.querySelector("span").innerHTML = task.value;
    editLi = null;
    addTodo.textContent = "Add Task to your list";
    task.value = "";
    empty.innerHTML = "";
    return;
  }
  const deleteTask = document.createElement("i");
  const span = document.createElement("span");
  const editTask = document.createElement("i");
  const li = document.createElement("li");
  editTask.className = "fa-solid fa-pen-to-square";
  deleteTask.className = "fa-solid fa-trash-can";
  span.innerHTML = task.value;
  li.append(span, deleteTask, editTask);
  todoList.append(li);
  task.value = "";
  empty.innerHTML = "";
  deleteTask.addEventListener("click", function () {
    todoList.removeChild(li);
  });
  editTask.addEventListener("click", function () {
    task.value = span.innerHTML;
    editLi = li;
    addTodo.textContent = "Update";
  });
  span.addEventListener("click", function () {
    if (span.style.textDecoration === "line-through") {
      span.style.textDecoration = "none";
    } else {
      span.style.textDecoration = "line-through";
    }
  });
});
