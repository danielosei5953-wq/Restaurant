const reservationForm = document.getElementById("reservationForm");
const reservationMessage = document.getElementById("reservationMessage");

reservationForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const guests = document.getElementById("guests").value;

    reservationMessage.style.color = "green";
    reservationMessage.style.marginTop = "15px";
    reservationMessage.style.fontWeight = "bold";

    reservationMessage.textContent = `Thank you ${name}! Your table for ${guests} guests has been reserved on ${date} at ${time}.`;

    reservationForm.reset();
});