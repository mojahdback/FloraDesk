const nameError = document.querySelector("#name-error");
const scientificNameError = document.querySelector("#scientific-name-error");
const categoryError = document.querySelector("#category-error");
const exposureError = document.querySelector("#exposure-error");
const quantityError = document.querySelector("#quantity-error");
const priceError = document.querySelector("#price-error");
const imageError = document.querySelector("#image-error");

const patterns = {
    name: /^[\p{L}\s'-]{2,50}$/u,
    scientificName: /^[\p{L}\s'-]{2,50}$/u,
    quantity: /^\d+$/,
    price: /^\d+(\.\d{1,2})?$/,
    image: /^https?:\/\/.+$/i
};


export function validatePlant(data) {
    let virify = true;
    if (!patterns.name.test(data.name.trim())) {
        nameError.textContent = "Nom invalide (2 à 50 caractères).";
        virify = false;
    } else {
        nameError.textContent = '';
    }

    if (!patterns.scientificName.test(data.scientificName.trim())) {
        scientificNameError.textContent = "scientificName invalide (2 à 50 caractères).";
        virify = false;
    } else {
        scientificNameError.textContent = '';
    }

    if (!data.category) {
        categoryError.textContent = "Veuillez choisir une catégorie.";
        virify = false;
    } else {
        categoryError.textContent = '';
    }

    if (!data.exposition) {
        exposureError.textContent = "Veuillez choisir une exposition.";
        virify = false;
    } else {
        exposureError.textContent = '';
    }

    if (!patterns.quantity.test(data.quantity) || Number(data.quantity) < 0) {
        quantityError.textContent = "La quantité doit être un nombre entier positif.";
        virify = false;
    } else {
        quantityError.textContent = '';
    }

    if (!patterns.price.test(data.price) || Number(data.price) < 0) {
        priceError.textContent = "Le prix doit être un nombre positif.";
        virify = false;
    } else {
        priceError.textContent = '';
    }

    if (data.image.trim() !== "" && !patterns.image.test(data.image.trim())) {
        imageError.textContent = "URL image invalide.";
        virify = false;
    } else {
        imageError.textContent = '';
    }

    return virify;

}

