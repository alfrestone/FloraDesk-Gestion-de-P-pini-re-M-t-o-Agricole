// Small popup in the corner (success / error messages)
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

// Confirmation popup before deleting. Returns true or false.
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