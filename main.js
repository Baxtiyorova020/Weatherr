const apiKey = "fff637a68db4f5ff763af0b93b877c63"; // API kalitingiz

const searchBtn = document.getElementById('search-btn');
const cityInput = document.getElementById('city-input');

const cityName = document.getElementById('city-name');
const dateElement = document.getElementById('date');
const temperature = document.getElementById('temperature');
const description = document.getElementById('description');
const weatherIcon = document.getElementById('weather-icon');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('wind-speed');

// Sanani shakllantirish
function formatDate() {
  const options = { weekday: 'long', month: 'long', day: 'numeric' };
  const today = new Date();
  return today.toLocaleDateString('uz-UZ', options);
}

// Ob-havo ma'lumotlarini API'dan olish (async kichik harfda bo'lishi shart)
async function getWeather(city) {
  if (!city) return;
  
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&lang=uz&appid=${apiKey}`;

  try {
    const response = await fetch(url);
    
    // Agar API kalit yangi bo'lsa yoki shahar topilmasa
    if (!response.ok) {
      if (response.status === 401) {
        throw new Error("API kalitingiz hali faollashmagan (1-2 soat kutish kerak) yoki xato.");
      } else {
        throw new Error("Shahar topilmadi");
      }
    }

    const data = await response.json();

    cityName.textContent = `${data.name}, ${data.sys.country}`;
    dateElement.textContent = formatDate();
    temperature.textContent = `${Math.round(data.main.temp)}°C`;
    description.textContent = data.weather[0].description;
    humidity.textContent = `${data.main.humidity}%`;
    windSpeed.textContent = `${data.wind.speed} m/s`;
    
    const iconCode = data.weather[0].icon;
    weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

  } catch (error) {
    alert(error.message);
  }
}

// Qidiruv tugmasi bosilganda
searchBtn.addEventListener('click', () => {
  getWeather(cityInput.value.trim());
});

// Enter tugmasi bosilganda
cityInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    getWeather(cityInput.value.trim());
  }
});