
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
        Your world is always changing.
      </p>
    </section>

    <section class="world-section">
      <p class="choose-label">YOUR EXPERIMENT</p>

      <div class="simulation-scene">
        <div class="scene-sky" id="scene-sky">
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
        <h2>World controls</h2>

        <label>Population: <span id="population-value">50</span></label>
        <input type="range" id="population" min="10" max="100" value="50" oninput="updateSimulation()">

        <label>Water supply: <span id="water-value">50</span></label>
        <input type="range" id="water" min="0" max="100" value="50" oninput="updateSimulation()">

        <label>Energy supply: <span id="energy-value">50</span></label>
        <input type="range" id="energy" min="0" max="100" value="50" oninput="updateSimulation()">

        <label>Rainfall: <span id="rain-value">50</span></label>
        <input type="range" id="rain" min="0" max="100" value="50" oninput="updateSimulation()">

        <label>Pollution: <span id="pollution-value">20</span></label>
        <input type="range" id="pollution" min="0" max="100" value="20" oninput="updateSimulation()">

        <label>Green cover: <span id="green-value">50</span></label>
        <input type="range" id="green" min="0" max="100" value="50" oninput="updateSimulation()">

        <label>Infrastructure: <span id="infra-value">50</span></label>
        <input type="range" id="infra" min="0" max="100" value="50" oninput="updateSimulation()">
      </div>
<div class="experiment-panel">
  <h3>🌍 What if the world changed?</h3>
  <p>Choose a scenario and observe what happens.</p>

  <div class="experiment-buttons">
    <button onclick="setScenario('drought')">🌵 Drought</button>
    <button onclick="setScenario('urbanisation')">🏙️ Rapid Urbanisation</button>
    <button onclick="setScenario('green')">🌳 Green Revolution</button>
  </div>
</div>

      <div class="observer-card">
        <div class="observer-avatar">🌍</div>
        <div class="observer-content">
          <p class="observer-label">Y / WORLD OBSERVER</p>
          <h2 id="observer-status">Observing your world...</h2>
          <p id="observer-speech">Let's see what happens when you change the conditions.</p>
        </div>
      </div>

      <div class="world-card simulation-result">
        <p class="choose-label">WORLD ANALYSIS</p>
        <h2 id="world-status">Your world is developing.</h2>
        <p class="description" id="world-result"></p>
        <p id="world-question"></p>
        <button class="back-button" onclick="explainWorld()">WHY DID THIS HAPPEN? →</button>
        <div id="world-explanation" style="display:none; margin-top:20px;"></div>
      </div>

      <button class="back-button" onclick="location.reload()">← Back to the beginning</button>
    </section>
  `;

  updateSimulation();
  explainWorld();
}

function updateSimulation() {
  const population = Number(document.getElementById("population").value);
  const water = Number(document.getElementById("water").value);
  const energy = Number(document.getElementById("energy").value);
  const rain = Number(document.getElementById("rain").value);
  const pollution = Number(document.getElementById("pollution").value);
  const green = Number(document.getElementById("green").value);
  const infra = Number(document.getElementById("infra").value);

  document.getElementById("population-value").textContent = population;
  document.getElementById("water-value").textContent = water;
  document.getElementById("energy-value").textContent = energy;
  document.getElementById("rain-value").textContent = rain;
  document.getElementById("pollution-value").textContent = pollution;
  document.getElementById("green-value").textContent = green;
  document.getElementById("infra-value").textContent = infra;

  const waterEffect = Math.max(0, water + rain * 0.4 + green * 0.2 - pollution * 0.3);
  const energyEffect = energy * (0.5 + infra / 200);

  const waterDemand = population * 0.7;
  const energyDemand = population * 0.6;

  const waterHealth = Math.min(100, waterEffect);
  const energyHealth = Math.min(100, energyEffect);

  document.getElementById("water-fill").style.height = waterHealth + "%";
  document.getElementById("energy-fill").style.width = energyHealth + "%";
  document.getElementById("water-scene-value").textContent = Math.round(waterHealth) + "%";
  document.getElementById("energy-scene-value").textContent = Math.round(energyHealth) + "%";

  const buildings = document.querySelectorAll(".building");
  buildings.forEach((building, index) => {
    building.classList.toggle("building-dark", energyHealth < 35 + index * 10);
  });

  let status = "Your world is developing.";
  let result = "Your current resources appear sufficient under this simplified model.";
  let question = "What happens if your population grows further?";
  let observer = "Your world looks stable for now. But every system has limits.";

  if (waterHealth < waterDemand && energyHealth < energyDemand) {
    status = "A resource crisis.";
    result = "Your world is struggling to meet both water and energy demand.";
    question = "Can a world recover when two essential resources become scarce?";
    observer = "I'm seeing trouble. Water and energy are both falling short of demand.";
  } else if (waterHealth < waterDemand) {
    status = "Water shortage.";
    result = "Estimated water demand is greater than the model's usable water supply.";
    question = "Could rainfall, green cover or infrastructure change the outcome?";
    observer = "The water system is under pressure. Population needs more water than this world can supply.";
  } else if (energyHealth < energyDemand) {
    status = "Energy shortage.";
    result = "Estimated energy demand is greater than the available energy.";
    question = "Could better infrastructure improve energy distribution?";
    observer = "Energy is becoming a problem. The population needs more than the system can deliver.";
  } else if (pollution > 70) {
    status = "A polluted world.";
    result = "Resource levels meet demand, but pollution is high.";
    question = "Can a world thrive if its environment keeps deteriorating?";
    observer = "Resources are available, but pollution is rising. A world can look prosperous and still be unhealthy.";
  } else if (green > 70 && pollution < 30) {
    status = "A greener world.";
    result = "High green cover and relatively low pollution improve the environmental indicators in this model.";
    question = "What would happen if the population doubled?";
    observer = "This world is looking greener and cleaner. Let's see if it can maintain that balance as it grows.";
  }

  document.getElementById("world-status").textContent = status;
  document.getElementById("world-result").textContent = result;
  document.getElementById("world-question").textContent = question;
  document.getElementById("observer-status").textContent = status;
  document.getElementById("observer-speech").textContent = observer;

  document.getElementById("scene-sky").style.background =
    pollution > 70
      ? "linear-gradient(#343744, #55505a)"
      : green > 70
      ? "linear-gradient(#102a35, #36715b)"
      : "linear-gradient(#101d35, #263e5c)";
}

function explainWorld() {
  const population = Number(document.getElementById("population").value);
  const water = Number(document.getElementById("water").value);
  const energy = Number(document.getElementById("energy").value);
  const rain = Number(document.getElementById("rain").value);
  const pollution = Number(document.getElementById("pollution").value);
  const green = Number(document.getElementById("green").value);
  const infra = Number(document.getElementById("infra").value);

  const usableWater = Math.max(0, water + rain * 0.4 + green * 0.2 - pollution * 0.3);
  const usableEnergy = energy * (0.5 + infra / 200);

  const waterDemand = population * 0.7;
  const energyDemand = population * 0.6;

  let explanation = "<h2>Let's follow the causes.</h2>";

  explanation += `<p>Population: ${population}. Estimated water demand: ${waterDemand.toFixed(1)}. Energy demand: ${energyDemand.toFixed(1)}.</p>`;
  explanation += `<p>Rainfall adds to the water indicator. Green cover also contributes. Pollution reduces it.</p>`;
  explanation += `<p>Model water availability: ${usableWater.toFixed(1)}. Model energy availability: ${usableEnergy.toFixed(1)}.</p>`;

  explanation += usableWater < waterDemand
    ? "<p>Water availability is below estimated demand. This creates a shortage.</p>"
    : "<p>Water availability meets estimated demand.</p>";

  explanation += usableEnergy < energyDemand
    ? "<p>Energy availability is below estimated demand. This creates an energy shortage.</p>"
    : "<p>Energy availability meets estimated demand.</p>";

  explanation += "<h3>Try changing one factor.</h3><p>Can you improve the result without reducing the population?</p>";

  const panel = document.getElementById("world-explanation");
  panel.innerHTML = explanation;
  panel.style.display = "block";
}
function setScenario(scenario) {
  const scenarios = {
    drought: {
      population: 65,
      water: 35,
      energy: 60,
      rain: 10,
      pollution: 45,
      green: 30,
      infra: 50
    },

    urbanisation: {
      population: 90,
      water: 55,
      energy: 50,
      rain: 40,
      pollution: 70,
      green: 25,
      infra: 35
    },

    green: {
      population: 55,
      water: 65,
      energy: 65,
      rain: 65,
      pollution: 15,
      green: 90,
      infra: 75
    }
  };

  const selected = scenarios[scenario];
  if (!selected) return;

  Object.keys(selected).forEach(factor => {
  const slider = document.getElementById(factor);

  slider.value = selected[factor];

  slider.dispatchEvent(new Event("input", { bubbles: true }));
  slider.dispatchEvent(new Event("change", { bubbles: true }));
});

  updateSimulation();

  const panel = document.getElementById("world-explanation");
  panel.style.display = "block";

  explainWorld();

  document.getElementById("observer-speech").textContent =
    scenario === "drought"
      ? "I've triggered a drought. Rainfall has fallen. Watch how water availability struggles to meet demand."
      : scenario === "urbanisation"
      ? "The city is growing rapidly. Population is rising faster than infrastructure. Can the system keep up?"
      : "I've changed the world towards a greener future. Pollution is down and green cover is up. Let's see the results.";
}