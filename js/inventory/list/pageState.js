// Showing only one state related to the plants listing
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