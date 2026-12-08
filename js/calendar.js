const movementLibrary = [
    { id: 1, name: "Two Step", dance: "Hip Hop" },
    { id: 2, name: "Running Man", dance: "Hip Hop" },
    { id: 3, name: "Body Wave", dance: "Hip Hop" },
    { id: 4, name: "Temel Adım", dance: "Salsa" },
    { id: 5, name: "Dönüş", dance: "Salsa" },
    { id: 6, name: "Demi Plié", dance: "Bale" },
    { id: 7, name: "Tendu", dance: "Bale" },
    { id: 8, name: "Contraction", dance: "Modern Dans" },
    { id: 9, name: "Release", dance: "Modern Dans" },
    { id: 10, name: "Jazz Walk", dance: "Jazz Funk" }
];

let practices = JSON.parse(localStorage.getItem("practices")) || [];

const calendarForm = document.getElementById("calendarForm");
const calendarList = document.getElementById("calendarList");

const practiceDance = document.getElementById("practiceDance");
const practiceMovement = document.getElementById("practiceMovement");
const totalMinutes = document.getElementById("totalMinutes");

// Seçilen dansın hareketlerini getir
function updateMovementOptions() {

    practiceMovement.innerHTML = "";

    const selectedDance = practiceDance.value;

    const filteredMovements = movementLibrary.filter(
        movement => movement.dance === selectedDance
    );

    const firstOption = document.createElement("option");
    firstOption.value = "";
    firstOption.textContent = "Hareket seçiniz";

    practiceMovement.appendChild(firstOption);

    filteredMovements.forEach(movement => {

        const option = document.createElement("option");

        option.value = movement.name;
        option.textContent = movement.name;

        practiceMovement.appendChild(option);
    });
}

practiceDance.addEventListener("change", updateMovementOptions);

// Verileri kaydet
function savePractices() {
    localStorage.setItem("practices", JSON.stringify(practices));
}

// Çalışmaları göster
function displayPractices() {

    calendarList.innerHTML = "";

    practices.forEach(practice => {

        const card = document.createElement("div");
        card.className = "card";

        const title = document.createElement("h3");
        title.textContent = practice.dance;

        const movement = document.createElement("p");
        movement.textContent = "Hareket: " + practice.movement;

        const date = document.createElement("p");
        date.textContent = "Tarih: " + practice.date;

        const duration = document.createElement("p");
        duration.textContent = "Süre: " + practice.duration + " dakika";

        const deleteButton = document.createElement("button");
        deleteButton.className = "btn";
        deleteButton.textContent = "Sil";

        deleteButton.addEventListener("click", function() {

            practices = practices.filter(
                item => item.id !== practice.id
            );

            savePractices();
            displayPractices();
        });

        const editButton = document.createElement("button");
        editButton.className = "btn";
        editButton.style.marginLeft = "8px";
        editButton.textContent = "Düzenle";

        editButton.addEventListener("click", function() {

            const newDuration = prompt(
                "Yeni çalışma süresi:",
                practice.duration
            );

            if (newDuration === null) return;

            const durationNumber = Number(newDuration);

            if (!Number.isFinite(durationNumber) ||
                durationNumber <= 0 ||
                durationNumber > 300) {

                alert("1 ile 300 arasında geçerli bir süre girin.");
                return;
            }

            practice.duration = durationNumber;

            savePractices();
            displayPractices();
        });

        card.append(title, movement, date, duration, editButton, deleteButton);

        calendarList.appendChild(card);
    });

    calculateTotal();
}

// Toplam süreyi hesapla
function calculateTotal() {

    const total = practices.reduce((sum, practice) => {
        return sum + Number(practice.duration);
    }, 0);

    totalMinutes.textContent = total;
}

// Yeni çalışma ekle
calendarForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const date = document.getElementById("practiceDate").value;
    const dance = practiceDance.value;
    const movement = practiceMovement.value;

    const duration = Number(
        document.getElementById("practiceDuration").value
    );

    if (!date || !dance || !movement ||
        !Number.isFinite(duration) ||
        duration <= 0 || duration > 300) {

        alert("Lütfen geçerli bilgiler girin.");
        return;
    }

    const newPractice = {
        id: Date.now(),
        date: date,
        dance: dance,
        movement: movement,
        duration: duration
    };

    practices.push(newPractice);

    savePractices();
    displayPractices();

    calendarForm.reset();

    updateMovementOptions();

    alert("Çalışma programına eklendi!");
});

updateMovementOptions();
displayPractices();