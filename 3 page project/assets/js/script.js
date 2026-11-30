const modal = document.getElementById("season-modal");
const modalContent = document.getElementById("modal-content");
const seasons = {
    gokaigers: {
    title: "Kaizoku Sentai Gokaiger",
    synopsis: "a crew of space pirates who travel to Earth to find the \"Greatest Treasure in the Universe\".",
    episodes: 51,
    watch: "there are no official streaming options available currently."
    },
    zyuranger: {
    title: "Kyoryu Sentai Zyuranger",
    synopsis: "a team of warriors who transform into dinosaurs to protect the Earth from evil forces.",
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