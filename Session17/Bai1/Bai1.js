const todos = [
  { id: 1, task: "Mua bánh chưng", done: false },
  { id: 2, task: "Dọn nhà đón Tết", done: false },
  { id: 3, task: "Gói bánh chưng", done: false },
  { id: 4, task: "Trang trí nhà cửa", done: false },
];
let data = localStorage.getItem("myTodos");

if (!data) {
  localStorage.setItem("myTodos", JSON.stringify(todos));
  data = todos;
} else {
  data = JSON.parse(data);
}

const list = document.getElementById("todo-list");

function renderTodos(arr) {
  list.innerHTML = "";
  arr.forEach(todo => {
    const div = document.createElement("div");
    div.className = "todo-item";

    div.innerHTML = `
      <div class="todo-left">
        <span class="icon">🌸</span>
        <span>${todo.task}</span>
      </div>
      <span class="status">
        ${todo.done ? "Đã làm" : "Chưa làm"}
      </span>
    `;

    list.appendChild(div);
  });
}

renderTodos(data);