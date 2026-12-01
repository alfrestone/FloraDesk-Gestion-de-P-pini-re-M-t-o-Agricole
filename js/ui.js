import { kpi_data, data } from "./state.js";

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

export function card_lister(data_pagination) {
    let fragment_container = document.createDocumentFragment();
    let finished_state = document.querySelector("#plants-grid");
    let page_items = data;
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

        delete_btn.className = "btn btn-xs bg-red-50 text-red-600 hover:bg-red-100 border-none"
        delete_btn.type = "button";
        delete_btn.textContent = "Supprimer";
        delete_btn.dataset.id = element.id;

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
    finished_state.innerHTML = "";
    finished_state.append(fragment_container);
    render_page_buttons();
}
const limit = 6;

export function page_pagination(number_page = 1) {
    const start = (number_page - 1) * limit;
    const end = number_page * limit;
    const pagination_items = data.plants.slice(start, end);
    card_lister(pagination_items)
}

function render_page_buttons () {
    let page_number = Math.ceil(data.plants.length / limit);
    let items_holder = document.createElement("div");
    items_holder.className = "col-span-full flex flex-wrap justify-center items-center gap-2 mt-8";
    let button_container = document.createDocumentFragment();
    for (let i = 1; i <= page_number; i++) {
        let page_button = document.createElement("button");
        page_button.className = "btn btn-neutral";
        page_button.textContent = i;
        page_button.addEventListener("click", function() {
            page_pagination(i);
        })
        items_holder.append(page_button);
    }
    button_container.innerHTML = "";
    button_container.append(items_holder);
    let bottom_main = document.querySelector("#plants-grid");
    bottom_main.append(button_container);
}