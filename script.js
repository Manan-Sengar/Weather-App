const button = document.getElementById("searchButton");
const result = document.getElementById("weatherResult");
const cityInput = document.getElementById("city");

button.addEventListener("click", getWeather);

cityInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        getWeather();
    }
});

async function getWeather() {
    const city = cityInput.value.trim();

    if (!city) {
        result.innerHTML = "Please enter a city.";
        return;
    }

    try {
        result.innerHTML = "Fetching Weather Data...";

        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=583960bc01554afd2987625394eb6f9f&units=metric`);
        const data = await response.json();

        console.log(data);

        if (data.cod !== 200) {
            result.innerHTML = "City not found.";
            return;
        }

        localStorage.setItem("city", city);

        const icon = data.weather[0].icon;

        result.innerHTML = `
            <h2>${data.name}, ${data.sys.country}</h2>
            <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="weather icon">
            <p>Temperature: ${data.main.temp}°C</p>
            <p>Feels like: ${data.main.feels_like}°C</p>
            <p>Weather: ${data.weather[0].main}</p>
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Wind Speed: ${data.wind.speed} m/s</p>
        `;
    } catch (error) {
        result.innerHTML = "Error fetching weather data.";
    }
}

const savedCity = localStorage.getItem("city");

if (savedCity) {
    cityInput.value = savedCity;
    getWeather();
}