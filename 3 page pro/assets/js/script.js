const modal = document.getElementById("season-modal");
const modalContent = document.getElementById("modal-content");
const seasons = {
    build: {
    title: "Kamen Rider Build",
    synopsis: "a genius physicist who transforms into Kamen Rider Build to fight the Smash creatures.",
    episodes: 49,
    watch: "there are no official streaming options available currently."
    },
    geats: {
    title: "Kamen Rider Geats",
    synopsis: "a group of heroes who use the power of the Desire Grand Prix to fight evil.",
    episodes: 50,
    watch: "there are no official streaming options available currently but a Dvd release exists."
    }
};

function showSeason(key) {
    const data = seasons[key];
    if (!data) return;

    modalContent.innerHTML = `
    <h3 id="modal-title">${data.title}</h3>
    <p>Synopsis: ${data.synopsis}</p>
    <p><strong>Episodes:</strong> ${data.episodes}</p>
    <p><strong>Where to watch:</strong> ${data.watch}</p>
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