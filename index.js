let searchBtn = document.getElementById("searchBtn");
let cityName = document.getElementById("cityName");
let temperature = document.getElementById("temperature");
let desc = document.getElementById("description");
let icon = document.getElementById("weatherIcon");
let country = document.getElementById("country");
let date = document.getElementById("date");
let cityInput;
async function fetchData() {
    try {
        cityInput = document.getElementById("cityInput").value.toLowerCase();
        if (cityInput === "") {
            alert("Please enter a city name");
            return;
        }
        let url = `https://api.openweathermap.org/data/2.5/weather?q=${cityInput}&appid=903b9cfc213fc2a3d98a28067d20323b&units=metric`;

        let response = await fetch(url);
        let data = await response.json();
        if (data.cod == "404") {
            cityName.textContent = "City not found";
            temperature.textContent = "";
            desc.textContent = "";
            icon.style.display = "none";
            country.style.display = "none";
            return;
        }
        cityName.textContent = data.name + " , " + data.sys.country;
        date.textContent = new Date().toLocaleTimeString();
        date.style.display = "block";
        temperature.textContent = data.main.temp + "°C";

        desc.textContent = data.weather[0].description;
        icon.src = `https://openweathermap.org/img/w/${data.weather[0].icon}.png`;
        cityName.classList.remove("fade-in");
        temperature.classList.remove("fade-in");
        desc.classList.remove("fade-in");
        icon.classList.remove("fade-in");

        void cityName.offsetWidth;
        cityName.classList.add("fade-in");
        temperature.classList.add("fade-in");
        desc.classList.add("fade-in");
        icon.classList.add("fade-in");
        let body = document.body;
        body.style.transition = "background-color 0.5s ease";


    } catch (error) {
        cityName.textContent = "no internet connection";
        temperature.textContent = "";
        desc.textContent = "";
        icon.style.display = "none";
        setTimeout(() => {
            cityInput.value = "";

        }, 1000);

    }
}
searchBtn.addEventListener("click", fetchData);