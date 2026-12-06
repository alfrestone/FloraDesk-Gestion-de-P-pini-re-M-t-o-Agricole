// Returns a sorted copy of the plants, based on the #sort-select value
export function sort_plants(plants) {

    let sort_element_value = document.querySelector("#sort-select").value;
    let sorted_plants = [...plants];

    if (sort_element_value == "name-asc") {
        sorted_plants.sort((a, b) => a.name.localeCompare(b.name));
    }
    else if (sort_element_value == "name-desc") {
        sorted_plants.sort((a, b) => b.name.localeCompare(a.name));
    }
    else if (sort_element_value == "price-asc") {
        sorted_plants.sort((a, b) => a.price - b.price);
    }
    else if (sort_element_value == "price-desc") {
        sorted_plants.sort((a, b) => b.price - a.price);
    }
    else if (sort_element_value == "quantity-asc") {
        sorted_plants.sort((a, b) => a.quantity - b.quantity);
    }
    else if (sort_element_value == "quantity-desc") {
        sorted_plants.sort((a, b) => b.quantity - a.quantity);
    }

    return sorted_plants;
}