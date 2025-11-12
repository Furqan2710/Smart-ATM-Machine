document.getElementById("withdrawBtn").addEventListener("click", dispense);

function dispense() {
  const amount = parseInt(document.getElementById("amount").value);
  const result = document.getElementById("result");
  result.innerHTML = ""; // clear previous output

  const denominations = [5000, 1000, 500, 100, 50, 20, 10];
  const notes = {};

  if (isNaN(amount) || amount <= 0) {
    result.innerHTML = '<p class="error">Please enter a valid amount!</p>';
    return;
  }

  if (amount % 10 !== 0) {
    result.innerHTML =
      '<p class="error">Cannot dispense the exact amount with available denominations.</p>';
    return;
  }

  let reserve = 400;
  if (amount < 5000) reserve = 200;
  if (amount < 1000) reserve = 100;
  if (amount < 500) reserve = 50;

  let mainAmount = amount - reserve;

  // step 1: use large notes first
  for (let i = 0; i < denominations.length; i++) {
    const d = denominations[i];
    notes[d] = Math.floor(mainAmount / d);
    mainAmount = mainAmount % d;
  }

  // step 2: fill rest with small notes
  let remaining = mainAmount + reserve;
  for (let i = denominations.length - 1; i >= 0; i--) {
    const d = denominations[i];
    const count = Math.floor(remaining / d);
    notes[d] += count;
    remaining = remaining % d;
  }

  // step 3: show output
  let totalNotes = 0;
  let output = "<strong>Dispensed Notes:</strong><br>";
  denominations.forEach((d) => {
    output += `${d}: ${notes[d]}<br>`;
    totalNotes += notes[d];
  });
  output += `<hr><strong>Total notes:</strong> ${totalNotes}`;
  result.innerHTML = output;
}
