const form = document.querySelector('form');
const checklist = document.getElementById('checklist');
const itemInput = document.getElementById('item');
const section = document.querySelector('section');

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

form.addEventListener('submit', addItem);
