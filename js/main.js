import { initialiser } from "./store.js";
import { renderCardPlante } from "./render.js";

const loading = document.querySelector("#loading");
const error = document.querySelector("#error");

async function afficher(){
    loading.classList.remove("hidden");
    error.classList.add("hidden");

    try{
        const floradesk =await initialiser();
        console.table(floradesk);

        renderCardPlante(floradesk);
    }catch(err){
        error.classList.remove("hidden");
        console.error(err);
    }finally{
        loading.classList.add("hidden");
    }
}

afficher();