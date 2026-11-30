const modal = document.getElementById("season-modal");
const modalContent = document.getElementById("modal-content");
const seasons = {
    gokaigers: {
    title: "Kaizoku Sentai Gokaiger",
    synopsis: "Pirates search for the Greatest Treasure in the Universe...",
    episodes: 51,
    watch: "https://example.com/gokaiger"
    }
};

function showSeason(key) {
    const data = seasons[key];
    if (!data) return;

    modalContent.innerHTML = `
    <h3 id="modal-title">${data.title}</h3>
    <p>${data.synopsis}</p>
    <p><strong>Episodes:</strong> ${data.episodes}</p>
    <p><strong>Where to watch:</strong>
        <a href="${data.watch}" target="_blank" rel="noopener">Watch now</a>
    </p>
    `;
    modal.hidden = false;
}

function closeModal() {
    modal.hidden = true;
}

document.querySelectorAll(".season-button").forEach(btn => {
    btn.addEventListener("click", () => showSeason(btn.dataset.season));
});

modal.querySelector(".modal-close").addEventListener("click", closeModal);
modal.addEventListener("click", e => {
    if (e.target === modal) closeModal(); // click on the dark backdrop
});
document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeModal();
});