// Fetching json data locally
export async function get_plants() {
    try {
        let resp = await fetch('./data/plants.json')
        if (!resp.ok) {
            throw new Error("There is an error!");
        }
        return resp.json()
    }
    catch (error) {
        console.error("error : ", error);
    }
}

// Fetching related data for the choosen city
export async function get_weather_data(lat, long) {
    let url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&current=temperature_2m,wind_speed_10m,precipitation&daily=precipitation_probability_max,temperature_2m_max&timezone=auto&forecast_days=1`;

    try {
        let response = await axios.get(url);
        return response.data;
    } catch (error) {
        console.error("Erreur API météo :", error);
        return false;
    }
}
