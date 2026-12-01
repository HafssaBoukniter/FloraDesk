import { initialiser } from "./store.js";
import { renderCardPlante } from "./render.js";
import { valider } from "./validation.js";
import { totalQuantity, totalReference, totalValeur } from "./kpi.js";

const loading = document.querySelector("#loading");
const error = document.querySelector("#error");
const btnOuvrir = document.querySelector("#ouvrir-ajout");
const btnFermer = document.querySelector("#fermer-form");
const aside = document.querySelector("#aside-formulaire");
const categorySelect = document.querySelector("#category");
const categorieSelect = document.querySelector("#categorie");
const expositionSelect = document.querySelector("#exposition");
const wateringSelect = document.querySelector("#watering");
const errorNom = document.querySelector("#error-nom");
const errorCategorie = document.querySelector("#error-categorie");
const errorExposition = document.querySelector("#error-exposition");
const errorPrice = document.querySelector("#error-price");
const errorQuantity = document.querySelector("#error-quantity");
const errorImage = document.querySelector("#error-image");
const formAddModif = document.querySelector("#form-add-modif");
const totalReferences = document.getElementById("nombre-references");
const totalQuantites = document.getElementById("nombre-quantity");
const totalValeurs = document.getElementById("nombre-total");

let floradesk = [];

async function afficher(){
    loading.classList.remove("hidden");
    error.classList.add("hidden");

    try{
        floradesk =await initialiser();
        console.table(floradesk);

        renderCardPlante(floradesk);
        
        btnOuvrir.addEventListener("click", e =>{
            e.preventDefault();
            aside.classList.remove("hidden");
        });

        btnFermer.addEventListener("click", e =>{
            e.preventDefault();
            aside.classList.add("hidden");
        });

        formAddModif.addEventListener("submit", e =>{
            e.preventDefault();
            const data = getFormData();

            const erreur = valider(data);

            afficherError(erreur);
        });

        totalReferences.textContent = totalReference(floradesk);
        totalQuantites.textContent = totalQuantity(floradesk);
        totalValeurs.textContent = totalValeur(floradesk);

        recupererCategorySelect(categorySelect);
        recupererCategorySelect(categorieSelect);
        recupererExpositionSelect(expositionSelect);
        recupererWateringSelect(wateringSelect);
    }catch(err){
        error.classList.remove("hidden");
        console.error(err);
    }finally{
        loading.classList.add("hidden");
    }
}

afficher();


function recupererCategorySelect(select){
    let category = new Set();

    floradesk.forEach(flora =>{
        if(flora.category){
            category.add(flora.category);
        }
    });

    category.forEach(cat =>{
        const option = document.createElement("option");
        option.value = cat;
        option.textContent = cat;
        select.appendChild(option);
    });
}

function recupererExpositionSelect(select){
    let expositions = new Set();

    floradesk.forEach(flora =>{
        if(flora.exposition){
            expositions.add(flora.exposition);
        }
    });

    expositions.forEach(cat =>{
        const option = document.createElement("option");
        option.value = cat;
        option.textContent = cat;
        select.appendChild(option);
    });
}
function recupererWateringSelect(select){
    let watering = new Set();

    floradesk.forEach(flora =>{
        if(flora.watering){
            watering.add(flora.watering);
        }
    });

    watering.forEach(cat =>{
        const option = document.createElement("option");
        option.value = cat;
        option.textContent = cat;
        select.appendChild(option);
    });
}

function getFormData(){
    return{
        name : document.getElementById("nom-plante").value,
        scientificName : document.getElementById("nom-scientific").value,
        category : document.getElementById("categorie").value,
        exposition : document.getElementById("exposition").value,
        watering : document.getElementById("watering").value,
        quantity : document.getElementById("quantite-plante").value,
        price : document.getElementById("prix-plante").value,
        image : document.getElementById("image-plante").value
    }
}

function afficherError(error){
    errorNom.textContent = error.name;
    errorCategorie.textContent = error.category;
    errorExposition.textContent = error.exposition;
    errorPrice.textContent = error.price;
    errorQuantity.textContent = error.quantity;
    errorImage.textContent = error.image;
}