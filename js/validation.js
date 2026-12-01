const erreur ={};
const REGEX_Nom = /^[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ' -]{1,39}$/;
const REGEX_QUANTITY = /^\d+$/;
const REGEX_PRICE = /^\d+([.,]\d{1,2})?$/;
const REGEX_URL = /^https?:\/\/\S+\.(jpe?g|png|webp|gif|svg)$/i;

export function valider(data){
    if(!data.name.trim() || !REGEX_Nom.test(data.name)){
        erreur.name = "Veuillez saisir un nom valide";
    }

    if(data.category === ""){
        erreur.category = "Veuillez sélectionner une catégorie";
    }

    if(data.exposition === ""){
        erreur.exposition = "Veuillez sélectionner une exposition";
    }

    if(!data.quantity.trim() || !REGEX_QUANTITY.test(data.quantity)){
        erreur.quantity = "Veuillez saisir une quantité valide";
    }

    if(!data.price.trim() || !REGEX_PRICE.test(data.price) || data.price <= 0){
        erreur.price = "Le prix doit être un nombre supérieur à 0";
    }

    if(!data.image.trim() || !REGEX_URL.test(data.image)){
        erreur.image = "Veuillez saisir une URL d'image valide";
    }

    return erreur;
}
