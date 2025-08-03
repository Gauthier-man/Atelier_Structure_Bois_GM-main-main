const gallery = document.querySelector(".gallery");
const charpentes = document.getElementById("charpentes");
const villas = document.getElementById("villas");
const extension = document.getElementById("extension");

const toutes = document.getElementById("toutes");

let realisation = []; // tableau de données
let sortMethod = "toutes"; // valeur initiale

const baseUrl = "realisations.json";

const getRealisation = async () => {
  const request = await fetch(baseUrl);
  realisation = await request.json();
  console.log(realisation);
  renderRealisation();
};

function renderRealisation() {
  gallery.innerHTML = "";

  let filteredData = realisation;

  if (sortMethod !== "toutes") {
    filteredData = realisation.filter((item) => item.categorie === sortMethod);
  }

  filteredData.map((r) => {
    const card = `<img src="${r.url}" alt="Réalisation 1" />`;
    gallery.innerHTML += card;
  });
}

getRealisation();


toutes.addEventListener("click", () => {
  sortMethod = "toutes";
  renderRealisation();
});


charpentes.addEventListener("click", () => {
  sortMethod = "charpentes";
  renderRealisation();
});

villas.addEventListener("click", () => {
  sortMethod = "villas";
  renderRealisation();
});

extension.addEventListener("click", () => {
  sortMethod = "extension";
  renderRealisation();
});
