// Harika Beauty Salon Website

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("bookingForm");

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("✅ Appointment Booked Successfully!\n\nThank you for choosing Harika Beauty Salon.");

        form.reset();

    });

});