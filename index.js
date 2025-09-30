let student = {};

function saveProfile() {
  let name = document.getElementById("name").value.trim();
  let birthYear = parseInt(document.getElementById("birthYear").value);
  let city = document.getElementById("city").value.trim();

  if (!name || !birthYear || !city) {
    alert("Fill all fields!");
    return;
  }

  let currentYear = new Date().getFullYear();
  let age = currentYear - birthYear;
  let eligible = age <= 18 ? "Eligible (18+)" : "Not Eligible";

  student = { name, birthYear, city, age, eligible };

  document.getElementById("profileResult").innerText =
    "Hi " + name + " from " + city;
  document.getElementById("ageResult").innerText =
    "Age: " + age + " -----> " + " not eligible";

  document.getElementById("jsonOutput").innerText =
    JSON.stringify(student, null, 2);

  showGreeting();
}

function showGreeting() {
  let hour = new Date().getHours();
  let msg;
  if (hour < 12) msg = "Good Morning";
  else if (hour < 18) msg = "Good Afternoon";
  else msg = "Good Evening";

  document.getElementById("greeting").innerText = msg;
}

function calculate(op) {
  let n1 = parseFloat(document.getElementById("num1").value);
  let n2 = parseFloat(document.getElementById("num2").value);

  if (isNaN(n1) || isNaN(n2)) {
    alert("Enter numbers only!");
    return;
  }

  let result;
  if (op === "+") result = n1 + n2;
  else if (op === "-") result = n1 - n2;
  else if (op === "*") result = n1 * n2;
  else if (op === "/") result = n2 !== 0 ? n1 / n2 : "--";

  document.getElementById("calcResult").innerText = "Result: " + result;
}

function showQuote() {
  let quotes = [
    "Believe in yourself!",
    "Hard work beats talent",
    "Never give up",
    "love what you do, do what you love"
  ];
  let random = quotes[Math.floor(Math.random() * quotes.length)];
  document.getElementById("quote").innerText = random;
}