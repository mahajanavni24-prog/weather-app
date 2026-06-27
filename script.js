const apiKey = "ed467b1b71c1c32da885956b50c057af"

const searchBtn = document.getElementById("search-btn")
const cityInput = document.getElementById("city-input")
const weatherContainer = document.getElementById("weather-container")
const errorContainer = document.getElementById("error-container")

// Hide weather and error at start
weatherContainer.style.display = "none"
errorContainer.style.display = "none"

searchBtn.addEventListener("click", function() {
  getWeather()
})

cityInput.addEventListener("keypress", function(event) {
  if(event.key === "Enter") {
    getWeather()
  }
})

async function getWeather() {
  let city = cityInput.value

  if(city === "") {
    alert("Please enter a city name!")
    return
  }

  try {
    let response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    
    let data = await response.json()

    if(data.cod === "404") {
      errorContainer.style.display = "block"
      weatherContainer.style.display = "none"
      document.getElementById("error-message").innerHTML = "City not found! Please try again."
      return
    }

    // Show weather data
    weatherContainer.style.display = "block"
    errorContainer.style.display = "none"

    document.getElementById("city-name").innerHTML = data.name + ", " + data.sys.country
    document.getElementById("temperature").innerHTML = "Temperature: " + data.main.temp + "°C"
    document.getElementById("description").innerHTML = "Weather: " + data.weather[0].description
    document.getElementById("humidity").innerHTML = "Humidity: " + data.main.humidity + "%"
    document.getElementById("wind-speed").innerHTML = "Wind Speed: " + data.wind.speed + " km/h"

  } catch(error) {
    errorContainer.style.display = "block"
    weatherContainer.style.display = "none"
    document.getElementById("error-message").innerHTML = "Something went wrong! Please try again."
  }
}