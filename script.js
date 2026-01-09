const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

const checkmarkSVG = '<svg class="checkmark-icon" viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>';

function addTask() {
    const taskValue = taskInput.value.trim();
    if (taskValue === "") return;

    const li = document.createElement('li');

    const checkCircle = document.createElement('div');
    checkCircle.classList.add('check-circle');
    checkCircle.innerHTML = checkmarkSVG;

    const textSpan = document.createElement('span');
    textSpan.classList.add('task-text');
    textSpan.innerText = taskValue;

    const statusLabel = document.createElement('span');
    statusLabel.classList.add('status-label', 'pending');
    statusLabel.innerText = "Pending";

    checkCircle.addEventListener('click', function() {
        const isNowComplete = checkCircle.classList.toggle('completed');
        textSpan.classList.toggle('completed');

        if (isNowComplete) {
            statusLabel.innerText = "Completed";
            statusLabel.classList.remove('pending');
            statusLabel.classList.add('completed');
        } else {
            statusLabel.innerText = "Pending";
            statusLabel.classList.remove('completed');
            statusLabel.classList.add('pending');
        }
    });

    li.appendChild(checkCircle);
    li.appendChild(textSpan);
    li.appendChild(statusLabel);

    taskList.appendChild(li);
    taskInput.value = "";
    taskInput.focus();
}

addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') addTask();
});