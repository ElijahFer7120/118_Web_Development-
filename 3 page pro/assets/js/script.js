const modal = document.getElementById("season-modal");
const modalContent = document.getElementById("modal-content");
const seasons = {
    "ichigo": {
    title: "Kamen Rider Ichigo",
    synopsis: "a man who transforms into Kamen Rider Ichigo to fight evil.",
    episodes: 98,
    watch: "https://www.youtube.com/playlist?list=PLKytEzmkU5jI",
    status: "[permanent]"
    },
    
    "Ex-Aid": {
    title: "Kamen Rider Ex-Aid",
    synopsis: "a doctor who transforms into Kamen Rider Ex-Aid to fight the Bugsters.",
    episodes: 45,
    watch: "https://www.youtube.com/playlist?list=PLRbPLAwA2c3o ",
    status: "[two week limited time]"
    },

    "build": {
    title: "Kamen Rider Build",
    synopsis: "a genius physicist who transforms into Kamen Rider Build to fight the Smash creatures.",
    episodes: 49,
    watch: "there are no official streaming options available currently.",
    },

    "zero-one": {
    title: "Kamen Rider Zero-One",
    synopsis: "a young man who becomes Kamen Rider Zero-One to fight the rogue Humagears.",
    episodes: 51,
    watch: "https://tubitv.com/series/300008056/kamen-rider-zero-one?start=true&tracking=google-feed&utm_source=google-feed",
    status: "[permanent]"
    },

    "geats": {
    title: "Kamen Rider Geats",
    synopsis: "a group of heroes who use the power of the Desire Grand Prix to fight evil.",
    episodes: 49,
    watch: "https://tubitv.com/series/300002569/kamen-rider-geats",
    status: "[permanent]"
    }
};


function showSeason(key) {
    const data = seasons[key];
    if (!data) return;

    modalContent.innerHTML = `
    <h3 id="modal-title">${data.title}</h3>
    <p>Synopsis: ${data.synopsis}</p>
    <p><strong>Episodes:</strong> ${data.episodes}</p>
    <p><strong>Where to watch:</strong> <a href="${data.watch}">${data.watch}</a></p>
    <p><strong>Status:</strong> ${data.status || "N/A"}</p>
    `;
    modal.hidden = false;

    const watchLink = modalContent.querySelector("p strong + a");
    if (watchLink) {
        watchLink.setAttribute("target", "_blank");
    }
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