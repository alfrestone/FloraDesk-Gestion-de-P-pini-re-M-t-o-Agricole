import { kpi_data, data, flora_desk_plants_localStorage } from "./state.js";
import { clear_validation_errors } from "./validators.js";

// Sending data to the top dashboard
export function update_mini_dashboard() {
    let page_kpi_reference = document.querySelector("#kpi-references");
    let page_kpi_quantity = document.querySelector("#kpi-quantity");
    let page_kpi_value = document.querySelector("#kpi-value")
    let page_kpi_critical_count = document.querySelector("#kpi-critical-count");

    let object_data = kpi_data();
    page_kpi_reference.textContent = object_data.total_ref;
    page_kpi_quantity.textContent = object_data.total_quen;
    page_kpi_value.textContent = `${object_data.total_val} DH`;
    page_kpi_critical_count.textContent = `${object_data.total_criti.length} en stock critique (≤ 5)`;
}
// Changing the state of the page depending on the data availability 
export function page_state(type_state) {

    let loading_state = document.querySelector("#inventory-loader");
    let empty_state = document.querySelector("#inventory-empty");
    let finished_state = document.querySelector("#plants-grid");

    if (type_state == "loading") {
        loading_state.classList.remove("hidden");
        empty_state.classList.add("hidden");
        finished_state.classList.add("hidden");
    }

    else if (type_state == "empty") {
        loading_state.classList.add("hidden");
        empty_state.classList.remove("hidden");
        finished_state.classList.add("hidden");
    }

    else if (type_state == "finished") {
        loading_state.classList.add("hidden");
        empty_state.classList.add("hidden");
        finished_state.classList.remove("hidden");
    }
}
// Genrating the cards in the dom(Page)
export function card_lister(data_pagination) {
    let fragment_container = document.createDocumentFragment();
    let finished_state = document.querySelector("#plants-grid");

    data_pagination.forEach(element => {

        let card_container = document.createElement('article');
        let plant_img = document.createElement('img');
        let plant_header = document.createElement('h3');
        let plant_info = document.createElement('p');
        let plant_price_stock = document.createElement('p');
        let edit_btn = document.createElement('button');
        let delete_btn = document.createElement('button');

        card_container.className = "w-full min-h-20 bg-white rounded-xl shadow-sm border border-slate-200 p-4";

        plant_img.className = "h-60 w-full rounded-lg bg-slate-100 object-cover"
        plant_img.src = element.image
        plant_img.alt = element.name

        plant_header.className = "font-bold text-lg text-slate-800 mt-2 truncate";
        plant_header.textContent = element.name;

        plant_info.className = "text-xs text-slate-500 mt-1 truncate"
        plant_info.textContent = `${element.scientificName} • ${element.category} • ${element.exposition}`;

        plant_price_stock.className = "text-sm font-bold text-emerald-700 my-3"
        plant_price_stock.textContent = `Prix : ${element.price} DH | Stock : ${element.quantity} unités`

        edit_btn.className = "btn btn-xs btn-outline border-slate-300 text-slate-700 mr-2";
        edit_btn.type = "button";
        edit_btn.textContent = "Modifier";
        edit_btn.dataset.id = element.id;

        edit_btn.addEventListener("click", function () {
            edit_modal_button_filler(element);
        })

        delete_btn.className = "btn btn-xs bg-red-50 text-red-600 hover:bg-red-100 border-none"
        delete_btn.type = "button";
        delete_btn.textContent = "Supprimer";
        delete_btn.dataset.id = element.id;

        delete_btn.addEventListener("click", async function () {
            let conformed_answer = await delete_show_modal("Êtes-vous sûr de vouloir le supprimer ?", "La plante a bien été retirée de l'inventaire.")

            if (conformed_answer) {
                delete_element_array(element.id);
                update_mini_dashboard();
                page_pagination(current_page);
            }
        })

        card_container.append(plant_img);

        if (element.quantity <= 5) {
            let critical_badge = document.createElement('span');
            critical_badge.className = "badge bg-red-600 text-white border-none mt-2";
            critical_badge.textContent = "× Stock critique"
            card_container.append(critical_badge);
        } else {
            let in_stock = document.createElement('span');
            in_stock.className = "badge bg-green-600 text-white border-none mt-2";
            in_stock.textContent = "✓ En stock"
            card_container.append(in_stock);
        }

        card_container.append(plant_header, plant_info, plant_price_stock, edit_btn, delete_btn);

        fragment_container.append(card_container);
    });
    finished_state.textContent = "";
    finished_state.append(fragment_container);
    render_page_buttons();
}

// Pagination function for listing 6 cards on each page
const limit = 6;
let current_page = null;
let plants_to_show = data.plants;

export function page_pagination(number_page = 1) {

    let category_element_value = document.querySelector("#filter-category").value;

    if (category_element_value == "") {
        plants_to_show = data.plants;
    }
    else {
        plants_to_show = data.plants.filter(element => element.category == category_element_value);
    }


    if (plants_to_show.length === 0) {
        document.querySelector("#plants-grid").textContent = "";
        page_state("empty");
        return;
    }

    plants_to_show = search_plant_name(plants_to_show);
    plants_to_show = sort_plants(plants_to_show);

    if (plants_to_show.length === 0) {
        document.querySelector("#plants-grid").textContent = "";
        page_state("empty");
        return;
    }

    current_page = number_page;
    const start = (number_page - 1) * limit;
    const end = number_page * limit;
    const pagination_items = plants_to_show.slice(start, end);
    page_state("finished");
    card_lister(pagination_items)
}

function render_page_buttons() {
    let page_number = Math.ceil(plants_to_show.length / limit);

    let items_holder = document.createElement("div");
    items_holder.className = "col-span-full flex flex-wrap justify-center items-center gap-2 mt-8";

    let button_container = document.createDocumentFragment();

    for (let i = 1; i <= page_number; i++) {
        let page_button = document.createElement("button");

        page_button.className = "btn btn-neutral";
        page_button.textContent = i;

        page_button.addEventListener("click", function () {
            page_pagination(i);
        })

        items_holder.append(page_button);
    }

    button_container.append(items_holder);
    let bottom_main = document.querySelector("#plants-grid");
    bottom_main.append(button_container);
}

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

    let add_element_modal = document.getElementById("plant-modal");
    add_element_modal.close();

    clear_validation_errors()
    update_mini_dashboard()
    page_pagination()
}

function edit_modal_button_filler(current_iteration) {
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

function delete_element_array(plant_id) {
    data.plants = data.plants.filter(item => item.id != plant_id);
    flora_desk_plants_localStorage();
    console.log(data.plants)
    console.log(data.plants[plant_id]);
}

export function show_toast(message, status = 'success') {
    Swal.fire({
        toast: true,
        position: 'top-end',
        icon: status,
        title: message,
        showConfirmButton: false,
        timer: 3000
    });
}

export async function delete_show_modal(confirmation_message, done_operation_message) {
    let result = await Swal.fire({
        title: "Êtes-vous sûr ?",
        text: confirmation_message,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Oui, supprimer !",
        cancelButtonText: "Annuler"
    });

    if (result.isConfirmed) {
        Swal.fire({
            title: "Supprimée !",
            text: done_operation_message,
            icon: "success"
        });
    }

    return result.isConfirmed;
}

function search_plant_name(plants) {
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

        let scientific_name = ""
        if (plant.scientificName) {
            scientific_name = plant.scientificName.toLowerCase();
        }
        return name_plant.includes(search_input_value) || scientific_name.includes(search_input_value);
    });
}

function sort_plants(plants) {

    let sort_element_value = document.querySelector("#sort-select").value;
    let sorted_plants = [...plants]

    if (sort_element_value == "name-asc") {
        sorted_plants.sort((a,b) => a.name.localeCompare(b.name))
    }

    else if (sort_element_value == "name-desc") {
        sorted_plants.sort((a,b) => b.name.localeCompare(a.name))
    }
    else if (sort_element_value == "price-asc") {
        sorted_plants.sort((a,b) => a.price - b.price);
    }
    else if (sort_element_value == "price-desc") {
        sorted_plants.sort((a,b) => b.price - a.price);
    }
    else if (sort_element_value == "quantity-asc") {
        sorted_plants.sort((a,b) => a.quantity - b.quantity);
    }
    else if (sort_element_value == "quantity-desc") {
        sorted_plants.sort((a,b) => b.quantity - a.quantity);
    }

    return sorted_plants;
}