const initialTodos = [
    { id: 1, task: "Mua bánh chưng", done: false },
    { id: 2, task: "Dọn nhà đón Tết", done: false },
    { id: 3, task: "Gói bánh chưng", done: false },
    { id: 4, task: "Trang trí nhà cửa bằng hoa mai, hoa đào", done: false },
    { id: 5, task: "Mua phong bao lì xì", done: false },
    { id: 6, task: "Chuẩn bị mâm ngũ quả", done: false },
];
const storedTodos = localStorage.getItem("myTodos");
let data;
if(!storedTodos) {
    localStorage.setItem("myTodos", JSON.stringify(initialTodos));
    data = initialTodos;
} else {
    data = JSON.parse(storedTodos);
}
renderTodos(data);
function renderTodos() {
    updateStats();
    let listElement = document.getElementById("todo-list");
    if(data.length === 0) {
        listElement.innerHTML = `<p style="text-align:center; color:#888; margin-top:20px;">
                                    Chưa có công việc nào. Hãy thêm mới nhé!
                                 </p>`;
        return;
    }
    let str = "";
    for(let i = 0; i < data.length; i++) {
        let status = data[i].done ? "completed" : "";
        let icon = "✓";
        let taskContent = "";
        if(data[i].isEditing === true) {
            taskContent = `<input type="text" class="edit-input" id="edit-${data[i].id}" 
                            value="${data[i].task}" 
                            onkeyup="handleEdit(event, ${data[i].id})">`;
        } else {
            taskContent = `<span class="task">${data[i].task}</span>`;
        }
        str += `<div class="todo-row">
                    <div class="todo-item ${status}" onclick="toggleTodo(${data[i].id})">
                        <div class="todo-content">
                            <span class="icon">${icon}</span>
                            <span class="task">${taskContent}</span>
                        </div>
                    </div>
                    <div class="action-btns">
                        <button class="edit-btn" onclick="openEdit(event, ${data[i].id})">Sửa</button>
                        <button class="delete-btn" onclick="deleteTodo(event, ${data[i].id}, '${data[i].task}')">Xóa</button>
                    </div>
                </div>
        `;
    }
    document.getElementById("todo-list").innerHTML = str;
    const activeInput = document.querySelector('.edit-input');
    if(activeInput) {
        activeInput.focus();
        activeInput.select();
    }
}
function toggleTodo(id) {
    for(let i = 0; i < data.length; i++) {
        if(data[i].id === id) {
            data[i].done = !data[i].done;
            break; 
        }
    }
    localStorage.setItem("myTodos", JSON.stringify(data));
    renderTodos(data);
}
function deleteTodo(event, id, taskName) {
    let confirmed = window.confirm(`Bạn có chắc muốn xóa công việc: "${taskName}"?`);
    if(confirmed) {
        data = data.filter(function(item) {
            return item.id !== id;
        });
        localStorage.setItem("myTodos", JSON.stringify(data));
        renderTodos();
    }
}
function openEdit(event, id) {
    data.forEach(item => {
        if(item.id === id) {
            item.isEditing = true;
        } else {
            item.isEditing = false; 
        }
    });
    renderTodos();
}
function handleEdit(event, id) {
    let inputEditing = document.getElementById(`edit-${id}`);
    let newValue = inputEditing.value.trim();
    if(event.key === "Enter") {
        if(newValue === "") {
            alert("Tên công việc không được để trống!");
            return;
        }
        data.forEach(item => {
            if(item.id === id) {
                item.task = newValue;
                item.isEditing = false;
            }
        });
        localStorage.setItem("myTodos", JSON.stringify(data));
        renderTodos();
    } else if (event.key === "Escape") {
        data.forEach(item => item.isEditing = false);
        renderTodos();
    }
}
function updateStats() {
    let total = data.length;
    let completed = data.filter(item => item.done).length;
    let percent = total === 0 ? 0 : Math.round((completed / total) * 100);
    let statsText = `Tổng công việc: ${total} | Đã hoàn thành: ${completed} (${percent}%)`;
    document.getElementById("stats-info").innerHTML = statsText;
}
function clearAllTodos() {
    let confirmed = window.confirm("Bạn có chắc chắn muốn xóa TOÀN BỘ công việc chuẩn bị Tết không?\nHành động này không thể hoàn tác.");
    if(confirmed) {
        data = []; 
        localStorage.setItem("myTodos", JSON.stringify(data)); 
        renderTodos(); 
    }
}
document.getElementById("clear-all-btn").onclick = clearAllTodos;