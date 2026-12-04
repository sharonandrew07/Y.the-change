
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
      <h1>Build a <span>living world.</span></h1>
      <p class="description">
        Change the conditions. Observe the consequences.
        Every change creates another question.
      </p>
    </section>

    <section class="world-section">
      <p class="choose-label">YOUR EXPERIMENT</p>

      <div class="simulation-scene">
        <div class="scene-sky">
          <div class="scene-sun"></div>
          <div class="scene-buildings">
            <div class="building building-one">
              <span></span><span></span><span></span>
            </div>
            <div class="building building-two">
              <span></span><span></span><span></span>
          </div>
            <div class="building building-three">
              <span></span><span></span><span></span>
            </div>
          </div>
          <div class="scene-ground"></div>
        </div>

        <div class="scene-resources">
          <div>
            <p>WATER RESERVE</p>
            <div class="water-tank">
              <div id="water-fill"></div>
            </div>
            <span id="water-scene-value">50%</span>
          </div>
          <div>
            <p>ENERGY SUPPLY</p>
            <div class="energy-bar">
              <div id="energy-fill"></div>
            </div>
            <span id="energy-scene-value">50%</span>
          </div>
        </div>
      </div>

      <div class="world-card simulation-controls">
        <label>
          Population: <span id="population-value">50</span>
        </label>
        <input type="range" id="population"
          min="10" max="100" value="50"
          oninput="updateSimulation()">

        <label>
          Water availability: <span id="water-value">50</span>
        </label>
        <input type="range" id="water"
          min="0" max="100" value="50"
          oninput="updateSimulation()">

        <label>
          Energy availability: <span id="energy-value">50</span>
        </label>
        <input type="range" id="energy"
          min="0" max="100" value="50"
          oninput="updateSimulation()">
      </div>

      <div class="world-card simulation-result">
        <p class="choose-label">WORLD ANALYSIS</p>
        <h2 id="world-status">Your world is developing.</h2>
        <p class="description" id="world-result"></p>
        <p id="world-question"></p>
<button class="back-button" onclick="explainWorld()">
  WHY DID THIS HAPPEN? →
</button>

<div id="world-explanation" class="world-card" style="display:none; margin-top:20px;"></div>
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

  document.getElementById("water-fill").style.height = water + "%";
  document.getElementById("energy-fill").style.width = energy + "%";

  document.getElementById("water-scene-value").textContent = water + "%";
  document.getElementById("energy-scene-value").textContent = energy + "%";

  const buildings = document.querySelectorAll(".building");

  buildings.forEach((building, index) => {
    building.classList.toggle("building-dark", energy < 35 + index * 10);
  });

  const waterDemand = population * 0.7;
  const energyDemand = population * 0.6;

  let status = "Your world is developing.";
  let result = "Available resources currently meet the estimated demands of your population.";
  let question = "WHY does your world need these resources?";

  if (water < waterDemand && energy < energyDemand) {
    status = "A resource crisis.";
    result = "Water and energy supplies are both below estimated demand.";
    question = "What happens when two essential resources become scarce?";
  } else if (water < waterDemand) {
    status = "Water shortage.";
    result = "Water availability is below the estimated demand of your population.";
    question = "Where does your world's water come from?";
  } else if (energy < energyDemand) {
    status = "Energy shortage.";
    result = "Energy availability is below the estimated demand of your population.";
    question = "How could your world generate more energy?";
  } else if (population > 80) {
    status = "A growing world.";
    result = "Your current resources meet estimated demand, but population is high.";
    question = "Can your resources sustain further growth?";
  }

  document.getElementById("world-status").textContent = status;
  document.getElementById("world-result").textContent = result;
  document.getElementById("world-question").textContent = question;
}

function explainWorld() {
  const population = Number(document.getElementById("population").value);
  const water = Number(document.getElementById("water").value);
  const energy = Number(document.getElementById("energy").value);

  const waterDemand = population * 0.7;
  const energyDemand = population * 0.6;

  let explanation = "<h2>Let's follow the cause.</h2>";

  explanation += `<p>Population is ${population}. Estimated water demand is ${waterDemand.toFixed(1)} units and energy demand is ${energyDemand.toFixed(1)} units.</p>`;

  explanation += water < waterDemand
    ? "<p>Water supply is below demand. This creates a shortage in our model.</p>"
    : "<p>Water supply currently meets estimated demand.</p>";

  explanation += energy < energyDemand
    ? "<p>Energy supply is below demand. This creates an energy shortage in our model.</p>"
    : "<p>Energy supply currently meets estimated demand.</p>";

  explanation += "<h3>Go one question deeper.</h3><p>Could better infrastructure change the outcome, even if population stays the same?</p>";

  const panel = document.getElementById("world-explanation");
  panel.innerHTML = explanation;
  panel.style.display = "block";
}
