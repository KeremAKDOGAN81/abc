// Places I have been
// photo: e.g. "images/roma.jpg" (can be left empty)
const places = [
  { city: "Istanbul", country: "Turkey", photo: "images/Istanbul.jpg", note: "Tea on the ferry, seagulls and a sunset between two continents." },
  { city: "Rome", country: "Italy", photo: "images/roma.jpg", note: "From the Colosseum to the Trevi Fountain, history on every corner." },
  { city: "Florence", country: "Italy", photo: "images/Floransa.jpg", note: "The red dome of the Duomo and a stroll across Ponte Vecchio." },
  { city: "Venice", country: "Italy", photo: "images/Venedik.jpg", note: "Canals, bridges and narrow streets that are fun to get lost in." },
  { city: "Prague", country: "Czechia", photo: "images/Prag.jpg", note: "Charles Bridge and an old town straight out of a fairy tale." },
  { city: "Budapest", country: "Hungary", photo: "images/Budapeste.jpg", note: "The glowing Parliament on the Danube and warm thermal baths." },
  { city: "Vienna", country: "Austria", photo: "images/Viyana.jpg", note: "Palaces, classical music and a slice of Sachertorte." },
  { city: "Krakow", country: "Poland", photo: "images/krakow.jpg", note: "The Main Square, Wawel Castle and an obwarzanek from a street cart." },
  { city: "Berlin", country: "Germany", photo: "images/berlin.jpg", note: "Traces of the Wall, street art and the Brandenburg Gate." },
  { city: "Vatican City", country: "Vatican City", photo: "images/vatikan.jpg", note: "St. Peter's Basilica and the ceiling of the Sistine Chapel." },
];

// Places I want to go
const wishes = ["Tokyo", "New York", "Paris", "Amsterdam", "Brussels"];

const $ = (id) => document.getElementById(id);
let current = 0;

function showSlide(index) {
  current = (index + places.length) % places.length; // wraps around
  const place = places[current];

  $("slide-title").textContent = `${place.city}, ${place.country}`;
  $("slide-image").hidden = !place.photo;
  $("slide-image").src = place.photo;
  $("slide-image").alt = place.city;

  // Restart the fade animation
  const slider = document.querySelector(".slider");
  slider.classList.remove("fade");
  slider.offsetWidth;
  slider.classList.add("fade");
}

function createCard(place) {
  const card = document.createElement("article");
  card.className = "card";

  // Without a photo, a colored box shows the city name
  const photo = document.createElement(place.photo ? "img" : "div");
  if (place.photo) {
    photo.src = place.photo;
    photo.alt = place.city;
  } else {
    photo.className = "card-photo";
    photo.textContent = place.city;
  }

  const text = document.createElement("div");
  text.className = "card-text";

  const title = document.createElement("h3");
  title.textContent = `${place.city}, ${place.country}`;

  const note = document.createElement("p");
  note.textContent = place.note;

  // The wrapper keeps the zoomed photo inside its frame
  const media = document.createElement("div");
  media.className = "card-media";
  media.append(photo);

  text.append(title, note);
  card.append(media, text);
  return card;
}

function createWish(name) {
  const item = document.createElement("li");
  item.textContent = name;
  return item;
}

$("cards").append(...places.map(createCard));
$("wishes").append(...wishes.map(createWish));
$("city-count").textContent = places.length;
$("country-count").textContent = new Set(places.map((p) => p.country)).size;

$("prev").onclick = () => showSlide(current - 1);
$("next").onclick = () => showSlide(current + 1);
showSlide(0);
