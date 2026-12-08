// DanceTrack hazır dans kütüphanesi

const danceLibrary = [
    {
        id: 1,
        name: "Hip Hop",
        level: "Başlangıç",
        description: "Ritim, özgür hareket ve enerjik adımlara dayanan dans türü."
    },
    {
        id: 2,
        name: "Modern Dans",
        level: "Başlangıç",
        description: "Duyguların ve beden hareketlerinin bir araya geldiği dans türü."
    },
    {
        id: 3,
        name: "Salsa",
        level: "Başlangıç",
        description: "Latin müziği eşliğinde yapılan ritmik ve hareketli dans."
    },
    {
        id: 4,
        name: "Bale",
        level: "Başlangıç",
        description: "Duruş, denge ve kontrollü hareketlere dayanan dans türü."
    },
    {
        id: 5,
        name: "Jazz Funk",
        level: "Orta",
        description: "Jazz ve modern dansın enerjik hareketlerini birleştirir."
    }
];

// Kullanıcının incelediği dansları kaydet
let viewedDances = JSON.parse(
    localStorage.getItem("viewedDances")
) || [];

const danceList = document.getElementById("danceList");
const danceSearch = document.getElementById("danceSearch");

// Dansları ekranda göster
function displayDances(searchText = "") {

    danceList.innerHTML = "";

    const filtered = danceLibrary.filter(dance =>
        dance.name.toLowerCase().includes(searchText.toLowerCase())
    );

    filtered.forEach(dance => {

        const card = document.createElement("div");
        card.className = "card";

        const title = document.createElement("h3");
        title.textContent = dance.name;

        const level = document.createElement("p");
        level.textContent = "Seviye: " + dance.level;

        const description = document.createElement("p");
        description.textContent = dance.description;

        const button = document.createElement("button");
        button.className = "btn";
        button.textContent = "Dansı İncele";

        button.addEventListener("click", function() {

            if (!viewedDances.includes(dance.name)) {

                viewedDances.push(dance.name);

                localStorage.setItem(
                    "viewedDances",
                    JSON.stringify(viewedDances)
                );
            }

            alert(
                dance.name +
                "\n\n" +
                dance.description +
                "\n\nBu dansın temel hareketlerini Hareketleri Öğren sayfasında inceleyebilirsin."
            );

        });

        card.append(title, level, description, button);

        danceList.appendChild(card);
    });

    if (filtered.length === 0) {
        danceList.textContent = "Aradığın dans bulunamadı.";
    }
}

// Arama
danceSearch.addEventListener("input", function() {
    displayDances(this.value);
});

displayDances();