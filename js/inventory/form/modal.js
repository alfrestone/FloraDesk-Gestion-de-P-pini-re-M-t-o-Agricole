import { clear_validation_errors } from "./validators.js";

// Opens the modal in "add" mode: empty form, all fields editable
export function open_add_modal() {
    let add_element_modal = document.getElementById("plant-modal");
    let form_modal = document.getElementById("plant-form");
    let form_values = document.querySelector("#plant-form");

    document.getElementById("modal-form-title").textContent = "Ajouter une plante"

    form_values["name"].readOnly = false;
    form_values["exposition"].readOnly = false;
    form_values["image"].readOnly = false;

    form_modal.reset();
    clear_validation_errors();

    form_values["id-plant"].value = ""
    add_element_modal.showModal();
}

// Fills the form with one plant's values and opens the modal in "edit" mode
export function edit_modal_button_filler(current_iteration) {
    let form_values = document.querySelector("#plant-form");

    form_values["name"].value = current_iteration.name;
    form_values["category"].value = current_iteration.category;
    form_values["exposition"].value = current_iteration.exposition;
    form_values["quantity"].value = current_iteration.quantity;
    form_values["price"].value = current_iteration.price;
    form_values["image"].value = current_iteration.image;
    form_values["id-plant"].value = current_iteration.id;

    form_values["name"].readOnly = true;
    form_values["exposition"].readOnly = true;
    form_values["image"].readOnly = true;

    clear_validation_errors();

    document.querySelector("#modal-form-title").textContent = "Modifier la plante";
    document.querySelector("#plant-modal").showModal();
}