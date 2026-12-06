// Validate the from when submitting 
export function form_validator() {
    let form_values = document.querySelector("#plant-form");

    let name_regex = /^[a-zA-ZÀ-ÿ\s'-]{2,50}$/;
    let quantity_regex = /^(0|[1-9]\d*)$/;
    let price_regex = /^(?:[1-9]\d*|0\.\d{1,2}|[1-9]\d*\.\d{1,2})$/;
    let img_regex = /^(https?:\/\/.+)?$/i;

    // Inputs
    let input_name = document.querySelector("#plant-name");
    let input_category = document.querySelector("#plant-category");
    let input_exposure = document.querySelector("#plant-exposure");
    let input_quantity = document.querySelector("#plant-quantity");
    let input_price = document.querySelector("#plant-price");
    let input_image = document.querySelector("#plant-image");

    // Error spans
    let error_name = document.querySelector("#error-name");
    let error_category = document.querySelector("#error-category");
    let error_exposure = document.querySelector("#error-exposure");
    let error_quantity = document.querySelector("#error-quantity");
    let error_price = document.querySelector("#error-price");
    let error_image = document.querySelector("#error-image");

    // Reset error spans
    error_name.classList.add("hidden");
    error_category.classList.add("hidden");
    error_exposure.classList.add("hidden");
    error_quantity.classList.add("hidden");
    error_price.classList.add("hidden");
    error_image.classList.add("hidden");

    // Reset red outlines on inputs
    input_name.classList.remove("border-red-500");
    input_category.classList.remove("border-red-500");
    input_exposure.classList.remove("border-red-500");
    input_quantity.classList.remove("border-red-500");
    input_price.classList.remove("border-red-500");
    input_image.classList.remove("border-red-500");

    // Getting all the data from the Form using FormData and test it against regex
    let formData = new FormData(form_values);

    if (!name_regex.test(formData.get("name"))) {
        error_name.textContent = "Veuillez saisir un nom valide (2 à 50 lettres).";
        error_name.classList.remove("hidden");
        input_name.classList.add("border-red-500");
        return false;
    }
    else if (!formData.get("category")) {
        error_category.textContent = "Veuillez choisir une catégorie.";
        error_category.classList.remove("hidden");
        input_category.classList.add("border-red-500");
        return false;
    }
    else if (!formData.get("exposition")) {
        error_exposure.textContent = "Veuillez choisir une exposition.";
        error_exposure.classList.remove("hidden");
        input_exposure.classList.add("border-red-500");
        return false;
    }
    else if (!quantity_regex.test(formData.get("quantity"))) {
        error_quantity.textContent = "Veuillez saisir une quantité valide (0 ou plus).";
        error_quantity.classList.remove("hidden");
        input_quantity.classList.add("border-red-500");
        return false;
    }
    else if (!price_regex.test(formData.get("price"))) {
        error_price.textContent = "Veuillez saisir un prix strictement positif (> 0).";
        error_price.classList.remove("hidden");
        input_price.classList.add("border-red-500");
        return false;
    }
    else if (!img_regex.test(formData.get("image"))) {
        error_image.textContent = "L'URL de l'image doit commencer par http:// ou https://";
        error_image.classList.remove("hidden");
        input_image.classList.add("border-red-500");
        return false;
    }
    return true;
}

// Clear any warning that stayed behind in the "add" Form or the "edit" Form
export function clear_validation_errors() {
    // Getting all the hidden warning paragraphs elements
    let error_ids = [
        "#error-name",
        "#error-category",
        "#error-exposure",
        "#error-quantity",
        "#error-price",
        "#error-image"
    ];
    // Getting all the outline warning on the input elements
    let input_ids = [
        "#plant-name",
        "#plant-category",
        "#plant-exposure",
        "#plant-quantity",
        "#plant-price",
        "#plant-image"
    ];
    
    error_ids.forEach(function (id) {
        let error = document.querySelector(id);
        error.textContent = "";
        error.classList.add("hidden");
    });

    input_ids.forEach(function (id) {
        document.querySelector(id).classList.remove("border-red-500");
    });
}