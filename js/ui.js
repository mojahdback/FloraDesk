export let confirmId = null;
import { villesMaroc } from "./cityes.js";
// Form elements
const plantForm = document.querySelector("#plant-form");
const plantIdInput = document.querySelector("#plant-id");
const nameInput = document.querySelector("#plant-name");
const scientificNameInput = document.querySelector("#plant-scientific-name");
const categoryInput = document.querySelector("#plant-category");
const exposureInput = document.querySelector("#plant-exposure");
const quantityInput = document.querySelector("#plant-quantity");
const priceInput = document.querySelector("#plant-price");
const imageInput = document.querySelector("#plant-image");

const formError = document.querySelector("#form-error");
const saveBtn = document.querySelector("#save-btn");
const modifyBtn = document.querySelector('#modify-btn');

const formSection = document.querySelector("#form-section");

const confirmModalDelete = document.querySelector('#confirm-modal-delete');
const confirmNamePlant = document.getElementById('confirm-text');

function creatEl(tag, class_Name, text) {
    const el = document.createElement(tag);
    el.className = class_Name;
    el.textContent = text;
    return el;

}


function createPlantCard(plant) {
    const card = document.createElement("article");
    card.className = "plant-card";
    card.dataset.id = plant.id;

    const image = document.createElement("img");
    image.src = plant.image;
    image.alt = plant.name;
    image.className = "plant-image";

    const content = document.createElement("div");
    content.className = "plant-content";

    const title = creatEl("h3", "plant-name", plant.name);
    const scientificName = creatEl(
        "p",
        "plant-scientific-name",
        plant.scientificName
    );

    const tags = document.createElement("div");
    tags.className = "plant-tags";

    const category = creatEl("span", "plant-category", plant.category);
    const exposure = creatEl("span", "plant-exposure", plant.exposition);

    tags.append(category, exposure);

    const quantity = document.createElement("p");
    quantity.className = "plant-info";
    quantity.textContent = "Quantité : ";

    const quantityValue = creatEl("strong", "plant-quantity", plant.quantity);
    quantity.append(quantityValue);

    if (plant.quantity <= 5) {
        const crtiq = creatEl("span", "Stock-critique", " Stock critique");
        quantity.append(crtiq);
    }

    const price = document.createElement("p");
    price.className = "plant-info";
    price.textContent = "Prix : ";

    const priceValue = creatEl("strong", "plant-price", `${plant.price} DH`);
    price.append(priceValue);

    const buttons = document.createElement("div");
    buttons.className = "plant-actions";

    const editBtn = creatEl("button", "edit-btn", "Modifier");
    editBtn.type = "button";

    const deleteBtn = creatEl("button", "delete-btn", "Supprimer");
    deleteBtn.type = "button";

    deleteBtn.addEventListener("click", () => {
        confirmId = plant.id;
        confirmNamePlant.textContent = 'Delete Plant ' + plant.name + '?';
        openConfirmDelete();
    });

    editBtn.addEventListener('click', () => {
        openModalAddNewPlant();
        saveBtn.classList.add('hidden');
        modifyBtn.classList.remove('hidden');
        plantIdInput.value = plant.id;
        nameInput.value = plant.name;
        nameInput.disabled = true ;
        scientificNameInput.value = plant.scientificName;
        scientificNameInput.disabled = true ;
        categoryInput.value = plant.category;
        exposureInput.value = plant.exposition;
        exposureInput.disabled =true ;
        quantityInput.value = plant.quantity;
        priceInput.value = plant.price;
        imageInput.value = plant.image;
        imageInput.disabled = true ;
      

    })

    buttons.append(editBtn, deleteBtn);

    content.append(
        title,
        scientificName,
        tags,
        quantity,
        price,
        buttons
    );

    card.append(image, content);

    return card;

}

export function renderPlants(plants) {
    const listCards = document.querySelector("#plant-list");

    listCards.innerHTML = "";

    plants.forEach(plant => {
        const card = createPlantCard(plant);
        listCards.append(card);
    });
}

export function getFormData() {
    return {
        id: `plt-${Date.now()}`,
        name: nameInput.value,
        scientificName: scientificNameInput.value,
        category: categoryInput.value,
        exposition: exposureInput.value,
        quantity: quantityInput.value,
        price: priceInput.value,
        image: imageInput.value

    };
}

export function openModalAddNewPlant() {
    formSection.classList.remove('hidden');
    nameInput.disabled = false ;
    scientificNameInput.disabled = false ;
    exposureInput.disabled = false ;
    imageInput.disabled = false ;

}


export function closeModalAddNewPlant() {
    formSection.classList.add('hidden');
}

function openConfirmDelete() {
    confirmModalDelete.classList.remove('hidden');
}


export function closeConfirmDelete() {
    confirmModalDelete.classList.add('hidden');
}
export function resetFormModal() {
    plantForm.reset();

    plantIdInput.value = "";

    saveBtn.classList.remove("hidden");
    modifyBtn.classList.add("hidden");
}

const totalPlantsElement = document.querySelector('#total-plants');

const totalQuantityElement = document.querySelector('#total-quantity');
const totalPriceElement = document.querySelector('#total-value');


export function renderDashboard(totalPlants, totalQuantity, totalPrice) {
    totalPlantsElement.textContent = totalPlants;
    totalQuantityElement.textContent = totalQuantity;
    totalPriceElement.textContent = totalPrice;

}

const cityName = document.querySelector('#weather-city');
const weatherTemp = document.querySelector('#weather-temp');
const weatherWind = document.querySelector('#weather-wind');
const weatherPrecip = document.querySelector('#weather-precip');
const weatherAdvice = document.querySelector('#weather-advice');


function renderCities() {
    villesMaroc.forEach(ville => {
        const opt = document.createElement('option');
        opt.textContent = ville.name;
        opt.value = ville.id;
        cityName.append(opt);
    })

}

export function renderWeather(data) {
    const temperature = data.current.temperature_2m;
    const windSpeed = data.current.wind_speed_10m;
    const precipitation = data.current.precipitation;
    weatherTemp.textContent = temperature;
    weatherWind.textContent = windSpeed;
    weatherPrecip.textContent = precipitation;

}

export function renderAdvice(data) {

    const temperature = data.current.temperature_2m;
    const precipitationProbability = data.daily.precipitation_probability_max[0];
    if (precipitationProbability >= 70) {
        weatherAdvice.textContent = "Risque de pluie : réduire l'arrosage extérieur."
    }
    else if(temperature >= 35){
        weatherAdvice.textContent = "Forte chaleur : surveiller l'hydratation des cultures."
    }
    else{
        weatherAdvice.textContent = "Conditions météo modérées pour les cultures."
    }

}
renderCities();



