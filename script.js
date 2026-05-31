const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherResult = document.getElementById("weatherResult");

const API_KEY = "4d71b6b2835ecadaaf057478467b857e";

searchBtn.addEventListener("click", getWeather);

async function getWeather(){

    const city = cityInput.value.trim();

    if(!city){

        weatherResult.innerHTML =
        "<p>Please enter a city name.</p>";

        return;
    }

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    try{

        weatherResult.innerHTML =
        "<p>Loading weather data...</p>";

        const response = await fetch(url);

        if(!response.ok){

            throw new Error("City not found");
        }

        const data = await response.json();

        displayWeather(data);

    }

    catch(error){

        weatherResult.innerHTML =
        `<p>Error: ${error.message}</p>`;
    }
}

function displayWeather(data){

    weatherResult.innerHTML = `

        <h2>${data.name}</h2>

        <p>
            Temperature:
            ${data.main.temp} °C
        </p>

        <p>
            Humidity:
            ${data.main.humidity} %
        </p>

        <p>
            Wind Speed:
            ${data.wind.speed} m/s
        </p>

        <p>
            Weather:
            ${data.weather[0].description}
        </p>
    `;
}