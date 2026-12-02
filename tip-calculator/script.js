const billInput = document.getElementById("bill");
const peopleInput = document.getElementById("people");
const customInput = document.getElementById("custom");
const tipButtons = document.querySelectorAll(".tip-btn");
const tipOut = document.getElementById("tip-amount");
const totalOut = document.getElementById("total-amount");
const resetBtn = document.getElementById("reset");
const errorMsg = document.getElementById("error");
const peopleField = document.getElementById("people-field");

let tipPercent = 0;

function calculate() {
  const bill = parseFloat(billInput.value) || 0;
  const people = parseInt(peopleInput.value, 10) || 0;

  // "Can't be zero" only once the user has typed something in the field
  const peopleInvalid = peopleInput.value !== "" && people < 1;
  errorMsg.hidden = !peopleInvalid;
  peopleField.classList.toggle("invalid", peopleInvalid);

  if (bill > 0 && people >= 1) {
    const tipPerPerson = (bill * tipPercent) / 100 / people;
    const totalPerPerson = bill / people + tipPerPerson;
    tipOut.textContent = "$" + tipPerPerson.toFixed(2);
    totalOut.textContent = "$" + totalPerPerson.toFixed(2);
  } else {
    tipOut.textContent = "$0.00";
    totalOut.textContent = "$0.00";
  }

  resetBtn.disabled = !(billInput.value || peopleInput.value || customInput.value || tipPercent);
}

tipButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tipPercent = Number(btn.dataset.tip);
    customInput.value = "";
    tipButtons.forEach((b) => b.classList.toggle("active", b === btn));
    calculate();
  });
});

customInput.addEventListener("input", () => {
  tipPercent = parseFloat(customInput.value) || 0;
  tipButtons.forEach((b) => b.classList.remove("active"));
  calculate();
});

billInput.addEventListener("input", calculate);
peopleInput.addEventListener("input", calculate);

resetBtn.addEventListener("click", () => {
  billInput.value = "";
  peopleInput.value = "";
  customInput.value = "";
  tipPercent = 0;
  tipButtons.forEach((b) => b.classList.remove("active"));
  calculate();
});

calculate();
