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
    const exposure = creatEl("span", "plant-exposure", plant.exposure);

    tags.append(category, exposure);

    const quantity = document.createElement("p");
    quantity.className = "plant-info";
    quantity.textContent = "Quantité : ";

    const quantityValue = creatEl("strong", "plant-quantity", plant.quantity);
    quantity.append(quantityValue);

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


