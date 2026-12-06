import { weather_state, display_weather } from "./weatherUI.js";
import { get_weather_data } from "../core/api.js";
import { cities } from "../../data/moroccan_cities.js";


// Finds the city, asks the API for its weather, then shows it on the page
export async function load_weather(city_name) {
    let city = cities.find(item =>
        item.city.toLowerCase() === city_name.trim().toLowerCase()
    );

    if (!city) {
        weather_state("error", "Ville marocaine introuvable.");
        return;
    }

    weather_state("loading");

    let weather_data = await get_weather_data(city.lat, city.long);

    if (!weather_data) {
        weather_state("error", "Impossible de récupérer la météo.");
        return;
    }

    display_weather(city.city, weather_data);
}

// Fills the city suggestions list (datalist) in the search box
export function fill_cities_datalist() {
    let datalist = document.querySelector("#cities-list");
    datalist.textContent = "";
    
    let data_ui_container = document.createDocumentFragment();
    cities.forEach(item => {
        let option = document.createElement("option");
        option.value = item.city;
        data_ui_container.append(option);
    });
    datalist.append(data_ui_container);
}