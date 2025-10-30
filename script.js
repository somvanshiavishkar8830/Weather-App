
const key = "915069c13d8f43d7a39144417251710";
const input = document.querySelector("input#city");
const city = document.querySelector("p#city");
const temp = document.getElementById("temp");
const cond = document.getElementById("condition");
const wind = document.getElementById("wind");

document.querySelector("form").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!input.value) return alert("Enter city name!");
  try {
    const res = await fetch(`https://api.weatherapi.com/v1/current.json?key=${key}&q=${input.value}`);
    const d = await res.json();
    city.textContent = `${d.location.name}, ${d.location.country}`;
    temp.textContent = `Temp: ${d.current.temp_c}°C`;
    cond.textContent = `Condition: ${d.current.condition.text}`;
    wind.textContent = `Wind: ${d.current.wind_kph} kph`;
  } catch {
    city.textContent = "City not found!";
    temp.textContent = cond.textContent = wind.textContent = "";
  }
});
