const billInput = document.getElementById("bill");
const tipInput = document.getElementById("tip");
const peopleInput = document.getElementById("people");

const tipAmount = document.getElementById("tipAmount");
const totalBill = document.getElementById("totalBill");
const perPerson = document.getElementById("perPerson");

const resetBtn = document.getElementById("resetBtn");

// Calculate values
function calculateTip() {

    const bill = Number(billInput.value) || 0;
    const tip = Number(tipInput.value) || 0;
    const people = Number(peopleInput.value) || 1;

    const tipValue = bill * tip / 100;
    const total = bill + tipValue;
    const split = total / people;

    tipAmount.textContent = `$${tipValue.toFixed(2)}`;
    totalBill.textContent = `$${total.toFixed(2)}`;
    perPerson.textContent = `$${split.toFixed(2)}`;
}

// Update while typing
billInput.addEventListener("input", calculateTip);
tipInput.addEventListener("input", calculateTip);
peopleInput.addEventListener("input", calculateTip);

// Reset calculator
resetBtn.addEventListener("click", () => {

    billInput.value = "";
    tipInput.value = 15;
    peopleInput.value = 1;

    calculateTip();

});

// Show default values when page opens
calculateTip();