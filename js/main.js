import {
    renderPlants,
    openModalAddNewPlant,
    closeModalAddNewPlant,
    getFormData
} from './ui.js';
let plants = [];
const btnAddPlant = document.querySelector('#add-plant-btn');
const saveBtn = document.querySelector("#save-btn");
const cancelBtn = document.querySelector("#cancel-btn");

async function loadPlants() {

    try {

        const response = await fetch('./data/plants.json');
        if (!response.ok) {
            throw new Error("Erreur lors du chargement")
        }

        const data = await response.json();

        plants = data.plants;
        renderPlants(plants);
        // console.log(data.plants);

    } catch (error) {
        console.error(error);
    }

}

loadPlants();


btnAddPlant.addEventListener('click', () => {
    openModalAddNewPlant();

})


cancelBtn.addEventListener('click', () => {
    closeModalAddNewPlant();

})


function addNewPlant() {
    plants.push(getFormData());
}

saveBtn.addEventListener('click',(e) => {
    e.preventDefault();
    addNewPlant();
    renderPlants(plants);
    closeModalAddNewPlant();
})



export function deletePlant(id) {
    plants = plants.filter(plant => plant.id !== id);

    renderPlants(plants);
}


