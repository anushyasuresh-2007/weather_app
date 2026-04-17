const API_KEY ="8034297b6f9edef002f9a79680ae22ac"; // 🔑 Replace this!

async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const resultDiv = document.getElementById("weatherResult");
  const errorDiv = document.getElementById("error");

  // Hide previous results
  resultDiv.classList.add("hidden");
  errorDiv.classList.add("hidden");

  if (!city) return;

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod !== 200) {
      errorDiv.classList.remove("hidden");
      return;
    }

    // Fill in the data
    document.getElementById("cityName").textContent = data.name;
    document.getElementById("country").textContent = data.sys.country;
    document.getElementById("temperature").textContent = `${Math.round(data.main.temp)}°C`;
    document.getElementById("description").textContent = data.weather[0].description;
    document.getElementById("humidity").textContent = `${data.main.humidity}%`;
    document.getElementById("windSpeed").textContent = `${data.wind.speed} m/s`;
    document.getElementById("visibility").textContent = `${(data.visibility / 1000).toFixed(1)} km`;

    const iconCode = data.weather[0].icon;
    document.getElementById("weatherIcon").src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    resultDiv.classList.remove("hidden");

  } catch (error) {
    errorDiv.classList.remove("hidden");
  }
}

// Allow pressing Enter to search
document.getElementById("cityInput").addEventListener("keypress", function(e) {
  if (e.key === "Enter") getWeather();
});