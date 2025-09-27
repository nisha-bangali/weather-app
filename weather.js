
const apiKey = '86835c2d700e08110ac959c5bc7d8a30';
const searchInput = document.querySelector('input')
const searchBtn = document.querySelector('button')
const weatherIcon = document.querySelector('.weather-icon')
async function fetchWeatherData(city) {
   const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    if(response.status == 404){
      document.querySelector('.error').style.display = "block"
      document.querySelector('.weather').style.display = "none"
    }else{
      const data = await response.json();
    document.querySelector('.city').innerHTML = data.name
    document.querySelector('.temp').innerHTML = Math.round(data.main.temp) + "°C"
    document.querySelector('.humidity').innerHTML = data.main.humidity + '%'
    document.querySelector('.wind').innerHTML = data.wind.speed + " km/h"
    
    if(data.weather[0].main === 'Clouds'){
      weatherIcon.src = "../images/cloud.png"
    }else if(data.weather[0].main === 'Rain'){
      weatherIcon.src = "../images/rain.png"
    }else if(data.weather[0].main === 'Clear'){
      weatherIcon.src = "../images/clear.png"
    }else if(data.weather[0].main === 'Drizzle'){
      weatherIcon.src = "../images/drizzle.png"
    }else if(data.weather[0].main === 'Mist'){
      weatherIcon.src = "../images/mist.png"
    }


    document.querySelector('.weather').style.display = "block"
    document.querySelector('.error').style.display = "none"
    }
    

  } catch (error) {
    console.error('Failed to fetch weather data:', error.message);
  }
}


searchBtn.addEventListener('click',()=>{
  if(!searchInput.value) return;
  fetchWeatherData(searchInput.value);

})



//https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent" \
//  -H "x-goog-api-key: $GEMINI_API_KEY


// apikey = AIzaSyDxdHyMH31frpIFaWZ6x_7xLwVg4HqzKH4