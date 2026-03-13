async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const apiKey = "2d21060deef16f573b57d9500a2b7ea4";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  if (!city) {
    document.getElementById("result").innerHTML = "Please enter a city!";
    return;
  }

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod !== 200) {
      document.getElementById("result").innerHTML = "City not found!";
      return;
    }

    const icon = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    document.getElementById("result").innerHTML = `
      <img src="${icon}" alt="weather icon"/>
      <h2>${data.name}, ${data.sys.country}</h2>
      <p>🌡️ Temp: ${data.main.temp}°C</p>
      <p>💧 Humidity: ${data.main.humidity}%</p>
      <p>💨 Wind: ${data.wind.speed} m/s</p>
      <p>☁️ ${data.weather[0].description}</p>
    `;  
  } catch (error) {
    document.getElementById("result").innerHTML = "Something went wrong!";
  }
}