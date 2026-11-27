let tasks = [];
let listCreated = false;

function createList() {
  if (listCreated && tasks.length > 0) {
    let answer = confirm("Create a new list?");

    if (!answer) {
      return;
    }
  }

  tasks = [];
  listCreated = true;

  displayTasks();
}

function addTask() {
  if (!listCreated) {
    alert("Please create a list first!");
    return;
  }

  let input = document.getElementById("taskInput");
  let task = input.value.trim();

  if (task === "") {
    alert("Please enter a task!");
    return;
  }

  tasks.push(task);
  input.value = "";
  displayTasks();
}

function displayTasks() {
  let taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  tasks.forEach(function (task, index) {
    let li = document.createElement("li");

    let span = document.createElement("span");
    span.className = "task";
    span.innerText = task;

    let editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.className = "edit";
    editBtn.onclick = function () {
      editTask(index);
    };

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.className = "delete";
    deleteBtn.onclick = function () {
      deleteTask(index);
    };

    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
  });

  let message = document.getElementById("message");

  if (!listCreated) {
    message.innerText = "Create a new list first!";
  } else if (tasks.length === 0) {
    message.innerText = "Your list is empty!";
  } else {
    message.innerText = "Total Tasks: " + tasks.length;
  }
}

function editTask(index) {
  let newTask = prompt("Enter updated task:", tasks[index]);

  if (newTask !== null && newTask.trim() !== "") {
    tasks[index] = newTask.trim();
    displayTasks();
  }
}

function deleteTask(index) {
  tasks.splice(index, 1);
  displayTasks();
}

function resetList() {
  let answer = confirm("Are you sure you want to reset the list?");

  if (answer) {
    tasks = [];
    listCreated = true;
    displayTasks();
  }
}