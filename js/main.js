import {
    renderPlants,
    openModalAddNewPlant,
    closeModalAddNewPlant,
    getFormData,
    resetFormModal,
    closeConfirmDelete,
    confirmId,
    renderDashboard,
    renderWeather,
    renderAdvice
} from './ui.js';

import { villesMaroc } from './cityes.js';
import { getWeather } from './weather.js';
import { getTotalPlants, getTotalQuantity, getTotalPrice } from "./dashboard.js";
import { savePlants, getSavedPlants } from './store.js';

import { validatePlant } from './validation.js';
let plants = [];
const btnAddPlant = document.querySelector('#add-plant-btn');
const saveBtn = document.querySelector("#save-btn");
const cancelBtn = document.querySelector("#cancel-btn");
const modifyBtn = document.querySelector('#modify-btn');

const btnConfirmCancel = document.querySelector('#btn-confirm-cancel');
const btnConfirmDelete = document.querySelector('#btn-confirm-delete');

const loadingState = document.querySelector('#loadingState');
const errorState = document.querySelector('#errorState');

async function loadPlants() {

    loadingState.classList.remove('hidden');
    errorState.classList.add('hidden');
    try {
        const saved = getSavedPlants();
        if (saved) {
            plants = saved;
        }
        else {
            const response = await fetch('./data/plants.json');
            if (!response.ok) {
                throw new Error("Erreur lors du chargement")
            }

            const data = await response.json();

            plants = data.plants;
            savePlants(plants);

        }

        renderPlants(plants);
        updateDashboard();

    } catch (error) {
        errorState.classList.remove('hidden');
    }
    finally {
        loadingState.classList.add('hidden');
    }

}


btnAddPlant.addEventListener('click', () => {
    resetFormModal();
    openModalAddNewPlant();

})


cancelBtn.addEventListener('click', () => {
    closeModalAddNewPlant();

})


function addNewPlant() {
    const data = getFormData();
    data.quantity = Number(data.quantity);
    data.price = Number(data.price);
    plants.unshift(data);
    savePlants(plants);
    filters();
}

saveBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (!validatePlant(getFormData())) {
        return
    }
    addNewPlant();
    updateDashboard();
    closeModalAddNewPlant();
})



function deletePlant(id) {
    plants = plants.filter(plant => plant.id !== id);
    closeConfirmDelete();
    savePlants(plants);
    filters();
    updateDashboard();

}

btnConfirmDelete.addEventListener('click', () => {
    deletePlant(confirmId);

});

btnConfirmCancel.addEventListener('click', () => {
    closeConfirmDelete();
})

function updatePlant(id, updatedData) {

    const index = plants.findIndex(plant => plant.id === id);

    if (index === -1) return;

    plants[index].name = updatedData.name;
    plants[index].scientificName = updatedData.scientificName;
    plants[index].category = updatedData.category;
    plants[index].exposition = updatedData.exposition;
    plants[index].quantity = Number(updatedData.quantity);
    plants[index].price = Number(updatedData.price);
    plants[index].image = updatedData.image;
    savePlants(plants);
    filters();
}

modifyBtn.addEventListener('click', (e) => {
    e.preventDefault();
    let data = {
        id: document.querySelector("#plant-id").value,
        name: document.querySelector("#plant-name").value,
        scientificName: document.querySelector("#plant-scientific-name").value,
        category: document.querySelector("#plant-category").value,
        exposition: document.querySelector("#plant-exposure").value,
        quantity: document.querySelector("#plant-quantity").value,
        price: document.querySelector("#plant-price").value,
        image: document.querySelector("#plant-image").value

    }
    if (!validatePlant(data)) {
        return
    }
    updatePlant(data.id, data);
    updateDashboard();
    closeModalAddNewPlant();
})

const searchInput = document.querySelector('#search-input');
const categoryFilter = document.querySelector('#category-filter');
const sortSelect = document.querySelector('#sort-select');
const emptyState = document.querySelector('#empty-state');

function filters() {

    let result = [...plants];

    const search = searchInput.value.toLowerCase().trim();
    if (search !== '') {
        result = result.filter(plant => {
            return plant.name.toLowerCase().includes(search) ||
                plant.scientificName.toLowerCase().includes(search);
        })

    }

    const category = categoryFilter.value;

    if (category !== 'all') {
        result = result.filter(plant => {
            return plant.category === category;
        })

    }

    const sortType = sortSelect.value;

    switch (sortType) {
        case 'name-asc': result.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'name-desc': result.sort((a, b) => b.name.localeCompare(a.name));
            break;
        case 'price-asc': result.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc': result.sort((a, b) => b.price - a.price);
            break;
        case "quantity-asc":
            result.sort((a, b) => a.quantity - b.quantity);
            break;

        case "quantity-desc":
            result.sort((a, b) => b.quantity - a.quantity);
            break;


    }

    if (result.length === 0) {
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
    }


    renderPlants(result);


}
let timer;
function debounce(callback, dely) {
    clearTimeout(timer);

    timer = setTimeout(() => {
        callback();
    }, dely);

}

searchInput.addEventListener('input', () => {
    debounce(filters, 300);
});
categoryFilter.addEventListener('change', filters);
sortSelect.addEventListener('change', filters);


function updateDashboard() {
    const plantsCount = getTotalPlants(plants);
    const quantity = getTotalQuantity(plants);
    const value = getTotalPrice(plants);

    renderDashboard(plantsCount, quantity, value);
}

const citySelect = document.querySelector('#weather-city');
const btnWeather = document.querySelector('#weather-btn');
const weatherError = document.querySelector('#error-message');
const loading = document.querySelector('#loader');
const btnText = document.querySelector('#btn-text');
const weatherInfo = document.querySelector('#weather-info');



btnWeather.addEventListener('click', async () => {
    if (citySelect.value === 'void') {
        weatherError.textContent = 'Veuillez choisir une ville.';
        weatherError.classList.remove('hidden');
        weatherInfo.classList.add('hidden');

        return;
    }
    else {
        weatherError.textContent = '';
        weatherError.classList.add('hidden');
    }
    try {
        loading.classList.remove('hidden');
        btnWeather.disabled = true;
        btnText.classList.add('hidden');
        let city = villesMaroc.find(ville => ville.id === Number(citySelect.value));
        let info = await getWeather(city.latitude, city.longitude);

        renderWeather(info);
        renderAdvice(info);
        weatherInfo.classList.remove('hidden');

    } catch (error) {
        weatherError.textContent = error.message;
        weatherError.classList.remove('hidden');

    }
    finally {
        loading.classList.add('hidden');
        btnWeather.disabled = false;
        btnText.classList.remove('hidden');
    }


})

loadPlants();