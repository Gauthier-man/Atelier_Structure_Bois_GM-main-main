const gallery = document.querySelector(".gallery");

const charpentes = document.getElementById("charpentes");
const villas = document.getElementById("villas");
const extension = document.getElementById("extension");
const toutes = document.getElementById("toutes");

let realisation = [];
let sortMethod = "toutes";

const baseUrl = "realisations.json";

const getRealisation = async () => {
  const request = await fetch(baseUrl);
  realisation = await request.json();
  console.log(realisation);
  renderRealisation();
};

function renderRealisation() {
  gallery.innerHTML = "";

  let filteredData = sortMethod === "toutes"
    ? realisation
    : realisation.filter((item) => item.categorie === sortMethod);

  filteredData.forEach((r) => {
    const card = `<img src="${r.url}" alt="Réalisation" />`;
    gallery.innerHTML += card;
  });
}

getRealisation();

const allFilters = [toutes, charpentes, villas, extension];

allFilters.forEach((btn) => {
  btn.addEventListener("click", () => {
    sortMethod = btn.id;
    renderRealisation();

    allFilters.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  });
});
