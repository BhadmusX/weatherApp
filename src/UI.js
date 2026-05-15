import 'weather-icons/css/weather-icons.min.css';
import { getbackgroundimage } from './API.js';

function toCelsius(fahrenheit) {
    return Math.round(((fahrenheit - 32) * 5) / 9);
}

function formatCelsius(value) {
    return `${toCelsius(value)}°C`;
}

const current_loca = document.querySelector(".currentlocation");
const weatherdiv = document.querySelector(".weather-img");
const infosection = document.querySelector(".info-section");
const topsection = document.querySelector(".top-section");
const overview = document.querySelector(".overview");
const welcomediv = document.querySelector(".welcomediv");
const iconmap = {
    "clear-day": "wi-day-sunny",
    "clear-night": "wi-night-clear",
    "cloudy": "wi-cloudy",
    "partly-cloudy-day": "wi-day-cloudy",
    "partly-cloudy-night": "wi-night-cloudy",
    "rain": "wi-rain",
    "snow": "wi-snow",
    "wind": "wi-windy",
    "fog": "wi-fog",
    "thunder-rain": "wi-thunderstorm",
};

export async function renderweather(data){
    console.log(data);

   if(data.error){
    if (data.error === "Error: 400"){
        // topsection.innerHTML = `<p class="error">${data.error}</p>`;
        topsection.innerHTML = `<p class = "error">Enter a city </p>`;
        infosection.innerHTML = "";
        overview.innerHTML = "";
        return;
   } }

 
   
    infosection.innerHTML = "";
     topsection.innerHTML = "";
 current_loca.innerHTML = "";
 weatherdiv.innerHTML = "";
 overview.innerHTML = "";
 welcomediv.innerHTML = "";
    const text = document.createElement("h3");
    const currentLocName = document.createElement("h1");
    const temp = document.createElement("h1");
    const icondiv = document.createElement("div");
    const icontext = document.createElement("h3");
    const icon  = document.createElement("i");
    const weatherimg = document.createElement("img");

    const todays_overview = document.createElement("div");
    const today_head = document.createElement("h1");
    const today_div = document.createElement("div");

    const sunrise_div = document.createElement("div");
    const sunrise_text1 = document.createElement("h3");
    const sunrise_text2 = document.createElement("h3");

     const sunset_div = document.createElement("div");
    const sunset_text1 = document.createElement("h3");
    const sunset_text2 = document.createElement("h3");



    const humidity = document.createElement("div");
    const humid_head = document.createElement("div");
    const humidity_icon = document.createElement("i");
    const humid_text = document.createElement("div");
    const humidhead_text = document.createElement("h3")
    const humidtext_rate = document.createElement("h1");

     const wind_speed = document.createElement("div");
    const wind_head = document.createElement("div");
    const wind_icon = document.createElement("i");
    const wind_text = document.createElement("div");
    const windhead_text = document.createElement("h3");
    const windtext_rate = document.createElement("h1");


    const feels_like = document.createElement("div");
    const feel_head = document.createElement("div");
    const feels_icon = document.createElement("i");
    const feel_text = document.createElement("div");
    const feelhead_text = document.createElement("h3");
    const feeltext_rate = document.createElement("h1");



    topsection.appendChild(current_loca);
    topsection.appendChild(weatherdiv);   
     topsection.appendChild(overview);    
     current_loca.appendChild(text);
    current_loca.appendChild(currentLocName);
    current_loca.appendChild(temp);
    current_loca.appendChild(icondiv);
    icondiv.appendChild(icon);
    icondiv.appendChild(icontext);
    weatherdiv.appendChild(weatherimg);
    infosection.appendChild(humidity);
    infosection.appendChild(wind_speed);
    infosection.appendChild(feels_like);

    overview.appendChild(todays_overview);
    todays_overview.appendChild(today_head);
    todays_overview.appendChild(today_div);
    today_div.appendChild(sunrise_div);
    today_div.appendChild(sunset_div);

    sunrise_div.appendChild(sunrise_text1);
    sunrise_div.appendChild(sunrise_text2);

    sunset_div.appendChild(sunset_text1);
    sunset_div.appendChild(sunset_text2);


    humidity.appendChild(humid_head);
    humidity.appendChild(humid_text);
    humid_head.appendChild(humidhead_text);
    humid_head.appendChild(humidity_icon);
    humid_text.appendChild(humidtext_rate);
   

    wind_speed.appendChild(wind_head);
wind_speed.appendChild(wind_text);
wind_head.appendChild(windhead_text);
wind_head.appendChild(wind_icon);
wind_text.appendChild(windtext_rate);


feels_like.appendChild(feel_head);
feels_like.appendChild(feel_text);
feel_head.appendChild(feelhead_text);
feel_head.appendChild(feels_icon);
feel_text.appendChild(feeltext_rate);


    text.classList.add("text");
    currentLocName.classList.add("currentlocaname");
    text.classList.add("text");
currentLocName.classList.add("currentLocName");
temp.classList.add("temp");
icondiv.classList.add("icondiv");
icontext.classList.add("icontext");
icon.classList.add("icon");
weatherimg.classList.add("weatherimg");

todays_overview.classList.add("todays-overview");
today_head.classList.add("today-head");
today_div.classList.add("today-div");

sunrise_div.classList.add("sunrise-div");
sunrise_text1.classList.add("sunrise-text1");
sunrise_text2.classList.add("sunrise-text2");

sunset_div.classList.add("sunset-div");
sunset_text1.classList.add("sunset-text1");
sunset_text2.classList.add("sunset-text2");

humidity.classList.add("humidity");
humid_head.classList.add("humid_head");
humid_text.classList.add("humid_text");
humidhead_text.classList.add("humidhead_text");
humidtext_rate.classList.add("humidtext_rate");


wind_speed.classList.add("wind_speed");
wind_head.classList.add("wind_head");
wind_text.classList.add("wind_text");
windhead_text.classList.add("windhead_text");
windtext_rate.classList.add("windtext_rate");


feels_like.classList.add("feels_like");
feel_head.classList.add("feel_head");
feel_text.classList.add("feel_text");
feelhead_text.classList.add("feelhead_text");
feeltext_rate.classList.add("feeltext_rate");

    text.textContent = "Current Location";

    const currentlocation = data.current_location;
    const capitalizeloca = currentlocation.charAt(0).toUpperCase() + currentlocation.slice(1);
    currentLocName.textContent = capitalizeloca;
    temp.textContent = formatCelsius(data.temp);
    icon.classList.add("wi", iconmap[data.icon]);
    icontext.textContent = data.icon.replaceAll("-", " ");
    const src = await getbackgroundimage(data.conditions);

    weatherimg.src = src;

    today_head.textContent = "TODAY'S OVERVIEW";

    humidity_icon.classList.add("fa-solid", "fa-droplet");
    wind_icon.classList.add("fa-solid", "fa-wind");
    feels_icon.classList.add("fa-solid", "fa-temperature-half");


    sunrise_text1.textContent = "Sunrise";
    sunset_text1.textContent = "Sunset"
    sunrise_text2.textContent = `${data.sunrise}`
    sunset_text2.textContent = `${data.sunset}`

    
    humidhead_text.textContent = "HUMIDITY";
    humidtext_rate.textContent = `${data.humidity}%`;

    windhead_text.textContent = "WIND SPEED";
    windtext_rate.innerHTML = `${data.windspeed}<span class= "wind-span">mph</>`;
    
    feelhead_text.textContent = "FEELS LIKE";
    feeltext_rate.textContent = formatCelsius(data.feels_like);
}

export function loadingstate(boolean){
    if(boolean){
         topsection.innerHTML = `<p class = "loading">searching for city...</p>`;
        infosection.innerHTML = "";
        overview.innerHTML = "";
        return;
    } 
};
