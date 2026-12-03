function getTotalPlants(stock){

   return stock.length ;

}


function getTotalQuantity(stock){
    let result = stock.reduce((total , value) => {
        total += value.quantity ;
        return total ;
    },0)

    return result ;

}


function getTotalPrice(stock){
    let result = stock.reduce((total , value) => {
        total += value.price * value.quantity ;
        return total ;
    },0)

    return result ; 

}





