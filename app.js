const apiKey = "98f3c8e88e16d9b37ad8ad3d403d597b&units=imperial";
const baseURL = "https://api.openweathermap.org/data/2.5/weather?zip=";

const zipInput = document.getElementById("zip");
const feelingsInput = document.getElementById("feelings");
const generateBtn = document.getElementById("generate");
const entriesList = document.getElementById("entries");

generateBtn.addEventListener("click", async () => {
  const zip = zipInput.value;
  const feel = feelingsInput.value;

  const weatherRes = await fetch(`${baseURL}${zip}&appid=${apiKey}`);
  const weatherData = await weatherRes.json();

  const entry = {
    temp: Math.round(weatherData.main.temp),
    date: new Date().toLocaleDateString(),
    feel,
  };

  await fetch("/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(entry),
  });

  loadEntries();
});

async function loadEntries() {
  const res = await fetch("/all");
  const data = await res.json();

  if (data.length > 0) {
    entriesList.style.display = "block";
  } else {
    entriesList.style.display = "none";
  }

  entriesList.innerHTML = "";
  data.forEach((entry) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${entry.date}</strong> - ${entry.temp}°F - ${entry.feel}
      <button onclick="editEntry(${entry.id})">PUT</button>
      <button onclick="patchEntry(${entry.id})">PATCH</button>
      <button onclick="deleteEntry(${entry.id})">DELETE</button>
    `;
    entriesList.appendChild(li);
  });
}


async function editEntry(id) {
  const newFeel = prompt("New feeling:");
  const newTemp = Number(prompt("New temperature:"));
  const newDate = prompt("New date (MM/DD/YYYY):");

  await fetch(`/update/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ feel: newFeel, temp: newTemp, date: newDate }),
  });

  loadEntries();
}

async function patchEntry(id) {
  const newFeel = prompt("New feeling:");
  await fetch(`/patch/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ feel: newFeel }),
  });

  loadEntries();
}

async function deleteEntry(id) {
  await fetch(`/delete/${id}`, {
    method: "DELETE",
  });

  loadEntries();
}

loadEntries();
