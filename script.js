const apiKey = "72f3e1bd5284d4c6eb8af68dbfa9d771";

const cityInput = document.getElementById("city");
const searchBtn = document.getElementById("search-btn");
const weatherDiv = document.getElementById("weather");

searchBtn.addEventListener("click", async () => {

    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);

        const data = await response.json();

        if (data.cod != 200) {
            weatherDiv.innerHTML = `<p>❌ City not found.</p>`;
            return;
        }

        weatherDiv.innerHTML = `
            <h2>${data.name}</h2>

            <p>🌡 Temperature: ${data.main.temp} °C</p>

            <p>☁ Weather: ${data.weather[0].main}</p>

            <p>💧 Humidity: ${data.main.humidity}%</p>

            <p>🌬 Wind Speed: ${data.wind.speed} m/s</p>
        `;

    } catch (error) {

        weatherDiv.innerHTML = `<p>⚠️ Something went wrong.</p>`;

    }

});