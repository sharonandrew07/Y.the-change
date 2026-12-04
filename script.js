
function enterWorld(world) {
  const main = document.querySelector("main");

  const isVillage = world === "pattikaadu";

  const worldName = isVillage ? "Pattikaadu" : "Pattanam";

  const description = isVillage
    ? "Explore the systems, nature and everyday life that shape a village."
    : "Explore the systems, people and infrastructure that shape a city.";

  main.innerHTML = `
    <section class="intro">
      <p class="eyebrow">WELCOME TO YOUR WORLD</p>
      <h1>${worldName}<span>.</span></h1>
      <p class="description">${description}</p>
    </section>

    <section class="world-section">
      <p class="choose-label">YOUR JOURNEY STARTS WITH A QUESTION</p>

      <div class="worlds">
        <button class="world-card" onclick="exploreQuestion()">
          <span class="world-number">QUESTION 01</span>
          <span class="world-name">Why does water reach our homes?</span>
          <span class="world-desc">Discover the system behind something we use every day.</span>
          <span class="world-arrow">↗</span>
        </button>
      </div>

      <button class="back-button" onclick="location.reload()">
        ← Back to the beginning
      </button>
    </section>
  `;
}

function exploreQuestion() {
  alert("Your journey into WHY is about to begin.");
}

function simulateWorld() {
  const main = document.querySelector("main");

  main.innerHTML = `
    <section class="intro">
      <p class="eyebrow">Y / WORLD LABORATORY</p>
      <h1>Create your <span>world.</span></h1>
      <p class="description">
        You decide the conditions. Discover how changing one thing
        can affect everything else.
      </p>
    </section>

    <section class="world-section">
      <p class="choose-label">SET YOUR WORLD CONDITIONS</p>

      <div class="world-card">
        <label>Population: <span id="population-value">50</span></label>
        <input type="range" id="population" min="10" max="100" value="50"
          oninput="updateSimulation()">

        <label>Water availability: <span id="water-value">50</span></label>
        <input type="range" id="water" min="0" max="100" value="50"
          oninput="updateSimulation()">

        <label>Energy availability: <span id="energy-value">50</span></label>
        <input type="range" id="energy" min="0" max="100" value="50"
          oninput="updateSimulation()">
      </div>

      <div class="world-card" style="margin-top:20px">
        <p class="choose-label">YOUR WORLD'S CONDITION</p>
        <h2 id="world-status">Your world is developing.</h2>
        <p class="description" id="world-result">
          Change the conditions and observe the results.
        </p>
      </div>

      <button class="back-button" onclick="location.reload()">
        ← Back to the beginning
      </button>
    </section>
  `;

  updateSimulation();
}

function updateSimulation() {
  const population = Number(document.getElementById("population").value);
  const water = Number(document.getElementById("water").value);
  const energy = Number(document.getElementById("energy").value);

  document.getElementById("population-value").textContent = population;
  document.getElementById("water-value").textContent = water;
  document.getElementById("energy-value").textContent = energy;

  const waterDemand = population * 0.7;
  const energyDemand = population * 0.6;

  let status = "Your world is developing.";
  let result = "Your world has resources to support its population.";

  if (water < waterDemand && energy < energyDemand) {
    status = "Resource crisis!";
    result = "Both water and energy are insufficient for the current population.";
  } else if (water < waterDemand) {
    status = "Water shortage!";
    result = "Water demand exceeds availability. What happens if the population grows?";
  } else if (energy < energyDemand) {
    status = "Energy shortage!";
    result = "Energy demand exceeds availability. How could your world adapt?";
  } else if (population > 80) {
    status = "A growing world.";
    result = "Your resources currently meet demand, but can they sustain further growth?";
  }

  document.getElementById("world-status").textContent = status;
  document.getElementById("world-result").textContent = result;
}
