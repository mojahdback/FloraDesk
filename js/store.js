const KEY  = 'floradesk-plants' ; 

export function savePlants(plants){
    localStorage.setItem(KEY , JSON.stringify(plants));
}


export function getSavedPlants(){
    const saved = localStorage.getItem(KEY)
    if(saved === null) return null ;
    try{
        return JSON.parse(saved);
    }catch(error){
        return null
    }
}