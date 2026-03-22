document.addEventListener("DOMContentLoaded", () => {
  const listContainer = document.getElementById("pokemon-list");
  if (!listContainer) return;

  // 1. Detect Game & Setup Storage
  const game = typeof currentGame !== "undefined" ? currentGame : "red";
  const saveKey = `Gen1-Caught-${game}`;
  let caughtList = JSON.parse(localStorage.getItem(saveKey)) || [];

  // 2. The Master Route List (Matches your JSON exactly)
  const routeOrder = [
    "Pallet Town",
    "Route 1",
    "Viridian City",
    "Route 2",
    "Viridian Forest",
    "Route 22",
    "Route 3",
    "Mt. Moon",
    "Route 4",
    "Cerulean City",
    "Route 24",
    "Route 25",
    "Route 5",
    "Underground Path",
    "Route 6",
    "Vermilion City",
    "S.S. Anne",
    "Route 11",
    "Diglett's Cave",
    "Route 9",
    "Route 10",
    "Rock Tunnel",
    "Lavender Town",
    "Pokémon Tower",
    "Route 8",
    "Route 7",
    "Celadon City",
    "Rocket Hideout",
    "Route 16",
    "Route 17",
    "Route 18",
    "Fuschia City",
    "Safari Zone",
    "Route 12",
    "Route 13",
    "Route 14",
    "Route 15",
    "Saffron City",
    "Silph Co.",
    "Route 19",
    "Seafoam Islands",
    "Route 20",
    "Cinnabar Island",
    "Pokémon Mansion",
    "Route 21",
    "Route 23",
    "Victory Road",
    "Indigo Plateau",
    "Cerulean Cave",
    "Evolution",
    "Trade Required",
    "Gift/Event",
    "All Waters",
    "tbd",
  ];

  const locationGrids = {};

  // 3. Create Containers First
  routeOrder.forEach((loc) => {
    const section = document.createElement("section");
    section.id = `section-${loc.replace(/\s+/g, "-")}`;
    section.style.display = "none"; // Hidden until a Pokemon is added

    section.innerHTML = `
            <h2 class="location-group-header">  ${loc}</h2>
            <div class="poke-grid-row"></div>
        `;

    listContainer.appendChild(section);
    locationGrids[loc] = section;
  });

  // 4. Load & Render Data
  fetch("gen1.json")
    .then((res) => res.json())
    .then((pokemonList) => {
      pokemonList.forEach((poke) => {
        const rawLocs = poke.locations[game] || ["tbd"];
        const locs = Array.isArray(rawLocs) ? rawLocs : [rawLocs];

        locs.forEach((loc) => {
          const section = locationGrids[loc] || locationGrids["tbd"];
          section.style.display = "block"; // Show section now that it has a resident
          const grid = section.querySelector(".poke-grid-row");

          const isChecked = caughtList.includes(poke.id) ? "checked" : "";
          const spriteUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${poke.id}.png`;

          const card = document.createElement("div");
          card.className = "poke-card";
          card.innerHTML = `
                        <input type="checkbox" 
                               class="poke-checkbox check-id-${poke.id}" 
                               ${isChecked} 
                               onchange="syncChecks(${poke.id}, this.checked, '${saveKey}')">
                        <img src="${spriteUrl}" alt="${poke.name}" class="poke-sprite" loading="lazy">
                        <p class="poke-name">#${poke.id} ${poke.name}</p>
                    `;
          grid.appendChild(card);
        });
      });
    })
    .catch((err) => console.error("Error loading Pokémon data:", err));
});

// 5. Global Functions
window.syncChecks = function (id, isChecked, saveKey) {
  let caught = JSON.parse(localStorage.getItem(saveKey)) || [];
  if (isChecked) {
    if (!caught.includes(id)) caught.push(id);
  } else {
    caught = caught.filter((pid) => pid !== id);
  }
  localStorage.setItem(saveKey, JSON.stringify(caught));

  // Update all instances of this Pokemon on the page
  document
    .querySelectorAll(`.check-id-${id}`)
    .forEach((box) => (box.checked = isChecked));
};

window.toggleVisibility = function () {
  const list = document.getElementById("pokemon-list");
  const btn = document.getElementById("toggle-view");
  list.classList.toggle("hide-caught");
  btn.innerText = list.classList.contains("hide-caught")
    ? "Show All"
    : "Hide Caught";
};
