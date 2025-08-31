const weatherForm = document.querySelector(".weatherForm");
const cityInput = document.querySelector(".cityInput");
const card = document.querySelector(".card");
const apiKey = "514152b366daeb29efdc516314123b4d"; // مفتاحك

weatherForm.addEventListener("submit", async e => {
  e.preventDefault();
  const city = cityInput.value.trim();
  if (!city) return displayError("Please enter a city!");

  try {
    const weatherData = await getWeatherData(city);
    displayWeatherInfo(weatherData);
  } catch (error) {
    displayError(error.message);
  }
});

async function getWeatherData(city) {
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
  const response = await fetch(apiUrl);
  if (!response.ok) throw new Error("City not found");
  const data = await response.json();
  return data;
}

function displayWeatherInfo(data) {
  card.style.display = "block";

  const tempClass = data.main.temp > 25 ? "hot" : "cold"; // حرارة ولا برودة

  card.innerHTML = `
    <h1 class="cityDisplay">${data.name}</h1>
    <p class="tempDisplay ${tempClass}">${Math.round(data.main.temp)}°C</p>
    <p class="humidityDisplay">Humidity: ${data.main.humidity}%</p>
    <p class="descDisplay">${capitalize(data.weather[0].description)}</p>
    <div class="weatherEmoji">${getWeatherEmoji(data.weather[0].main)}</div>
  `;
}

function getWeatherEmoji(weather) {
  switch (weather) {
    case "Clear": return "☀️";
    case "Clouds": return "☁️";
    case "Rain": return "🌧️";
    case "Snow": return "❄️";
    case "Thunderstorm": return "⛈️";
    case "Drizzle": return "🌦️";
    default: return "🌫️";
  }
}

function displayError(message) {
  card.style.display = "block";
  card.innerHTML = `<p class="errorDisplay">${message}</p>`;
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
