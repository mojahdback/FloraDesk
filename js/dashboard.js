export function getTotalPlants(stock){

   return stock.length ;

}


export function getTotalQuantity(stock){
    let result = stock.reduce((total , value) => {
        total += value.quantity ;
        return total ;
    },0)

    return result ;

}


export function getTotalPrice(stock){
    let result = stock.reduce((total , value) => {
        total += value.price * value.quantity ;
        return total ;
    },0)

    return result ; 

}





