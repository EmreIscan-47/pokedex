let indexPokemon;
let classAdd;
let percent;

function toggleOverlay(i) {
  let toggleOverlayREF = document.getElementById("overlay");
  let hiddenScrollbarREF = document.getElementById("hiddenScrollbar");
  toggleOverlayREF.classList.toggle("dNone");
  hiddenScrollbarREF.classList.toggle("hiddenScrollbar");
  loadAllFunctions(i);
}

function toggleClickOverlay() {
  let toggleOverlayREF = document.getElementById("overlay");
  let hiddenScrollbarREF = document.getElementById("hiddenScrollbar");
  toggleOverlayREF.classList.toggle("dNone");
  hiddenScrollbarREF.classList.toggle("hiddenScrollbar");
}

function loadAllFunctions(i) {
  pokeLoadTemplate(i);
  saveIndexPokemon(i);
}

function noClose(event) {
  event.stopPropagation();
}

function saveIndexPokemon(i) {
  indexPokemon = i;
}

async function pokeLoadTemplate(i) {
  let PokeResponse = await getAllPokemonTemplate();
  let PokeKeysArray = Object.keys(PokeResponse);
  pokemonListName.push({
    pokeData: PokeResponse[PokeKeysArray[3]],
  });
  pokeInfoLoadTemplate(pokemonListName, i);
}

async function pokeInfoLoadTemplate(pokeList, i) {
  let PokeInfoResponse = await getPokemonInfoTemplate(pokeList, i);
  let PokeInfoKeysArray = Object.keys(PokeInfoResponse);
  pokemonInfo = [];
  for (let index = 0; index < PokeInfoKeysArray.length; index++) {
    pokemonInfo.push({
      id: PokeInfoKeysArray[index],
      pokeInfoData: PokeInfoResponse[PokeInfoKeysArray[index]],
    });
  }
  loadAllTemplate(pokemonInfo, i);
}

async function getAllPokemonTemplate() {
  let response = await fetch(BASE_URL + pokemonAmount + "&offset=0.");
  return (responseToJson = await response.json());
}

async function getPokemonInfoTemplate(pokeList, i) {
  POKE_URL = pokeList[0].pokeData[i].url;

  let response = await fetch(POKE_URL);
  return (responseToJson = await response.json());
}

function loadAllTemplate(pokeInfo, i) {
  circleOverlay(pokeInfo, i);
  pokeOverlayLoad(pokeInfo, i);
  typeOverlayLoad(pokeInfo, i);
  displayStatsOverlayLoad(pokeInfo, i);
  buttonOverlay(pokeInfo);
  colorCircleLoad(pokeInfo, i);
}

function circleOverlay(pokeInfo, i) {
  let circleREF = document.getElementById("pokeOverlay");
  circleREF.innerHTML = "";
  circleREF.innerHTML += circleOverlayTemplate(pokeInfo);
  let clearCircleOverlayREF = document.getElementById("pokeCircle");
  clearCircleOverlayREF.innerHTML = "";
  let nameOverlayREF = document.getElementById("pokeCircle");
  nameOverlayREF.innerHTML += nameAndNumberTemplate(pokeInfo, i);
}

function pokeOverlayLoad(pokeInfo, i) {
  let imgOverlayREF = document.getElementById("pokeCircle");
  let nameOverlayREF = document.getElementById("pokeOverlay");
  imgOverlayREF.innerHTML += imgOverlayTemplate(pokeInfo, i);
  nameOverlayREF.innerHTML += nameOverlayTemplate(pokeInfo);
}

function typeOverlayLoad(pokeInfo, i) {
  let typeOverlayREF = document.getElementById("typesOverlay");
for (let index = 0; index < pokeInfo[18].pokeInfoData.length; index++) {
    typeOverlayREF.innerHTML += typeOverlayTemplate(pokeInfo, index);
  }
}

function displayStatsOverlayLoad(pokeInfo, i) {
  let displayStatsOverlayREF = document.getElementById("pokeOverlay");
  displayStatsOverlayREF.innerHTML += displayStatsTemplate();
  statsOverlayLoad(pokeInfo);
}

function statsOverlayLoad(pokeInfo) {
  let statsOverlayREF = document.getElementById("displayStats");
  for (let index = 0; index < pokeInfo[17].pokeInfoData.length; index++) {
    if (index == 3 || index == 4) {
      statsOverlayREF.innerHTML = statsOverlayREF.innerHTML;
    } else {
      statsOverlayREF.innerHTML += statsTemplate(pokeInfo, index,progressLoad(pokeInfo, index));
      progressColor(pokeInfo, index, progressLoad(pokeInfo, index));
    }
  }
}

function progressLoad(pokeInfo, i) {
  percent = pokeInfo[17].pokeInfoData[i].base_stat / 150;
  percent = percent * 100;
  return (progressPercent = `width : ${percent}%`);
}

//Kann diese leider nicht auslagern
function progressColor(pokeInfo, i) {
  let progressBarREF = document.getElementById(pokeInfo[3].pokeInfoData[0].name + i);
  switch (pokeInfo[17].pokeInfoData[i].stat.name) {
    case pokeInfo[17].pokeInfoData[0].stat.name:
      progressBarREF.style.backgroundColor = "rgb(213,59,71)";
      break;
    case pokeInfo[17].pokeInfoData[1].stat.name:
      progressBarREF.style.backgroundColor = "rgb(254, 163, 71)";
      break;
    case pokeInfo[17].pokeInfoData[2].stat.name:
      progressBarREF.style.backgroundColor = "rgb(99, 217, 243)";
      break;
    case pokeInfo[17].pokeInfoData[5].stat.name:
      progressBarREF.style.backgroundColor = "rgb(110, 137, 137)";
      break;
    default: break;
  }
}

function buttonOverlay(pokeInfo) {
  let buttonOverlayREF = document.getElementById("pokeOverlay");
  buttonOverlayREF.innerHTML += buttonTemplate(pokeInfo);
}

function colorCircleLoad(pokeInfo, i) {
  let colorCircleREF = document.getElementById("pokeCircle");
  classAdd = pokeInfo[18].pokeInfoData[0].type.name + "Box";
  colorCircleREF.classList.toggle(classAdd);
  colorCircleREF.classList.add(classAdd);
}

function pokemonAfter() {
  if (indexPokemon + 1 == pokemonAmount) {
    loadAllFunctions(indexPokemon);
  } else {
    indexPokemon = indexPokemon + 1;
    loadAllFunctions(indexPokemon);
  }
}

function pokemonBefore() {
  if (indexPokemon == 0) {
    indexPokemon = 0;
  } else {
    indexPokemon = indexPokemon - 1;
    loadAllFunctions(indexPokemon);
  }
}
