import { getAll } from "./services/serieService.js";
import { getById } from "./services/serieService.js";
import { create } from "./services/serieService.js";
import { update } from "./services/serieService.js";
import { remove } from "./services/serieService.js";

import { displaySeries } from "./ui/cards.js";
import { add_serie } from "./ui/form.js";
import { filter } from "./ui/filters.js";
import { set_genres } from "./ui/cards.js"; 

// form input
const from = document.getElementById("from");

const serie_name = document.getElementById("name_of_the_serie");
const serie_language = document.getElementById("language_of_the_serie");
const genre = document.getElementById("genre");
const descr = document.getElementById("description");

// search sort
const recherche = document.getElementById("recherche");
const sort_genre = document.getElementById("sort_genre")
const sort_language = document.getElementById("sort_language");

const reinitialiser = document.getElementById("reinitialiser");

const number_serise = document.getElementById("number_serise");
const voide = document.getElementById("voide");

// list serie
const list_serie = document.getElementById("list_serie");


let data = [];
init();
async function init() {
  data = await getAll();
  console.log(data);
  displaySeries(data);
  set_genres(data)


}


from.addEventListener("submit", (e) => {
  e.preventDefault();
  add_serie(data);
});


recherche.addEventListener("input",filter)
sort_genre.addEventListener("change",filter)
sort_language.addEventListener("change",filter)
reinitialiser.addEventListener("click", (e) => {
  e.preventDefault();
  recherche.value = "";
  sort_genre.selectedIndex = 0;
  sort_language.selectedIndex = 0;
  displaySeries(data);
});
