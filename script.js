function calculateAge() {

  let d_o_b = document.getElementById("d_o_b").value;

  if (d_o_b === "") {
    document.getElementById("result").innerHTML =
      "⚠ Please select your birth date";
    return;
  }

  let birthDate = new Date(d_o_b);
  let today = new Date();

  let years = today.getFullYear() - birthDate.getFullYear();
  let months = today.getMonth() - birthDate.getMonth();
  let days = today.getDate() - birthDate.getDate();

  // Adjust Days
  if (days < 0) {

    months--;

    let previousMonth = new Date(
      today.getFullYear(),
      today.getMonth(),
      0
    ).getDate();

    days += previousMonth;
  }

  // Adjust Months
  if (months < 0) {
    years--;
    months += 12;
  }

  document.getElementById("result").innerHTML =
    `🎉 Your Age is ${years} Years, ${months} Months, and ${days} Days`;

}

// Keypad Function
function setYear(year) {

  let dobInput = document.getElementById("d_o_b");

  dobInput.value = `${year}-01-01`;

}