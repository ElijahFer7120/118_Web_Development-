const modal = document.getElementById("season-modal");
const modalContent = document.getElementById("modal-content");
const seasons = {
    "ichigo": {
    title: "Kamen Rider Ichigo",
    synopsis: "College student Takeshi Hongo is turned into a cyborg by the evil group Shocker, escapes, and fights their monsters alongside fellow Rider Hayato Ichimonji.",
    episodes: 98,
    watch: "https://www.youtube.com/playlist?list=PLKytEzmkU5jI",
    status: "[permanent]"
    },

    "V3": {
    title: "Kamen Rider V3",
    synopsis: "Shiro Kazami becomes Kamen Rider V3 to fight the evil organization Destron after his family is killed.",
    episodes: 52,
    watch: "https://www.amazon.com/dp/B0DGVTP4BX?lv=shuf&channelId=500&plpRedirect=mhFallback",
    status: "[available in Amazon through blu-ray]"
    },

    "X": {
    title: "Kamen Rider X",
    synopsis: "Keisuke Jin transforms into Kamen Rider X to fight the evil organization G.O.D.",
    episodes: 35,
    watch: "https://www.amazon.com/dp/B0F8FPB535?lv=shuf&channelId=500&plpRedirect=mhFallback",
    status: "[available in Amazon through blu-ray]"
    },

    "amazon": {
    title: "Kamen Rider Amazon",
    synopsis: "Daisuke Yamamoto transforms into Kamen Rider Amazon to fight the evil organization Geddon.",
    episodes: 24,
    watch: "https://mediaocd.com/product/kamen-rider-amazon-blu-ray/",
    status: "[available through blu-ray]"
    },

    "stronger": {
    title: "Kamen Rider Stronger",
    synopsis: "Shigeru Jo transforms into Kamen Rider Stronger to fight the evil organization Black Satan.",
    episodes: 39,
    watch: "https://mediaocd.com/product/kamen-rider-stronger-complete-collection-blu-ray/",
    status: "[available through blu-ray]"
    },

    "SkyRider": {
    title: "Kamen Rider SkyRider",
    synopsis: "Hiroshi Tsukuba transforms into Kamen Rider SkyRider to fight the evil organization Neo-Shocker.",
    episodes: 54,
    watch: "https://mediaocd.com/product/kamen-rider-skyrider-the-complete-series-blu-ray/",
    status: "[available through blu-ray]"
    },

    "Super-1": {
    title: "Kamen Rider Super-1",
    synopsis: "Kazuya Oki transforms into Kamen Rider Super-1 to fight the evil organization Dogma Kingdom.",
    episodes: 48,
    watch: " https://www.amazon.com/dp/B0HDMW9T71?lv=shuf&channelId=500&plpRedirect=mhFallback",
    status: "[available through blu-ray]"
    },
    
    "black": {
    title: "Kamen Rider Black",
    synopsis: "Kotaro Minami transforms into Kamen Rider Black to fight the evil organization Gorgom.",
    episodes: 51,
    watch: "https://mediaocd.com/product/kamen-rider-black-blu-ray/",
    status: "[available through blu-ray]"
    },

    "black-rx": {
    title: "Kamen Rider Black RX",
    synopsis: "Kotaro Minami transforms into Kamen Rider Black RX to fight the evil organization Crisis Empire.",
    episodes: 47,
    watch: "https://www.amazon.com/dp/B0C76GGM73?lv=shuf&channelId=500&plpRedirect=mhFallback",
    status: "[available through blu-ray]"
    },

    "Kuuga": {
    title: "Kamen Rider Kuuga",
    synopsis: "Adventurer Yusuke Godai links with an ancient belt to fight the Gurongi monsters while working alongside police officers.",
    episodes: 49,
    watch: "https://pluto.tv/us/shows/kamen-rider-kuuga/?utm_medium=textsearch&utm_source=google",
    status: "[available through streaming]"
    },

    "Agito": {
    title: "Kamen Rider Agito",
    synopsis: "Amnesiac Shoichi Tsugami awakens as Agito to fight mysterious beings called the Unknown alongside other Riders.",
    episodes: 51,
    watch: "https://www.amazon.com/KAMEN-RIDER-AGITO-COMPLETE-SUBTITLES/dp/B0HR5PDP99/ref=sr_1_3?dib=eyJ2IjoiMSJ9.xyETuMlcdmZ1BOKRvo0wftHiwNoJpPH8fvg7Tj5a0CVYR8lI94d1jynaOqcLFxH1x5DLKiGWNimt49r8Cen_MUMRePggud3-LlXOSyITz5QZBpJbeRIaOk9Z32KwnDAwc68MN2hebZysXO1NeeYixokfF4Bdwnljg4cOUBxNSx6BalRansXK7j8g66xuFKLerlUCcmi11PagWIViLYJbbdik9xrSQoSgJFjvIVKen6m0L37sm79fURGuy-qPksiaHPOQVHd1vdVp-MEHQ6DluwbMXhPqBvYdLa3s4m_Nwy0.uDuW-l5A1TqPbDuci_gsee2rvInRmEJqlXYJGSb47H0&dib_tag=se&keywords=kamen+rider+agito&qid=1796158242&sr=8-3",
    status: "[available through DVD]"
    },

    "Ryuki": {
    title: "Kamen Rider Ryuki",
    synopsis: "Shinji Kido becomes Kamen Rider Ryuki to participate in the Rider Battle and protect innocent lives.",
    episodes: 50,
    watch: "https://pluto.tv/us/shows/kamen-rider-ryuki/?utm_medium=textsearch&utm_source=google",
    status: "[Permanent]"
    },

    "Faiz": {
    title: "Kamen Rider Faiz",
    synopsis: "Takumi Inui transforms into Kamen Rider Faiz to fight the Orphnoch.",
    episodes: 50,
    watch: "No available streaming options currently.",
    status: "[null]"
    },

    "Blade": {
    title: "Kamen Rider Blade",
    synopsis: "Kazuma Kenzaki becomes Kamen Rider Blade to fight the Undead and protect humanity.",
    episodes: 49,
    watch: "No available streaming options currently.",
    status: "[null]"
    },

    "Hibiki": {
    title: "Kamen Rider Hibiki",
    synopsis: "Hibiki, a master of the Oni arts, fights monstrous creatures called Makamou.",
    episodes: 48,
    watch: "No available streaming options currently.",
    status: "[null]"
    },

    "Kabuto": {
    title: "Kamen Rider Kabuto",
    synopsis: "Souji Tendou becomes Kamen Rider Kabuto to fight the Worms and protect humanity.",
    episodes: 49,
    watch: "No available streaming options currently.",
    status: "[null]"
    },

    "Den-O": {
    title: "Kamen Rider Den-O",
    synopsis: "Ryotaro Nogami becomes Kamen Rider Den-O to fight the Imagin and protect the timeline.",
    episodes: 49,
    watch: "No available streaming options currently.",
    status: "[null]"
    },

    "Kiva": {
    title: "Kamen Rider Kiva",
    synopsis: "Wataru Kurenai becomes Kamen Rider Kiva to fight the Fangire race and protect humanity.",
    episodes: 48,
    watch: "No available streaming options currently.",
    status: "[null]"
    },

    "Decade": {
    title: "Kamen Rider Decade",
    synopsis: "Tsukasa Kadoya becomes Kamen Rider Decade to travel through different Rider worlds and protect them.",
    episodes: 31,
    watch: "No available streaming options currently.",
    status: "[null]"
    },

    "W": {
    title: "Kamen Rider W",
    synopsis: "Shotaro Hidari and Philip combine to become Kamen Rider W to fight Dopants and protect Futo City.",
    episodes: 49,
    watch: "No available streaming options currently.",
    status: "[null]"
    },

    "OOO": {
    title: "Kamen Rider OOO",
    synopsis: "Eiji Hino becomes Kamen Rider OOO to fight the Greeed and protect humanity.",
    episodes: 48,
    watch: "No available streaming options currently.",
    status: "[null]"
    },

    "Fourze": {
    title: "Kamen Rider Fourze",
    synopsis: "Gentarou Kisaragi becomes Kamen Rider Fourze to fight the Zodiarts and protect his friends.",
    episodes: 48,
    watch: "No available streaming options currently.",
    status: "[null]"
    },

    "Wizard": {
    title: "Kamen Rider Wizard",
    synopsis: "Haruto Soma becomes Kamen Rider Wizard to fight the Phantoms and protect humanity.",
    episodes: 53,
    watch: "No available streaming options currently.",
    status: "[null]"
    },

    "Gaim": {
    title: "Kamen Rider Gaim",
    synopsis: "Kouta Kazuraba becomes Kamen Rider Gaim to fight the Inves and protect the world.",
    episodes: 47,
    watch: "No available streaming options currently.",
    status: "[null]"
    },

    "Drive": {
    title: "Kamen Rider Drive",
    synopsis: "Shinnosuke Tomari becomes Kamen Rider Drive to fight the Roidmudes and protect humanity.",
    episodes: 48,
    watch: "No available streaming options currently.",
    status: "[null]"
    },

    "Ghost": {
    title: "Kamen Rider Ghost",
    synopsis: "Takeru Tenkuji becomes Kamen Rider Ghost to fight the Ganma and protect humanity.",
    episodes: 50,
    watch: "No available streaming options currently.",
    status: "[null]"
    },

    "Ex-Aid": {
    title: "Kamen Rider Ex-Aid",
    synopsis: "Emu Hojo, a doctor who transforms into Kamen Rider Ex-Aid to fight the Bugsters.",
    episodes: 45,
    watch: "https://www.youtube.com/playlist?list=PLRbPLAwA2c3o ",
    status: "[two week limited time]"
    },

    "Build": {
    title: "Kamen Rider Build",
    synopsis: "Sento Kiryu, a genius physicist who transforms into Kamen Rider Build to fight the Smash creatures.",
    episodes: 49,
    watch: "there are no official streaming options available currently.",
    status: "[not available officially]",
    },

    "Zi-O": {
    title: "Kamen Rider Zi-O",
    synopsis: "Sougo Tokiwa, a high school student who becomes Kamen Rider Zi-O to fight the Time Jackers.",
    episodes: 49,
    watch: "No available streaming options currently.",
    status: "[null]"
    },

    "Zero-One": {
    title: "Kamen Rider Zero-One",
    synopsis: "Aruto Hiden, a young man who becomes Kamen Rider Zero-One to fight the rogue Humagears.",
    episodes: 51,
    watch: "https://tubitv.com/series/300008056/kamen-rider-zero-one?start=true&tracking=google-feed&utm_source=google-feed",
    status: "[permanent]"
    },

    "Saber": {
    title: "Kamen Rider Saber",
    synopsis: "Touma Kamiyama, a novelist who transforms into Kamen Rider Saber to fight the Megid.",
    episodes: 49,
    watch: "No available streaming options currently.",
    status: "[null]"
    },

    "Revice": {
    title: "Kamen Rider Revice",
    synopsis: "Ikki Igarashi transforms into Kamen Rider Revice to fight the Deadmans organization.",
    episodes: 50,
    watch: "No available streaming options currently.",
    status: "[null]"
    },

    "Geats": {
    title: "Kamen Rider Geats",
    synopsis: "Ace Ukiyo and a group of heroes who use the power of the Desire Grand Prix to fight evil in the world of Kamen Rider Geats.",
    episodes: 49,
    watch: "https://tubitv.com/series/300002569/kamen-rider-geats",
    status: "[permanent]"
    },

    "Gotchard": {
    title: "Kamen Rider Gotchard",
    synopsis: "Hotaro Ichinose transforms into Kamen Rider Gotchard to fight the evil forces threatening the world.",
    episodes: 49,
    watch: "No available streaming options currently.",
    status: "[null]"
    },

    "Gavv": {
    title: "Kamen Rider Gavv",
    synopsis: "Shoma, a human-Granute hybrid who flees another world and transforms into the snack-powered Kamen Rider Gavv to stop secret alien monsters from kidnapping humans for addictive \"Dark Treats.\"",
    episodes: 49,
    watch: "No available streaming options currently.",
    status: "[null]"
    },

    "Zeztz": {
    title: "Kamen Rider Zeztz",
    synopsis: "Kamen Rider Zeztz follows Baku Yorozu, an unlucky young man who uses his lucid dreaming skills as a secret agent codenamed \"Code Number: Seven\" to enter people's dreams and stop monstrous \"Nightmares\" from crossing into the real world.",
    episodes: 49,
    watch: "https://www.youtube.com/playlist?list=PLK4udCtPz63k",
    status: "[Permanent]"
    },

    "MY-TH": {
    title: "Kamen Rider MY-TH",
    synopsis: "Kamen Rider MY-TH follows Sora Otosumi, a cynical butler and \"meister\" to Yuna Mizuki, who secretly transforms into a mouse-themed Rider to hunt mysterious monsters called Fukashigi.",
    episodes: 49,
    watch: "https://www.youtube.com/playlist?list=PLZM4yPsYEvN0.",
    status: "[Ongoing, limited time airing]"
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