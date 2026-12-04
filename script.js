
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
