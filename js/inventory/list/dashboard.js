import { kpi_data } from "../../core/state.js";

// Upadting the MiniDasboard with the current local data
export function update_mini_dashboard() {
    let page_kpi_reference = document.querySelector("#kpi-references");
    let page_kpi_quantity = document.querySelector("#kpi-quantity");
    let page_kpi_value = document.querySelector("#kpi-value");
    let page_kpi_critical_count = document.querySelector("#kpi-critical-count");

    let object_data = kpi_data();
    page_kpi_reference.textContent = object_data.total_ref;
    page_kpi_quantity.textContent = object_data.total_quen;
    page_kpi_value.textContent = `${object_data.total_val} DH`;
    page_kpi_critical_count.textContent = `${object_data.total_criti.length} en stock critique (≤ 5)`;
}