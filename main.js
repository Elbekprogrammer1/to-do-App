let form = document.getElementById("todoForm");
let input = document.getElementById("todoInput");
let list = document.getElementById("todoList");

let todos = [];

form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (input.value === "") {
        alert("Vazifa yozing!");
        return;
    }

    todos.push(input.value);
    input.value = "";

    renderTodos();
});


function renderTodos() {
    list.innerHTML = "";

    todos.forEach(function (todo, index) {
        let li = document.createElement("li");
        li.textContent = todo;

        let btn = document.createElement("button");
        btn.textContent = "❌";

        btn.addEventListener("click", function () {
            todos.splice(index, 1);
            renderTodos();
        });

        li.appendChild(btn);
        list.appendChild(li);
    });
}