function pokeTemplate(name, pokeInfo, i) {
  return ` <div id="imgContent"></div>
        <div onclick="toggleOverlay(${i})" id="poke${i}" class="poke ${
    pokeInfo[18].pokeInfoData[0].type.name
  }Box">
            <div class="pokeTop">
                <h2>#${i + 1}</h2>
                <h2 class="pokeName " id="name_${i}"> ${
    name.charAt(0).toUpperCase() + name.slice(1)
  } </h2>
            </div>
             <div class="pokeImg ${
               pokeInfo[18].pokeInfoData[0].type.name
             }" id="pokeImg${i}">
             </div>
             <div> 
                <h2 class="pokeAbHeader">Power</h2>
                <div class="pokeAbility" id="pokeAbility${i}">
            </div>
             </div>
             <div class="pokeTypeContent">
               <div class="pokeType ${
                 pokeInfo[18].pokeInfoData[0].type.name
               }" id="pokeType${i}">
               </div>
             </div>
            </div>`;
}

function imgTemplate(pokeInfo, i) {
  return `<img src="${pokeInfo[16].pokeInfoData.other["official-artwork"].front_default}" alt="">`;
}

function typeTemplate(pokeInfo, index) {
  return `<h2 class="pokeTypeInfo "> ${
    pokeInfo[18].pokeInfoData[index].type.name.charAt(0).toUpperCase() +
    pokeInfo[18].pokeInfoData[index].type.name.slice(1)
  }</h2>`;
}

function abilityTemplate(pokeInfo, index) {
  return `<div class="pokeAb ${
    pokeInfo[18].pokeInfoData[0].type.name
  }" id="pokeAb${index}"> <h2>${
    pokeInfo[0].pokeInfoData[index].ability.name.charAt(0).toUpperCase() +
    pokeInfo[0].pokeInfoData[index].ability.name.slice(1)
  }</h2></div>`;
}

function circleOverlayTemplate(pokeInfo) {
  return ` <div class="pokeCircleOverlay ${pokeInfo[18].pokeInfoData[0].type.name}Box" id="pokeCircle">
        </div>`;
}

function imgOverlayTemplate(pokeInfo, i) {
  return `<img class="imgOverlay" src="${pokeInfo[16].pokeInfoData.other["official-artwork"].front_default}" alt="">`;
}

function nameAndNumberTemplate(pokeInfo, i) {
  return `<div class="nameOverlay"> <button onclick="toggleOverlay()" class="btn returnButton"> <- Pokedex </button> <h2>#${
    i + 1
  }</h2>  </div>`;
}

function buttonTemplate(pokeInfo) {
  return `<div class="overlayButton">
          <button onclick="pokemonBefore()" class="btn btn-primary pokeButton ${pokeInfo[18].pokeInfoData[0].type.name}Box"><</button>
          <button onclick="pokemonAfter()" class="btn btn-primary pokeButton ${pokeInfo[18].pokeInfoData[0].type.name}Box">></button>
        </div>`;
}

function nameOverlayTemplate(pokeInfo) {
  return `<div class="nameTypeOverlay">
         <h2 class="nameOverlayStyle pokeName "> ${
           pokeInfo[3].pokeInfoData[0].name.charAt(0).toUpperCase() +
           pokeInfo[3].pokeInfoData[0].name.slice(1)
         } </h2>
             <div class="typesOverlay" id="typesOverlay">
            </div>
           </div>`;
}

function typeOverlayTemplate(pokeInfo, index) {
  return `<h2 class="type ${pokeInfo[18].pokeInfoData[index].type.name}">${
    pokeInfo[18].pokeInfoData[index].type.name.charAt(0).toUpperCase() +
    pokeInfo[18].pokeInfoData[index].type.name.slice(1)
  } </h2>`;
}

function displayStatsTemplate() {
  return `   <div class="statsContent">
                   <h2 class="statsHeader">Base Stats</h2>
                  <div class="displayStats" id="displayStats">
                 </div>
            </div>`;
}

function statsTemplate(pokeInfo, i, progressPercent) {
  return `   <div class="stats">
               <h2> ${
                 pokeInfo[17].pokeInfoData[i].stat.name
                   .charAt(0)
                   .toUpperCase() +
                 pokeInfo[17].pokeInfoData[i].stat.name.slice(1)
               }  </h2>
             <div class="progress progressBorder" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100">
                     <div class="progress-bar" style="${progressPercent}" id=${
    pokeInfo[3].pokeInfoData[0].name
  }${i}>${pokeInfo[17].pokeInfoData[i].base_stat}</div>
                </div>
            </div>`;
}
