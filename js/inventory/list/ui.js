import { data } from "../../core/state.js";
import { delete_show_modal } from "../../shared/alerts.js";
import { sort_plants } from "../logic/sort.js";
import { search_plant_name, filter_by_category } from "../logic/filters.js";
import { page_state } from "./pageState.js";
import { delete_element_array } from "../logic/crud.js";
import { update_mini_dashboard } from "./dashboard.js";
import { edit_modal_button_filler } from "../form/modal.js";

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
    // plants_to_show Works as a pipeline variable that stores any changes during search, filtering or sorting
    plants_to_show = filter_by_category(data.plants);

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

    // current_page updates due an event listener in the render_page_button()
    current_page = number_page;
    // Pagination logic
    const start = (number_page - 1) * limit;
    const end = number_page * limit;
    // Sending only the data that has been filtered to the card_lister() function
    const pagination_items = plants_to_show.slice(start, end);
    page_state("finished");
    card_lister(pagination_items)
}

// Creating how many needed buttons dynimically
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