export async function initialiser(){
    try{
        const data = localStorage.getItem("floradesk");

        if(data !== null){
            return JSON.parse(data);
        } 

        const response = await fetch("./data/plants.json");
        if(!response.ok) throw new Error("Error");

        const floradesk = await response.json();

        sauvegarder(floradesk.plants);

        return floradesk.plants;

    }catch(error){
        console.error("Error  : ",error);
        return [];
    }
}

export function sauvegarder(floradesk){
    localStorage.setItem("floradesk",JSON.stringify(floradesk));
}
