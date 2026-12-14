function addTask() {
    let input = document.getElementById("taskInput");
    let text = input.value.trim();

    if (text === "") {
        document.getElementById("error").textContent =
            "введіть завдання";
        return;
    }

    document.getElementById("error").textContent = "";

    let li = document.createElement("li");

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    let span = document.createElement("span");
    span.textContent = text;

    checkbox.onclick = function() {
        span.classList.toggle("done");
        updateCounter();
    };

    let button = document.createElement("button");
    button.textContent = "видалити";

    button.onclick = function() {
        li.remove();
        updateCounter();
    };

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(button);

    document.getElementById("taskList").appendChild(li);

    input.value = "";

    updateCounter();
}

function clearList() {
    document.getElementById("taskList").innerHTML = "";
    updateCounter();
}

function updateCounter() {
    let tasks = document.querySelectorAll("#taskList li");
    let checkboxes = document.querySelectorAll("#taskList input");

    let total = tasks.length;
    let done = 0;

    checkboxes.forEach(function(checkbox) {
        if (checkbox.checked) {
            done++;
        }
    });

    let notDone = total - done;

    document.getElementById("counter").textContent =
        "всього: " + total +
        " | виконано: " + done +
        " | не виконано: " + notDone;

    if (total === 0) {
        document.getElementById("empty").style.display = "block";
    } else {
        document.getElementById("empty").style.display = "none";
    }
}
