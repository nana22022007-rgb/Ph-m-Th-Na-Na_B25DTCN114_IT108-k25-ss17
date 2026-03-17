// Mảng ban đầu
const todos = [
  { id: 1, task: "Mua bánh chưng", done: false },
  { id: 2, task: "Dọn nhà đón Tết", done: false },
  { id: 3, task: "Gói bánh chưng", done: false },
  { id: 4, task: "Trang trí nhà cửa", done: false },
];

let data = localStorage.getItem("myTodos");

if (data === null) {
  localStorage.setItem("myTodos", JSON.stringify(todos));
  data = todos;
} else {
  data = JSON.parse(data);
}

const showList = document.getElementById("list");

data.forEach(todo => {
  const listTodo = document.createElement("li");
  listTodo.textContent = todo.task;
  showList.appendChild(li);
});