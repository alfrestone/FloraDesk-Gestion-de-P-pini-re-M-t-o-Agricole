import { update_mini_dashboard, page_state, add_plants_array, page_pagination , show_toast} from "./ui.js";
import { form_validator } from "./validators.js";
import { data, flora_desk_plants_localStorage } from "./state.js";

page_state("loading");
setTimeout(function() {
    if(data.plants.length == 0) {
        page_state("empty");
        return
    } else {
        page_state("finished");
        update_mini_dashboard();
        page_pagination();
    }
},600)


document.getElementById("open-add-modal-btn").addEventListener("click", function () {
    let add_element_modal = document.getElementById("plant-modal");
    let form_modal = document.getElementById("plant-form");
    document.getElementById("modal-form-title").textContent = "Ajouter une plante"
    form_modal.reset();
    add_element_modal.showModal();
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
    if (!form_validator()) {
        return;
    }
    let form_values = document.querySelector("#plant-form");
    let plant_id = form_values['id-plant'].value
    if (plant_id == "") {
         add_plants_array();
         show_toast("La sauvegarde a été effectuée avec succès")
         return;
    }

    let target_plant = data.plants.find(item => item.id == plant_id);
    console.log(target_plant)
    if(!target_plant) {
        return;
    }

    target_plant.name = form_values["name"].value.trim();
    target_plant.category = form_values["category"].value;
    target_plant.exposition = form_values["exposition"].value;
    target_plant.quantity = Number(form_values["quantity"].value);
    target_plant.price = Number(form_values["price"].value);
    target_plant.image = form_values["image"].value;

    flora_desk_plants_localStorage();

    document.getElementById("plant-modal").close();
    update_mini_dashboard();
    page_pagination();
    show_toast("l'article a été modifié avec succès")
})