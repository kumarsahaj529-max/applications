const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const result = document.getElementById("result");
const convertBtn = document.getElementById("convertBtn");

const currencies = [
  "USD", "INR", "EUR", "GBP", "JPY",
  "AUD", "CAD", "CHF", "CNY", "NZD"
];

// Populate dropdowns
currencies.forEach(currency => {
  fromCurrency.innerHTML += `<option value="${currency}">${currency}</option>`;
  toCurrency.innerHTML += `<option value="${currency}">${currency}</option>`;
});

// Default selections
fromCurrency.value = "USD";
toCurrency.value = "INR";

convertBtn.addEventListener("click", convertCurrency);

function convertCurrency() {
  const amount = document.getElementById("amount").value;
  const from = fromCurrency.value;
  const to = toCurrency.value;

  if (amount === "" || amount <= 0) {
    result.innerText = "Please enter a valid amount";
    return;
  }

  fetch(`https://open.er-api.com/v6/latest/${from}`)
    .then(response => response.json())
    .then(data => {
      const rate = data.rates[to];
      const converted = (amount * rate).toFixed(2);
      result.innerText = `${amount} ${from} = ${converted} ${to}`;
    })
    .catch(() => {
      result.innerText = "Error fetching exchange rate";
    });
}
