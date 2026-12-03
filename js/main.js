import { initialiser, sauvegarder } from "./store.js";
import { filtrerTrie, renderCardPlante, renderPagination } from "./render.js";
import { valider } from "./validation.js";
import { totalQuantity, totalReference, totalValeur } from "./kpi.js";
import { forecastFetch, weatherFetch } from "./weather.js";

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
const cards = document.getElementById("card-plantes");
const titreForm = document.getElementById("titre-formulaire");
const paragraph = document.getElementById("paragraph");
const btnForm = document.getElementById("btn");
const villeSelect = document.getElementById("ville");
const nomVille = document.getElementById("nom-ville");
const temperature = document.getElementById("temperature");
const vente = document.getElementById("vente");
const precipitation = document.getElementById("precipitation");
const searchInput = document.getElementById("search-plant");
const category = document.getElementById("category");
const tri = document.getElementById("tri");
const pagination = document.getElementById("pagination");

let floradesk = [];
let plantesFiltrer = [];
let modeModification = false;
let idModif = null;
let currentPage = 1;
let limit = 9;

async function afficher(){
    loading.classList.remove("hidden");
    error.classList.add("hidden");

    try{
        floradesk =await initialiser();
        plantesFiltrer = floradesk;
        console.table(floradesk);

        btnOuvrir.addEventListener("click", e =>{
            e.preventDefault();

            modeModification = false;
            idModif = null;

            titreForm.textContent = "Ajouter une plante";
            paragraph.textContent = "Remplissagez les informations.";
            btnForm.textContent = "Enregister";

            formAddModif.reset();

            aside.classList.remove("hidden");
        });

        btnFermer.addEventListener("click", e =>{
            e.preventDefault();
            aside.classList.add("hidden");
        });

        formAddModif.addEventListener("submit", e =>{
            e.preventDefault();
            if(modeModification){
                const dataUp = getFormUpdateData();

                const erreur = valider(dataUp);

                afficherError(erreur);

                if(Object.keys(erreur).length > 0) return;

                floradesk = floradesk.map(flora =>{
                    return flora.id === idModif ? {...flora,...dataUp} : flora;
                });
                
            }else{
                const data = getFormData();

                const erreur = valider(data);

                afficherError(erreur);

                if(Object.keys(erreur).length > 0) return;

                const nouvPlante = {
                    id : genererId(),
                    ...data
                }

                floradesk.push(nouvPlante);
                currentPage = 1;
            }

            sauvegarder(floradesk);

            plantesFiltrer = filtrerTrie(floradesk);

            afficherContenus();

            statistique();

            formAddModif.reset();

            modeModification = false;
            idModif = null;

            titreForm.textContent = "Ajouter une plante";
            paragraph.textContent = "Remplissagez les informations.";

            btnForm.textContent = "Enregister";

            aside.classList.add("hidden");
        });

        cards.addEventListener("click", e =>{
            e.preventDefault();
            const btnSup = e.target.closest(".btn-supprimer");

            if(btnSup){
                const id = btnSup.dataset.id;

                floradesk = floradesk.filter(flora => flora.id !== id);

                plantesFiltrer = filtrerTrie(floradesk);

                sauvegarder(floradesk);

                afficherContenus();

                
                statistique();
            }

            const btnModif = e.target.closest(".btn-modifier");

            if(btnModif){
                idModif = btnModif.dataset.id;
                const plante = floradesk.find(flora => flora.id === idModif); 

                if(!plante) return;

                modeModification = true;

                aside.classList.remove("hidden");

                titreForm.textContent = "Modifier une plante";
                paragraph.textContent = "Pré-remplissagez les informations.";

                btnForm.textContent = "Modifier";

                document.getElementById("nom-plante").value = plante.name;
                document.getElementById("nom-scientific").value = plante.scientificName;
                document.getElementById("categorie").value = plante.category;
                document.getElementById("exposition").value = plante.exposition;
                document.getElementById("watering").value = plante.watering;
                document.getElementById("quantite-plante").value = plante.quantity;
                document.getElementById("prix-plante").value = plante.price;
                document.getElementById("image-plante").value = plante.image;
            }
        });

        let ville = villeSelect.value;
        let weather = await weatherFetch(ville);
        let forecast = await forecastFetch(weather[0].latitude,weather[0].longitude);

        nomVille.textContent = ville;
        temperature.textContent = forecast.current.temperature_2m;
        vente.textContent = forecast.current.wind_speed_10m;
        precipitation.textContent = forecast.current.precipitation;

        console.log(weather);
        console.log(forecast);

        villeSelect.addEventListener("change",async e =>{
            ville = e.target.value;
            weather = await weatherFetch(ville);
            forecast = await forecastFetch(weather[0].latitude,weather[0].longitude);

            nomVille.textContent = ville;
            temperature.textContent = forecast.current.temperature_2m;
            vente.textContent = forecast.current.wind_speed_10m;
            precipitation.textContent = forecast.current.precipitation;

            console.log(weather);
            console.log(forecast);
        });

        searchInput.addEventListener("input", () =>{
            plantesFiltrer = filtrerTrie(floradesk);
            currentPage = 1;
            afficherContenus();
        });
        category.addEventListener("change", () =>{
            plantesFiltrer = filtrerTrie(floradesk);
            currentPage = 1;
            afficherContenus();
        });
        tri.addEventListener("change", () =>{
            plantesFiltrer = filtrerTrie(floradesk);
            currentPage = 1;
            afficherContenus();
        });

        function afficherContenus(){
            const totalPages = Math.ceil(plantesFiltrer.length / limit);

            if(currentPage > totalPages){
                currentPage = totalPages || 1;
            }

            const start = (currentPage -1) * limit;
            const contenusPage = plantesFiltrer.slice(start,start + limit);

            renderCardPlante(contenusPage);

            renderPagination(currentPage,totalPages);
        }

        afficherContenus();

        pagination.addEventListener("click",e =>{
            e.preventDefault();
            const btn = e.target.closest("button");
            if(!btn) return;

            currentPage = Number(btn.dataset.page);

            afficherContenus();
        });

        statistique();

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

    const optionAll = document.createElement("option");
    optionAll.value = "";
    optionAll.textContent = "Toutes les catégories";
    select.appendChild(optionAll);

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

    const optionAll = document.createElement("option");
    optionAll.value = "";
    optionAll.textContent = "Toutes les expositions";
    select.appendChild(optionAll);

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

    const optionAll = document.createElement("option");
    optionAll.value = "";
    optionAll.textContent = "Toutes les arrosages";
    select.appendChild(optionAll);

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

function genererId(){
    const lastPlant = floradesk[floradesk.length - 1];
    let lastId = Number(lastPlant.id.slice(4));
    return `plt-${lastId + 1}`
}

function getFormUpdateData(){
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

function statistique(){
    totalReferences.textContent = totalReference(floradesk);
    totalQuantites.textContent = totalQuantity(floradesk);
    totalValeurs.textContent = totalValeur(floradesk);
}