const apiKey = "385c7233be6598cb7975e67258fa0559";
async function getWeather() {

    const city = document.getElementById("city").value;

    const apiKey = "385c7233be6598cb7975e67258fa0559";

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);

        const data = await response.json();

        document.getElementById("weatherResult").innerHTML = `
            <h2>${data.name}</h2>
            <p>Temperature: ${data.main.temp} °C</p>
            <p>Weather: ${data.weather[0].description}</p>
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Wind Speed: ${data.wind.speed} m/s</p>
            <p>Country: ${data.sys.country}</p>
        `;

    }
    catch(error){

        document.getElementById("weatherResult").innerHTML =
        "Unable to fetch weather data";

    }
}