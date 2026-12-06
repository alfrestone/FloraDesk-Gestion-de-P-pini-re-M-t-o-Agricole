import { get_farming_tip } from "./weatherTips.js";


// Showing the weather state based on the conditions
export function weather_state(type_state, error_message = "") {
    let loader = document.querySelector("#weather-loader");
    let error = document.querySelector("#weather-error");
    let content = document.querySelector("#weather-content");
    let error_text = document.querySelector("#weather-error-message");


    loader.classList.add("hidden");
    error.classList.add("hidden");
    content.classList.add("hidden");

    if (type_state === "loading") {
        loader.classList.remove("hidden");
    }
    else if (type_state === "error") {
        error.classList.remove("hidden");
        error_text.textContent = error_message;
    }
    else if (type_state === "success") {
        content.classList.remove("hidden");
    }
}


// takes the API answer and show the result in the page
export function display_weather(city_name, weather_data) {

    let now = weather_data.current;
    let today = weather_data.daily;

    let temperature = Math.round(now.temperature_2m);
    let wind = now.wind_speed_10m;
    let rain_now = now.precipitation;

    // [0] is today possible weather
    let rain_chance = today.precipitation_probability_max[0];

    document.querySelector("#weather-temp").textContent = `${temperature}°C`;
    document.querySelector("#weather-city").textContent = `📍 ${city_name}`;
    document.querySelector("#weather-details").textContent = `Vent : ${wind} km/h • Pluie : ${rain_now} mm`;
    document.querySelector("#weather-advice").textContent = get_farming_tip(now.temperature_2m, rain_chance, rain_now);

    weather_state("success");
}