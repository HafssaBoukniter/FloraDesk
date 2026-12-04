export async function weatherFetch(ville){
    try{
        const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(ville)}&count=10&language=fr&format=json`);

        if(!response.ok) throw new Error("Error");

        const data = await response.json();

        return data.results;

    }catch(err){
        console.error(err);
    }
}


export async function forecastFetch(lat, lon) {
    const errorMeteo = document.getElementById("erreur-meteo")
    try {
        const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m,precipitation`);

        if (!response.ok) throw new Error("Error");

        return await response.json();

    } catch (err) {
        errorMeteo.textContent ="Impossible de récupérer les données météo.";
        console.error(err);
    }
}