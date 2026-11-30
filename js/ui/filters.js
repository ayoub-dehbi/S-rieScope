import { displaySeries } from "./cards.js";
import { getAll } from "../services/serieService.js";



// search sort


const recherche = document.getElementById("recherche");
const sort_genre = document.getElementById("sort_genre");
const sort_language = document.getElementById("sort_language");
// const reinitialiser = document.getElementById("reinitialiser");

export async function filter(){
    let recherche_result = recherche.value.toLowerCase()
    let genre_result = sort_genre.value
    let language_result = sort_language.value
    console.log(genre_result);
    

    let obj = {}
    obj.name = recherche_result
    obj.genre = genre_result 
    obj.language = language_result
    console.log(obj);
    

    displaySeries(await getAll(obj))
}
