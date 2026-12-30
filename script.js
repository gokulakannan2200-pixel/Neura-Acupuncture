
document.getElementById("appointmentDate").min =
  new Date().toISOString().split("T")[0];

document.getElementById("appointmentForm")
.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("patientName").value.trim();
  const phone = document.getElementById("patientPhone").value.trim();
  const date = document.getElementById("appointmentDate").value;
  const time = document.getElementById("appointmentTime").value;
  const treatment = document.getElementById("treatment").value.trim();

  const clinicNumber = "919444305242";

  const message =
    "Hello Neura Acupuncture!\n\n" +
    "*New Appointment Request*\n\n" +
    "Patient Name: " + name + "\n" +
    "Phone Number: " + phone + "\n" +
    "Preferred Date: " + date + "\n" +
    "Preferred Time: " + time + "\n" +
    "Treatment: " + treatment;

  const whatsappURL =
    "https://wa.me/" + clinicNumber +
    "?text=" + encodeURIComponent(message);

  window.open(whatsappURL, "_blank");
});


// FAQ ACCORDION

document.querySelectorAll(".faq-question").forEach(button => {

  button.addEventListener("click", () => {

    const currentItem = button.parentElement;

    currentItem.classList.toggle("active");

  });

});


// Scroll Reveal Animation

const fadeSections = document.querySelectorAll("section");

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            fadeObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

fadeSections.forEach((section) => {
    section.classList.add("fade-section");
    fadeObserver.observe(section);
});