import { get_plants } from "./api.js";

// Checking if the data is already in the localStorage or fetching a new from the locally stored data
export let data = null;
let saved_localStorage_data = localStorage.getItem("floradesk_plants");

if(saved_localStorage_data !== null) {
    data = JSON.parse(saved_localStorage_data);
} else {
    data = await get_plants();
}

// DashBoard Data being calculated to be sent to the function dom
export function kpi_data() {
    
let total_reference = data.plants.length;
let total_quentity = data.plants.reduce((acc, num) => acc + num.quantity, 0);
let total_value = data.plants.reduce((acc, num) => acc + (num.quantity * num.price), 0);
let critical_stock = data.plants.filter(element => element.quantity <= 5);
    const holder_value = {
        total_ref : total_reference,
        total_quen : total_quentity ,
        total_val : total_value,
        total_criti : critical_stock 
    }
    return holder_value
}

export function flora_desk_plants_localStorage() {
    localStorage.setItem("floradesk_plants", JSON.stringify(data));
}