const form = document.querySelector('form');
const checklist = document.getElementById('checklist');
const itemInput = document.getElementById('item');
const section = document.querySelector('section');
const exportButton = document.getElementById('export');
const importInput = document.getElementById('import');

function addItem(event) {
    event.preventDefault();

    const text = itemInput.value.trim();
    if (text === '') {
        return;
    }

    const item = createItem(text);
    checklist.appendChild(item);
    itemInput.focus();

}

function createItem(text) {
    const item = document.createElement('li');

    const label = document.createElement('label');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';

    const itemText = document.createElement('span');
    itemText.textContent = text;

    label.appendChild(checkbox)
    label.appendChild(itemText)

    const upButton = document.createElement('button');
    upButton.textContent = '↑';
    upButton.setAttribute('aria-label', 'Move item up');
    upButton.title = 'Move item up';
    upButton.classList.add('icon-button');

    const downButton = document.createElement('button');
    downButton.type = 'button';
    downButton.textContent = '↓';
    downButton.setAttribute('aria-label', 'Move item down');
    downButton.title = 'Move item down';
    downButton.classList.add('icon-button');

    downButton.addEventListener('click', function() {
        if (item.nextElementSibling) {
            checklist.insertBefore(item.nextElementSibling, item);
        }
    });

    upButton.addEventListener('click', function() {
        if (item.previousElementSibling) {
            checklist.insertBefore(item, item.previousElementSibling);
        }
    });

    const removeButton = document.createElement('button');
    removeButton.type = 'button';
    removeButton.textContent = 'Remove'
    removeButton.setAttribute('aria-label', 'Remove item');
    removeButton.title = 'Remove item';
    removeButton.classList.add('icon-button');

    removeButton.addEventListener('click', function() {
        item.remove();
    });

    item.appendChild(label);
    item.appendChild(upButton);
    item.appendChild(downButton);
    item.appendChild(removeButton);

    return item;
}

function exportChecklist() {
    const items = [];
    checklist.querySelectorAll('li').forEach(item => {
        const text = item.querySelector('span').textContent;
        const checked = item.querySelector('input[type="checkbox"]').checked;
        items.push({ text, checked });
    });

    const blob = new Blob([JSON.stringify(items, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'checklist.json';
    a.click();
    URL.revokeObjectURL(url);
}

function importChecklist(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        const items = JSON.parse(e.target.result);
        checklist.innerHTML = '';
        items.forEach(({ text, checked }) => {
            const item = createItem(text);
            item.querySelector('input[type="checkbox"]').checked = checked;
            checklist.appendChild(item);
        });
    };
    reader.readAsText(file);
}

importInput.addEventListener('change', importChecklist);
exportButton.addEventListener('click', exportChecklist);
form.addEventListener('submit', addItem);
