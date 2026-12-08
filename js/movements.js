// Hazır dans hareketleri

const movementLibrary = [
    {
        id: 1,
        name: "Two Step",
        dance: "Hip Hop",
        level: "Başlangıç",
        description: "Ritme uygun şekilde sağa ve sola adım atmayı temel alan harekettir."
    },
    {
        id: 2,
        name: "Running Man",
        dance: "Hip Hop",
        level: "Başlangıç",
        description: "Yerinde koşuyormuş gibi yapılan ritmik bir dans hareketidir."
    },
    {
        id: 3,
        name: "Body Wave",
        dance: "Hip Hop",
        level: "Orta",
        description: "Vücudun farklı bölümlerinin sıralı şekilde hareket ettirilmesidir."
    },
    {
        id: 4,
        name: "Temel Adım",
        dance: "Salsa",
        level: "Başlangıç",
        description: "Salsa dansının ritmini öğrenmek için kullanılan temel adımdır."
    },
    {
        id: 5,
        name: "Dönüş",
        dance: "Salsa",
        level: "Başlangıç",
        description: "Salsa dansında kullanılan temel dönüş hareketidir."
    },
    {
        id: 6,
        name: "Demi Plié",
        dance: "Bale",
        level: "Başlangıç",
        description: "Dizlerin kontrollü şekilde büküldüğü temel bale hareketidir."
    },
    {
        id: 7,
        name: "Tendu",
        dance: "Bale",
        level: "Başlangıç",
        description: "Ayağın kontrollü şekilde uzatıldığı temel bale çalışmasıdır."
    },
    {
        id: 8,
        name: "Contraction",
        dance: "Modern Dans",
        level: "Başlangıç",
        description: "Gövdenin kontrollü şekilde içe doğru toplandığı harekettir."
    },
    {
        id: 9,
        name: "Release",
        dance: "Modern Dans",
        level: "Başlangıç",
        description: "Gövdenin doğal ve kontrollü şekilde serbest bırakılmasıdır."
    },
    {
        id: 10,
        name: "Jazz Walk",
        dance: "Jazz Funk",
        level: "Başlangıç",
        description: "Jazz dansında kullanılan ritmik ve stilize yürüyüş hareketidir."
    }
];

// Öğrenilen hareketleri kaydet
let learnedMovements = JSON.parse(
    localStorage.getItem("learnedMovements")
) || [];

const movementList = document.getElementById("movementList");
const movementSearch = document.getElementById("movementSearch");
const movementDanceFilter = document.getElementById("movementDanceFilter");

// Hareketleri göster
function displayMovements() {

    movementList.innerHTML = "";

    const searchText = movementSearch.value.toLowerCase();
    const selectedDance = movementDanceFilter.value;

    const filtered = movementLibrary.filter(movement => {

        const matchesSearch = movement.name.toLowerCase().includes(searchText);

        const matchesDance =
            selectedDance === "Tümü" ||
            movement.dance === selectedDance;

        return matchesSearch && matchesDance;
    });

    filtered.forEach(movement => {

        const card = document.createElement("div");
        card.className = "card";

        const title = document.createElement("h3");
        title.textContent = movement.name;

        const dance = document.createElement("p");
        dance.textContent = "Dans: " + movement.dance;

        const level = document.createElement("p");
        level.textContent = "Seviye: " + movement.level;

        const description = document.createElement("p");
        description.textContent = movement.description;

        const learned = learnedMovements.includes(movement.id);

        const button = document.createElement("button");
        button.className = "btn";
        button.textContent = learned ? "Öğrenildi ✓" : "Öğrendim";

        if (learned) {
            button.style.backgroundColor = "#72977C";
        }

        button.addEventListener("click", function() {

            if (learnedMovements.includes(movement.id)) {

                learnedMovements = learnedMovements.filter(
                    id => id !== movement.id
                );

            } else {

                learnedMovements.push(movement.id);

            }

            localStorage.setItem(
                "learnedMovements",
                JSON.stringify(learnedMovements)
            );

            displayMovements();
        });

        card.append(title, dance, level, description, button);

        movementList.appendChild(card);
    });

    if (filtered.length === 0) {
        movementList.textContent = "Aradığın hareket bulunamadı.";
    }
}

movementSearch.addEventListener("input", displayMovements);

movementDanceFilter.addEventListener("change", displayMovements);

displayMovements();