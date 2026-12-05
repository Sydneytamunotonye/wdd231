const apiKey = "YOUR_OPENWEATHERMAP_API_KEY";
const lat = 4.8156;
const lon = 7.0498;

const weatherURL = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;
const forecastURL = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;

function getTime(seconds) {
  const date = new Date(seconds * 1000);
  return date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}

function getDay(text) {
  const date = new Date(text);
  return date.toLocaleDateString("en-US", { weekday: "long" });
}

function displayWeather(box, data) {
  const icon = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  const desc = data.weather[0].description;

  box.innerHTML = `
    <div class="weather-now">
      <img src="${icon}" alt="${desc}" width="100" height="100">
      <p class="temp">${Math.round(data.main.temp)}°C</p>
    </div>
    <ul class="weather-details">
      <li class="weather-desc">${desc}</li>
      <li><span class="label">High:</span> ${Math.round(data.main.temp_max)}°C</li>
      <li><span class="label">Low:</span> ${Math.round(data.main.temp_min)}°C</li>
      <li><span class="label">Humidity:</span> ${data.main.humidity}%</li>
      <li><span class="label">Sunrise:</span> ${getTime(data.sys.sunrise)}</li>
      <li><span class="label">Sunset:</span> ${getTime(data.sys.sunset)}</li>
    </ul>`;
}

function displayForecast(box, data) {
  const days = data.list.filter((item) => item.dt_txt.includes("12:00:00")).slice(0, 3);

  let html = `<ul class="forecast-list">`;
  days.forEach((day) => {
    html += `
      <li>
        <span class="day">${getDay(day.dt_txt)}</span>
        <span><strong>${Math.round(day.main.temp)}°C</strong></span>
        <span>${day.weather[0].description}</span>
      </li>`;
  });
  html += `</ul>`;

  box.innerHTML = html;
}

export async function showWeather(weatherBox, forecastBox) {
  if (apiKey === "YOUR_OPENWEATHERMAP_API_KEY") {
    weatherBox.innerHTML = `<p class="status">Weather is not available yet.</p>`;
    forecastBox.innerHTML = `<p class="status">Forecast is not available yet.</p>`;
    return;
  }

  try {
    const response = await fetch(weatherURL);
    const data = await response.json();
    displayWeather(weatherBox, data);

    const response2 = await fetch(forecastURL);
    const data2 = await response2.json();
    displayForecast(forecastBox, data2);
  } catch (error) {
    weatherBox.innerHTML = `<p class="status">The weather could not be loaded.</p>`;
    forecastBox.innerHTML = "";
    console.log(error);
  }
}
