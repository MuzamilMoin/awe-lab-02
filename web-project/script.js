const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const list = document.getElementById('task-list');
const message = document.getElementById('message');
const summary = document.getElementById('summary');

const tasks = [];

function render() {
  list.innerHTML = '';
  tasks.forEach((task, index) => {
    const item = document.createElement('li');
    item.className = task.done ? 'done' : '';

    const text = document.createElement('span');
    text.textContent = task.text;
    text.onclick = () => { task.done = !task.done; render(); };

    const remove = document.createElement('button');
    remove.textContent = 'Remove';
    remove.onclick = () => { tasks.splice(index, 1); render(); };

    item.append(text, remove);
    list.append(item);
  });
  const done = tasks.filter((task) => task.done).length;
  summary.textContent = `${done} of ${tasks.length} tasks done`;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = input.value.trim();
  message.textContent = text ? '' : 'Please write a task first.';
  if (!text) return;
  tasks.push({ text, done: false });
  input.value = '';
  render();
});

render();
