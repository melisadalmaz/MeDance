// =====================================
// RITMO DANS AKADEMİSİ
// EĞİTMEN VE RANDEVU SİSTEMİ
// =====================================


// EĞİTMEN BİLGİLERİ VE MÜSAİT SAATLERİ

const instructors = [

    {
        id: 1,
        name: "Ayça Çile",
        dance: "Modern Dans",
        experience: "6 yıllık deneyim",
        description: "Modern dans ve temel hareket eğitimi.",

        // Pazartesi, Çarşamba, Cuma
        days: [1, 3, 5],

        hours: ["16:00", "17:00", "18:00"]
    },

    {
        id: 2,
        name: "Daniela Konstantinopolsky",
        dance: "Bale",
        experience: "4 yıllık deneyim",
        description: "Klasik bale, esneklik ve koreografi eğitimi.",

        // Salı, Perşembe, Cumartesi
        days: [2, 4, 6],

        hours: ["15:00", "16:00", "17:00"]
    },

    {
        id: 3,
        name: "Eser North",
        dance: "Salsa",
        experience: "6 yıllık deneyim",
        description: "Latin dansları ve Salsa eğitimi.",

        // Pazartesi, Perşembe, Cumartesi
        days: [1, 4, 6],

        hours: ["17:00", "18:00"]
    },

    {
        id: 4,
        name: "Emre Uberli",
        dance: "Jazz Funk",
        experience: "3 yıllık deneyim",
        description: "Jazz Funk ve sahne performansı eğitimi.",

        // Salı, Çarşamba, Cuma
        days: [2, 3, 5],

        hours: ["16:00", "17:00", "18:00"]
    }

];


// LOCAL STORAGE

let bookings = JSON.parse(
    localStorage.getItem("danceBookings")
) || [];


// HTML ELEMENTLERİ

const instructorList = document.getElementById("instructorList");

const instructorSelect = document.getElementById("instructorSelect");

const danceSelect = document.getElementById("danceSelect");

const bookingDate = document.getElementById("bookingDate");

const bookingTime = document.getElementById("bookingTime");

const bookingForm = document.getElementById("bookingForm");

const myBookings = document.getElementById("myBookings");

const bookingMessage = document.getElementById("bookingMessage");


// =====================================
// EĞİTMENLERİ GÖSTER
// =====================================

function displayInstructors() {

    instructorList.innerHTML = "";

    instructors.forEach(instructor => {

        const card = document.createElement("div");

        card.className = "card instructor-card";

        const name = document.createElement("h3");
        name.textContent = instructor.name;

        const dance = document.createElement("p");
        dance.textContent = "Uzmanlık: " + instructor.dance;

        const experience = document.createElement("p");
        experience.textContent = instructor.experience;

        const description = document.createElement("p");
        description.textContent = instructor.description;

        card.append(
            name,
            dance,
            experience,
            description
        );

        instructorList.appendChild(card);

    });

}


// =====================================
// EĞİTMEN SEÇENEKLERİNİ OLUŞTUR
// =====================================

function loadInstructors() {

    instructors.forEach(instructor => {

        const option = document.createElement("option");

        option.value = instructor.id;

        option.textContent = instructor.name;

        instructorSelect.appendChild(option);

    });

}


// =====================================
// TARİHİ GÜN-AY-YIL FORMATINA ÇEVİR
// =====================================

function formatDate(date) {

    const year = date.getFullYear();

    const month = String(date.getMonth() + 1).padStart(2, "0");

    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;

}


// =====================================
// EĞİTMENİN MÜSAİT TARİHLERİNİ GÖSTER
// =====================================

function loadAvailableDates() {

    const instructor = instructors.find(
        item => item.id === Number(instructorSelect.value)
    );

    bookingDate.innerHTML = "";

    bookingTime.innerHTML = "";

    bookingTime.disabled = true;

    if (!instructor) {

        bookingDate.disabled = true;

        return;

    }

    bookingDate.disabled = false;

    const firstOption = document.createElement("option");

    firstOption.value = "";

    firstOption.textContent = "Tarih seçiniz";

    bookingDate.appendChild(firstOption);


    // Önümüzdeki 14 günün uygun günlerini kontrol et

    for (let i = 1; i <= 14; i++) {

        const date = new Date();

        date.setDate(date.getDate() + i);

        if (instructor.days.includes(date.getDay())) {

            const dateValue = formatDate(date);

            const option = document.createElement("option");

            option.value = dateValue;

            option.textContent = date.toLocaleDateString("tr-TR", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric"
            });

            bookingDate.appendChild(option);

        }

    }

}


// =====================================
// SEÇİLEN TARİHTEKİ MÜSAİT SAATLER
// =====================================

function loadAvailableHours() {

    const instructorId = Number(instructorSelect.value);

    const selectedDate = bookingDate.value;

    const instructor = instructors.find(
        item => item.id === instructorId
    );

    bookingTime.innerHTML = "";

    if (!instructor || !selectedDate) {

        bookingTime.disabled = true;

        return;

    }

    bookingTime.disabled = false;

    const firstOption = document.createElement("option");

    firstOption.value = "";

    firstOption.textContent = "Saat seçiniz";

    bookingTime.appendChild(firstOption);


    instructor.hours.forEach(hour => {

        // Aynı eğitmenin aynı saatinde randevu var mı?

        const isBooked = bookings.some(booking => {

            return (
                booking.instructorId === instructorId &&
                booking.date === selectedDate &&
                booking.time === hour
            );

        });


        if (!isBooked) {

            const option = document.createElement("option");

            option.value = hour;

            option.textContent = hour;

            bookingTime.appendChild(option);

        }

    });

    if (bookingTime.options.length === 1) {

        const option = document.createElement("option");

        option.value = "";

        option.textContent = "Bu tarihte boş saat bulunmuyor";

        option.disabled = true;

        bookingTime.appendChild(option);

    }

}


// =====================================
// EĞİTMEN SEÇİLDİĞİNDE
// =====================================

instructorSelect.addEventListener("change", function() {

    const instructor = instructors.find(
        item => item.id === Number(this.value)
    );

    danceSelect.value = instructor ? instructor.dance : "";

    loadAvailableDates();

});


// TARİH DEĞİŞTİĞİNDE

bookingDate.addEventListener("change", function() {

    loadAvailableHours();

});


// =====================================
// RANDEVU OLUŞTUR
// =====================================

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const studentName = document.getElementById("studentName").value.trim();

    const studentEmail = document.getElementById("studentEmail").value.trim();

    const instructorId = Number(instructorSelect.value);

    const instructor = instructors.find(
        item => item.id === instructorId
    );

    const selectedDate = bookingDate.value;

    const selectedTime = bookingTime.value;


    if (
        !studentName ||
        !studentEmail ||
        !instructor ||
        !selectedDate ||
        !selectedTime
    ) {

        alert("Lütfen bütün alanları doldurun.");

        return;

    }


    // E-posta kontrolü

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(studentEmail)) {

        alert("Geçerli bir e-posta adresi giriniz.");

        return;

    }


    // Saatin hâlâ müsait olup olmadığını kontrol et

    const alreadyBooked = bookings.some(booking => {

        return (
            booking.instructorId === instructorId &&
            booking.date === selectedDate &&
            booking.time === selectedTime
        );

    });


    if (alreadyBooked) {

        alert("Bu saat artık dolu. Lütfen başka bir saat seçiniz.");

        loadAvailableHours();

        return;

    }


    // Yeni randevu oluştur

    const newBooking = {

        id: Date.now(),

        studentName: studentName,

        studentEmail: studentEmail,

        instructorId: instructorId,

        instructorName: instructor.name,

        dance: instructor.dance,

        date: selectedDate,

        time: selectedTime

    };


    bookings.push(newBooking);


    // Verileri kaydet

    saveBookings();


    bookingMessage.textContent =
        "Randevunuz başarıyla oluşturuldu!";

    bookingMessage.className = "success-message";


    bookingForm.reset();

    danceSelect.value = "";

    bookingDate.disabled = true;

    bookingTime.disabled = true;

    bookingDate.innerHTML =
        '<option value="">Önce eğitmen seçiniz</option>';

    bookingTime.innerHTML =
        '<option value="">Önce tarih seçiniz</option>';


    displayBookings();

});


// =====================================
// RANDEVULARI KAYDET
// =====================================

function saveBookings() {

    localStorage.setItem(
        "danceBookings",
        JSON.stringify(bookings)
    );

}


// =====================================
// KULLANICININ RANDEVULARINI GÖSTER
// =====================================

function displayBookings() {

    myBookings.innerHTML = "";

    if (bookings.length === 0) {

        myBookings.textContent =
            "Henüz oluşturulmuş bir randevunuz bulunmuyor.";

        return;

    }


    bookings.forEach(booking => {

        const card = document.createElement("div");

        card.className = "card";

        const name = document.createElement("h3");

        name.textContent = booking.instructorName;


        const dance = document.createElement("p");

        dance.textContent = "Dans: " + booking.dance;


        const date = document.createElement("p");

        date.textContent = "Tarih: " + booking.date;


        const time = document.createElement("p");

        time.textContent = "Saat: " + booking.time;


        const cancelButton = document.createElement("button");

        cancelButton.className = "btn";

        cancelButton.textContent = "Randevuyu İptal Et";


        cancelButton.addEventListener("click", function() {

            const confirmation = confirm(
                "Randevuyu iptal etmek istiyor musunuz?"
            );

            if (!confirmation) return;


            bookings = bookings.filter(
                item => item.id !== booking.id
            );


            saveBookings();

            displayBookings();

            loadAvailableHours();

        });


        card.append(
            name,
            dance,
            date,
            time,
            cancelButton
        );


        myBookings.appendChild(card);

    });

}


// SAYFA AÇILDIĞINDA

displayInstructors();

loadInstructors();

displayBookings();