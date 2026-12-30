
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import {
    getFirestore,
    collection,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

// FIREBASE CONFIGURATION
const firebaseConfig = {
    apiKey: "AIzaSyDePi49xbwKgA3_fDtBMJYqpL733CsKkJg",
    authDomain: "neura-acupuncture.firebaseapp.com",
    projectId: "neura-acupuncture",
    storageBucket: "neura-acupuncture.firebasestorage.app",
    messagingSenderId: "429064753557",
    appId: "1:429064753557:web:a9f2513873f285a8f6e69c",
    measurementId: "G-HDWXKCQKQD"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);


// APPOINTMENT DATE
const appointmentDate = document.getElementById("appointmentDate");

if (appointmentDate) {
    const today = new Date();

    const localDate = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    appointmentDate.min = localDate;
}


// APPOINTMENT FORM
const appointmentForm = document.getElementById("appointmentForm");

if (appointmentForm) {

    appointmentForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const name = document.getElementById("patientName").value.trim();
        const phone = document.getElementById("patientPhone").value.trim();
        const date = appointmentDate.value;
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

        const whatsappWindow = window.open("about:blank", "_blank");

        const submitButton = appointmentForm.querySelector(
            'button[type="submit"]'
        );

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = "Please wait...";
        }

        try {

            await addDoc(collection(db, "appointments"), {
                patientName: name,
                patientPhone: phone,
                appointmentDate: date,
                appointmentTime: time,
                treatment: treatment,
                status: "Pending",
                createdAt: serverTimestamp()
            });

            if (whatsappWindow) {
                whatsappWindow.location.href = whatsappURL;
            } else {
                window.location.href = whatsappURL;
            }

        } catch (error) {

            console.error("Appointment saving error:", error);

            if (whatsappWindow) {
                whatsappWindow.close();
            }

            alert("Appointment could not be saved. Please try again.");

        } finally {

            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = "Book Appointment via WhatsApp";
            }

        }

    });
}


// FAQ ACCORDION
document.querySelectorAll(".faq-question").forEach(button => {

    button.addEventListener("click", () => {
        button.parentElement.classList.toggle("active");
    });

});


// OPTIMIZED SCROLL REVEAL
const fadeSections = document.querySelectorAll("section");

if ("IntersectionObserver" in window) {

    const fadeObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.05,
        rootMargin: "0px 0px 30px 0px"
    });

    fadeSections.forEach(section => {
        section.classList.add("fade-section");
        fadeObserver.observe(section);
    });

} else {

    fadeSections.forEach(section => {
        section.classList.add("show");
    });

}
