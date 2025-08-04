document.addEventListener("DOMContentLoaded", function () {
    const durationInput = document.getElementById("duration");
    const priceDisplay = document.getElementById("priceDisplay");
    const reservationForm = document.getElementById("reservationForm");

    const pricePerHour = 50; // ₹50 per hour

    durationInput.addEventListener("input", function () {
        let duration = parseFloat(durationInput.value);
        if (!isNaN(duration) && duration > 0) {
            let totalPrice = duration * pricePerHour;
            priceDisplay.textContent = `Total Price: ₹${totalPrice}`;
        } else {
            priceDisplay.textContent = "Total Price: ₹0";
        }
    });

    reservationForm.addEventListener("submit", function (e) {
        e.preventDefault();

        let parkingLot = document.getElementById("parkingLot").value;
        let date = document.getElementById("date").value;
        let time = document.getElementById("time").value;
        let duration = document.getElementById("duration").value;

        if (!date || !time || !duration) {
            alert("Please fill out all fields.");
            return;
        }

        alert(`🚗 Reservation Confirmed!\n\n🔹 Lot: ${parkingLot}\n📅 Date: ${date}\n🕒 Time: ${time}\n⏳ Duration: ${duration} hours`);
        reservationForm.reset();
        priceDisplay.textContent = "Total Price: ₹0";
    });
});