const contactForm = document.getElementById("contactForm");

// Daha önce kaydedilmiş mesajları al
let messages = JSON.parse(localStorage.getItem("messages")) || [];

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const subject = document.getElementById("contactSubject").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    // Boş alan kontrolü
    if (!name || !email || !subject || !message) {
        alert("Lütfen bütün alanları doldurun.");
        return;
    }

    // E-posta kontrolü
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Lütfen geçerli bir e-posta adresi girin.");
        return;
    }

    // Mesaj nesnesi oluştur
    const newMessage = {
        id: Date.now(),
        name: name,
        email: email,
        subject: subject,
        message: message
    };

    messages.push(newMessage);

    // Mesajları kaydet
    localStorage.setItem("messages", JSON.stringify(messages));

    contactForm.reset();

    alert("Mesajınız başarıyla kaydedildi!");
});