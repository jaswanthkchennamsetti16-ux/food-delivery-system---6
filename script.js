// Elements used by the script
const loadBtn = document.getElementById("loadBtn");
const statusMsg = document.getElementById("status");
const section = document.getElementById("restaurantSection");

// Task 3: fetch the restaurant data from the JSON file using async/await
async function fetchRestaurants() {
  const response = await fetch("restaurants.json");

  // fetch() does not throw on HTTP errors such as 404, so check manually
  if (!response.ok) {
    throw new Error("Could not load restaurants.json (status " + response.status + ")");
  }

  return await response.json();
}

// Task 4: build one card for a restaurant using DOM methods
function createRestaurantCard(restaurant) {
  const card = document.createElement("article");
  card.className = "card";

  const title = document.createElement("h2");
  title.textContent = restaurant.name;
  card.appendChild(title);

  const details = document.createElement("dl");
  const rows = [
    ["Food category", restaurant.category],
    ["Location", restaurant.location]
  ];

  rows.forEach(([label, value]) => {
    const dt = document.createElement("dt");
    dt.textContent = label;
    const dd = document.createElement("dd");
    dd.textContent = value;
    details.append(dt, dd);
  });

  card.appendChild(details);
  return card;
}

// Show every restaurant on the page
function displayRestaurants(restaurants) {
  section.innerHTML = "";               // clear old results so clicking twice does not duplicate
  restaurants.forEach(r => section.appendChild(createRestaurantCard(r)));
}

function setStatus(message, isError) {
  statusMsg.textContent = message;
  statusMsg.classList.toggle("error", Boolean(isError));
}

// Task 5 and 6: button click with try...catch error handling
async function handleLoadClick() {
  loadBtn.disabled = true;
  setStatus("Loading restaurants...", false);

  try {
    const restaurants = await fetchRestaurants();

    if (!Array.isArray(restaurants) || restaurants.length === 0) {
      throw new Error("The restaurant list is empty.");
    }

    displayRestaurants(restaurants);
    setStatus(restaurants.length + " restaurants loaded.", false);
  } catch (error) {
    section.innerHTML = "";
    setStatus("Unable to load restaurants. " + error.message, true);
    console.error(error);
  } finally {
    loadBtn.disabled = false;
  }
}

loadBtn.addEventListener("click", handleLoadClick);
