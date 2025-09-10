let pokemonListName = [];
let pokemonInfo = [];
let pokemonArray = [];
let BASE_URL = "https://pokeapi.co/api/v2/pokemon?limit=";
let POKE_URL;
let pokemonAmount = 20;

async function pokeLoad() {
  let PokeResponse = await getAllPokemon();
  let PokeKeysArray = Object.keys(PokeResponse);
  pokemonListName.push({
    pokeData: PokeResponse[PokeKeysArray[3]],
  });
  pokeArray(pokemonListName);
  pokeInfoLoad(pokemonListName);
}

function pokeArray(pokeList) {
  pokemonArray = [];
  for (let index = 0; index < pokeList[0].pokeData.length; index++) {
    pokemonArray.push({
      number: index,
      name: pokeList[0].pokeData[index].name,
    });
  }
}

function pokemonFilter() {
  let pokemonInputREF = document.getElementById("pokemonInput");
  let inputValue = pokemonInputREF.value.toLowerCase();
  if (inputValue.length >= 3) {
    resetContent(inputValue);
  } else {
    window.alert("Bitte geben Sie drei Buchstaben in die Suchleiste ein.");
  }
}

function filteredPokemon(inputValue) {
  for (let index = 0; index < pokemonArray.length; index++) {
    let pokeREF = document.getElementById("poke" + index);
    let pokemonName = pokemonArray[index].name;
    if (pokemonName.startsWith(inputValue)) {

    } else {
      pokeREF.classList.add("dNone");
    }
  }
}

function resetContent(inputValue) {
  let loadScreenREF = document.getElementById("loadingScreen");
  let contentREF = document.getElementById("content");
  loadScreenREF.classList.toggle("dNone");
  contentREF.innerHTML = "";
  pokeLoad();
  loadingFilterTime(inputValue, loadScreenREF);
}

function loadingFilterTime(inputValue, loadScreenREF) {
  return new Promise(() => {
    setTimeout(() => {
      loadScreenREF.classList.toggle("dNone");
      filteredPokemon(inputValue);
    }, 1000);
  });
}

async function pokeInfoLoad(pokeList) {
  for (let i = 0; i < pokeList[0].pokeData.length; i++) {
    let PokeInfoResponse = await getPokemonInfo(pokeList, i);
    let PokeInfoKeysArray = Object.keys(PokeInfoResponse);
    pokemonInfo = [];
    for (let index = 0; index < PokeInfoKeysArray.length; index++) {
      pokemonInfo.push({
        id: PokeInfoKeysArray[index],
        pokeInfoData: PokeInfoResponse[PokeInfoKeysArray[index]],
      });
    }
    loadAll(pokeList, pokemonInfo, i);
  }
}

function loadAll(pokeList, pokeInfo, i) {
  pokeLoadContent(pokeList, pokeInfo, i);
  pokeAllLoad(pokeInfo, i);
}

function pokeAllLoad(pokeInfo, i) {
  let imgContent = document.getElementById("pokeImg" + i);
  let abilityREF = document.getElementById("pokeAbility" + i);
  imgContent.innerHTML += imgTemplate(pokeInfo, i);
  for (let index = 0; index < pokeInfo[0].pokeInfoData.length; index++) {
    abilityREF.innerHTML += abilityTemplate(pokeInfo, index);
  }
  let typeREF = document.getElementById("pokeType" + i);
  for (let index = 0; index < pokeInfo[18].pokeInfoData.length; index++) {
    typeREF.innerHTML += typeTemplate(pokeInfo, index);
  }
}

async function getAllPokemon() {
  let response = await fetch(BASE_URL + pokemonAmount + "&offset=0.");
  return (responseToJson = await response.json());
}

async function getPokemonInfo(pokeList, i) {
  POKE_URL = pokeList[0].pokeData[i].url;
  let response = await fetch(POKE_URL);
  return (responseToJson = await response.json());
}

function loadMore() {
  pokemonAmount += 20;
  loadingScreen();
  let pokeREF = document.getElementById("content");
  pokeREF.innerHTML = "";
  pokemonListName = [];
  pokemonInfo = [];
  pokeLoad(pokemonAmount);
}

function reloadPokemon() {
  let contentREF = document.getElementById("content");
  contentREF.innerHTML = "";
  pokeLoad();
  loadingScreen();
}

function loadingScreen() {
  let loadScreenREF = document.getElementById("loadingScreen");
  loadScreenREF.classList.toggle("dNone");
  loadingTime(loadScreenREF);
}

function loadingTime(loadScreenREF) {
  return new Promise(() => {
    setTimeout(() => {
      loadScreenREF.classList.toggle("dNone");
    }, 3000);
  });
}
