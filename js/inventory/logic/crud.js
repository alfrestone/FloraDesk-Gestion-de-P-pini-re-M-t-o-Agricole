import { data, flora_desk_plants_localStorage } from "../../core/state.js";

// Reads the form, creates a new plant and adds it to the data and saves it in the localStorage
export function add_plants_array() {
    let form_values = document.querySelector("#plant-form");
    let formData = new FormData(form_values);
    let object_val = {
        id: crypto.randomUUID(),
        name: formData.get("name"),
        category: formData.get("category"),
        exposition: formData.get("exposition"),
        quantity: Number(formData.get("quantity")),
        price: Number(formData.get("price")),
        image: formData.get("image"),
    }

    data.plants.push(object_val);
    flora_desk_plants_localStorage();
}

// Finds the element based on the iteration of creation and find it in the data.plants to update it
export function edit_plant_array(plant_id) {
    let form_values = document.querySelector("#plant-form");

    let target_plant = data.plants.find(item => item.id == plant_id);
    if (!target_plant) {
        return false;
    }

    target_plant.category = form_values["category"].value;
    target_plant.quantity = Number(form_values["quantity"].value);
    target_plant.price = Number(form_values["price"].value);

    flora_desk_plants_localStorage();
    return true;
}

// Removes one plant from the data by its id and saves in LocalStorage
export function delete_element_array(plant_id) {
    data.plants = data.plants.filter(item => item.id != plant_id);
    flora_desk_plants_localStorage();
}