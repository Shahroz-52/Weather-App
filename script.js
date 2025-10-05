async function getWeather() {
  const city = document.getElementById('cityInput').value.trim();
  const apiKey = 'f9a51cdf5e3ec35dfe63f1ce821cf8e1';

  if (!city) {
    document.getElementById('weatherDisplay').innerHTML = `<p>Please enter a city name.</p>`;
    return;
  }

  const url = `http://api.weatherstack.com/current?access_key=${apiKey}&query=${city}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.success === false || !data.current) {
      document.getElementById('weatherDisplay').innerHTML = `<p>Error: ${data.error?.info || 'Invalid response from server.'}</p>`;
      return;
    }

    document.getElementById('weatherDisplay').innerHTML = `
      <h2>${data.location.name}, ${data.location.country}</h2>
      <p><strong>Temperature:</strong> ${data.current.temperature}°C</p>
      <p><strong>Weather:</strong> ${data.current.weather_descriptions[0]}</p>
      <p><strong>Humidity:</strong> ${data.current.humidity}%</p>
      <p><strong>Wind Speed:</strong> ${data.current.wind_speed} km/h</p>
      <img src="${data.current.weather_icons[0]}" alt="Weather icon">
    `;
  } catch (error) {
    document.getElementById('weatherDisplay').innerHTML = `<p>Failed to fetch weather data. Please try again later.</p>`;
    console.error('Fetch error:', error);
  }
}