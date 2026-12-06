// Keeps only the plants whose name or scientific name contains the search text
export function search_plant_name(plants) {
    let search_input_element = document.querySelector("#search-input");
    let search_input_value = search_input_element.value.toLowerCase().trim();

    if (search_input_value == "") {
        return plants;
    }

    return plants.filter(function (plant) {
        let name_plant = "";
        if (plant.name) {
            name_plant = plant.name.toLowerCase();
        }

        let scientific_name = "";
        if (plant.scientificName) {
            scientific_name = plant.scientificName.toLowerCase();
        }

        return name_plant.includes(search_input_value) || scientific_name.includes(search_input_value);
    });
}

// Keeps only the plants of the category chosen in #filter-category
export function filter_by_category(plants) {
    let category_element_value = document.querySelector("#filter-category").value;

    if (category_element_value == "") {
        return plants;
    }

    return plants.filter(element => element.category == category_element_value);
}