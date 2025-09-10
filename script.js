function init() {
  loadingScreen();
  pokeLoad();
}

function pokeLoadContent(pokeNames, pokeInfo, index) {
  let pokeREF = document.getElementById("content");
  pokemonListName = pokeNames;
  pokeREF.innerHTML += pokeTemplate(
    pokemonListName[0].pokeData[index].name,
    pokeInfo,
    index
  );
}
