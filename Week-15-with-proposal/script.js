const wishForm = document.querySelector('.wish-form');
const nameInput = document.querySelector('#name');
const typeSelect = document.querySelector('#type');
const messageTextarea = document.querySelector('#message');

function handleWishSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const wish = {
        name: String(formData.get("name") ?? "").trim(),
        type: String(formData.get("type") ?? ""),
        message: String(formData.get("message") ?? "").trim(),
    };

    if (Object.values(wish).some(value => !value)) {
        alert('Please fill in all fields.');
        return;
    }
    form.reset();
    showSuccessMessage(form);

}

function showSuccessMessage(form) {
    const successMessage = document.createElement('div');
    successMessage.className = 'success';
    successMessage.textContent = 'Wish submitted successfully!';
    form.appendChild(successMessage);
    setTimeout(() => {
        successMessage.remove();
    }, 3000);
}
wishForm.addEventListener('submit', handleWishSubmit);