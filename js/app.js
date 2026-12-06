import { page_pagination } from "./inventory/list/ui.js";
import { add_plants_array, edit_plant_array } from "./inventory/logic/crud.js";
import { show_toast } from "./shared/alerts.js";
import { form_validator, clear_validation_errors } from "./inventory/form/validators.js";
import { data } from "./core/state.js";
import { update_mini_dashboard } from "./inventory/list/dashboard.js";
import { page_state } from "./inventory/list/pageState.js";
import { load_weather, fill_cities_datalist } from "./weather/weather.js";
import { open_add_modal } from "./inventory/form/modal.js";


page_state("loading");
setTimeout(function () {
    if (data.plants.length == 0) {
        page_state("empty");
        return
    } else {
        page_state("finished");
        update_mini_dashboard();
        page_pagination();
    }
}, 600)



document.getElementById("open-add-modal-btn").addEventListener("click", function () {
    open_add_modal();
})
document.getElementById("close-plant-modal-btn").addEventListener("click", function () {
    let add_element_modal = document.getElementById("plant-modal");
    add_element_modal.close();
})
document.getElementById("cancel-plant-modal-btn").addEventListener("click", function () {
    let add_element_modal = document.getElementById("plant-modal");
    add_element_modal.close();
})


document.querySelector("#plant-form").addEventListener('submit', function (event) {
    event.preventDefault();

    let form_values = document.querySelector("#plant-form");
    let plant_id = form_values['id-plant'].value

    if (!form_validator()) {
        return;
    }

    if (plant_id == "") {
        add_plants_array();

        document.getElementById("plant-modal").close();
        clear_validation_errors();
        update_mini_dashboard();
        page_pagination();
        show_toast("La sauvegarde a été effectuée avec succès");
        return;
    }

    let plant_found = edit_plant_array(plant_id);
    if (plant_found == false) {
        show_toast("Il n'y a pas de carte à modifier." , "error")
        return;
    }

    document.getElementById("plant-modal").close();
    update_mini_dashboard();
    page_pagination();
    show_toast("l'article a été modifié avec succès");
})


document.querySelector("#filter-category").addEventListener("change", function () {
    page_pagination();
});


document.querySelector("#search-input").addEventListener("input", function () {
    page_pagination();
})
document.querySelector("#sort-select").addEventListener("change", function () {
    page_pagination();
})


document.querySelector("#weather-form").addEventListener("submit", function (event) {
    event.preventDefault();
    load_weather(document.querySelector("#city-input").value);
});


fill_cities_datalist();