async function loadPlants() {

    try {

        const response = await fetch('./data/plants.json');
        if (!response.ok) {
            throw new Error("Erreur lors du chargement")
        }

        const data = await response.json();

        // console.log(data);
        console.log(data.plants);

    } catch (error) {
        console.error(error);
    }

}
loadPlants();

