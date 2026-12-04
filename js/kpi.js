export function totalReference(floradesk){
    return floradesk.length;
}

export function totalQuantity(floradesk){
    return floradesk.reduce((total,flora) =>{
        return total + Number(flora.quantity);
    },0);
}

export function totalValeur(floradesk){
    return floradesk.reduce((total,flora) =>{
        return total + (Number(flora.quantity) * Number(flora.price));
    },0);
}