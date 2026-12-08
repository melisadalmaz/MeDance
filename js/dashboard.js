// Kayıtlı verileri al

const viewedDances = JSON.parse(
    localStorage.getItem("viewedDances")
) || [];

const learnedMovements = JSON.parse(
    localStorage.getItem("learnedMovements")
) || [];

const practices = JSON.parse(
    localStorage.getItem("practices")
) || [];

// İstatistikleri göster

document.getElementById("totalDances").textContent =
    viewedDances.length;

document.getElementById("totalMovements").textContent =
    learnedMovements.length;

// Toplam çalışma süresini hesapla

const total = practices.reduce((sum, practice) => {
    return sum + Number(practice.duration);
}, 0);

document.getElementById("totalPractice").textContent = total;

// Hareket öğrenme yüzdesi

const totalMovementCount = 10;

const percentage = Math.round(
    (learnedMovements.length / totalMovementCount) * 100
);

document.getElementById("progressPercentage").textContent =
    "%" + percentage;