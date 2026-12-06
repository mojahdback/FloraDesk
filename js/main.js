import {
    renderPlants,
    openModalAddNewPlant,
    closeModalAddNewPlant,
    getFormData,
    resetFormModal,
    closeConfirmDelete,
    confirmId
} from './ui.js';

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
        const response = await fetch('./data/plants.json');
        if (!response.ok) {
            throw new Error("Erreur lors du chargement")
        }

        const data = await response.json();

        plants = data.plants;
        renderPlants(plants);

    } catch (error) {
        errorState.classList.remove('hidden');
    }
    finally {
        loadingState.classList.add('hidden');
    }

}

loadPlants();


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
}

saveBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (!validatePlant(getFormData())) {
        return
    }
    addNewPlant();
    renderPlants(plants);
    closeModalAddNewPlant();
})



function deletePlant(id) {
    plants = plants.filter(plant => plant.id !== id);
    closeConfirmDelete();
    renderPlants(plants);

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

    renderPlants(plants);
}

modifyBtn.addEventListener('click', (e) => {
    e.preventDefault();
    let data = {
        id: document.querySelector("#plant-id").value,
        name: document.querySelector("#plant-name").value,
        scientificName: document.querySelector("#plant-scientific-name").value,
        category: document.querySelector("#plant-category").value,
        exposure: document.querySelector("#plant-exposure").value,
        quantity: document.querySelector("#plant-quantity").value,
        price: document.querySelector("#plant-price").value,
        image: document.querySelector("#plant-image").value

    }
    if (!validatePlant(data)) {
        return;
    }
    updatePlant(data.id, data);
    renderPlants(plants);
    closeModalAddNewPlant();
})





