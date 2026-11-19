const form = document.querySelector('form');
const showInput = document.querySelector('#show');
const showList = document.querySelector('#show-list');
const emptyMessage = document.querySelector('#empty-message');

function addShow(event) {

    event.preventDefault();
    // const name = showInput.value;
    // if (name === '') return;
    const name = showInput.value.trim();
    if (name === '') return;
    // changing the input to trimmed value
    
    const li = document.createElement('li');
    li.textContent = name + ' ';
    li.appendChild(createRemoveShowButton(li));
    
    showList.appendChild(li);
    updateEmptyMessage();
    saveShows();
    clearshowinput();
    showInput.setCustomValidity('');
}

function updateEmptyMessage() {
    const count = showList.children.length;
    emptyMessage.style.display = count === 0 ? 'block' : 'none';
    document.querySelector('#show-list').setAttribute('aria-hidden', count === 0);
    const name = showInput.value.trim();
    const exist = isShowExist(name);
    if (exist) {
        showInput.setCustomValidity('This show is already in the list.');
        showInput.reportValidity();
        return;
    }
}
showInput.addEventListener('input', () => showInput.setCustomValidity(''));

function saveShows() {
    const names = [...showList.children].map(li => li.firstChild.textContent.trim());
    localStorage.setItem('shows', JSON.stringify(names));
}
JSON.parse(localStorage.getItem('shows') || '[]').forEach(appendShow);
updateEmptyMessage();

function appendShow(name) {
    const li = document.createElement('li');
    li.textContent = name + ' ';
    li.appendChild(createRemoveShowButton(li, name));
    showList.appendChild(li);
}

function createRemoveShowButton (li, name) {
    const button = document.createElement('button');
    button.textContent = 'Remove';
    button.type = 'button';
    button.addEventListener('click', () => {
        li.remove();
        updateEmptyMessage();
        saveShows();
    });
    return button;
}

function isShowExist(name) {
    return [...showList.children].sort((a, b) => {
        const textA = a.textContent.trim().toLowerCase();
        const textB = b.textContent.trim().toLowerCase();
        if (textA === name.toLowerCase()) return -1;
        if (textB === name.toLowerCase()) return 1;
        return 0;
    }).some(    
        li => li.textContent.trim().toLowerCase() === name.toLowerCase()
    );
}
// added a sorting mechanism to organize shows in the list based on the alphabetical input name
function clearshowinput() {
    showInput.value = '';
    showInput.focus();
}

form.addEventListener('submit', addShow);