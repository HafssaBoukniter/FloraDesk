export function renderCardPlante(floradesk){
    const cards = document.getElementById("card-plantes");

    cards.innerHTML = floradesk.map(flora =>{
        const {id,image,name,category,quantity,price} = flora;

        return `
            <div class="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition">

                <div class="relative h-[300px]">
                    <img src="${image}" alt="${name}" class="w-full h-full object-cover">

                    ${quantity <= 5 ? `
                        <span class="absolute top-2 right-2 bg-orange-100 text-orange-800 text-[10px] font-semibold px-2 py-1 rounded-full">
                            Stock critique <i class="fa-solid fa-triangle-exclamation"></i>
                        </span>
                    ` : ""}
                </div>

                <div class="p-3">
                    <h3 class="font-bold text-sm text-slate-900">${name}</h3>

                    <p class="text-xs text-slate-500 mt-0.5">${category}</p>

                    <div class="flex justify-between items-center mt-3 mb-3">

                        <span class="text-xs font-semibold ${quantity <= 5 ? 'text-red-500' : 'text-green-700'} flex items-center gap-1">
                            <i class="fa-solid fa-cube"></i>
                            Qté : ${quantity}
                        </span>

                        <span class="text-xs font-semibold text-slate-700 flex items-center gap-1">
                            <i class="fa-solid fa-sack-dollar text-yellow-600"></i>
                            ${price} DH
                        </span>

                    </div>

                    <div class="grid grid-cols-2 gap-2">
                        <button data-id="${id}" class="btn-modifier bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-lg py-1.5 text-xs font-medium transition">
                            <i class="fa-solid fa-pen-to-square mr-1"></i>
                            Modifier
                        </button>

                        <button data-id="${id}" class="btn-supprimer bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 rounded-lg py-1.5 text-xs font-medium transition">
                            <i class="fa-solid fa-trash mr-1"></i>
                            Supprimer
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

export function filtrerTrie(floradesk){
    const searchInput = document.getElementById("search-plant").value.trim().toLowerCase();
    const categorySelect = document.getElementById("category").value;
    const triSelect = document.getElementById("tri").value;

    let results = [...floradesk]

    const filtrage = results.filter(flora =>{
        const search = flora.name.toLowerCase().includes(searchInput) || flora.scientificName.toLowerCase().includes(searchInput);
        const categorie = categorySelect === "" || flora.category === categorySelect; 

        return search && categorie;
    });

    filtrage.sort((a,b) => triSelect === "az" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name));

    return filtrage;
}

export function renderPagination(page,total){
    const pagination = document.getElementById("pagination");
   
    if(!pagination) return;
  
    if(total <= 1){
        pagination.innerHTML = "";
        return;
    }
    
    let pages = "";

    if(page > 1){
        pages += `
            <button type="button" data-page="${page - 1}" ${page <= 1 ? "disabled" : ""} class="px-4 py-2 rounded-lg bg-green-400 text-white hover:bg-green-600"><</button>
        `;
    }

    for(let i = 1; i <= total; i++){
        pages += `
            <button type="button" data-page="${i}" ${page == i ? "disabled" : ""} class="px-4 py-2 rounded-lg ${page === i ? "bg-green-500" : "bg-green-400"} text-white hover:bg-green-600">${i}</button>
        `;
    }

    if(page < total){
        pages += `
            <button type="button" data-page="${page + 1}" ${page >= total ? "disabled" : ""} class="px-4 py-2 rounded-lg bg-green-400 text-white hover:bg-green-600">></button>
        `;
    }

    pagination.innerHTML = pages;
}