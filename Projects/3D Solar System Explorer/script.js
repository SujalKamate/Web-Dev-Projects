
const planets = {
  Mercury: {
    description: "The smallest planet in our solar system. It has a rocky surface and extreme temperatures."
  },
  Venus: {
    description: "A hot world covered by thick clouds. Venus has the hottest surface of any planet."
  },
  Earth: {
    description: "Our home planet, the only known world to support life. It has oceans, continents and a protective atmosphere."
  },
  Mars: {
    description: "The Red Planet. Scientists study Mars to understand its ancient environment and search for signs of past life."
  },
  Jupiter: {
    description: "The largest planet in our solar system. It is a gas giant with enormous storms."
  },
  Saturn: {
    description: "A beautiful gas giant famous for its spectacular rings made mostly of ice and rock."
  },
  Uranus: {
    description: "An ice giant that rotates on its side. Its atmosphere gives it a blue-green appearance."
  },
  Neptune: {
    description: "A distant ice giant with powerful winds and a deep blue atmosphere."
  }
};

const planetButtons = document.querySelectorAll(".planet");
const planetName = document.getElementById("planetName");
const planetDescription = document.getElementById("planetDescription");
const pauseButton = document.getElementById("pauseButton");
const resetButton = document.getElementById("resetButton");

function showPlanet(name) {
  const planet = planets[name];

  if (!planet) {
    return;
  }

  planetName.textContent = name;
  planetDescription.textContent = planet.description;
}

planetButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedPlanet = button.dataset.planet;

    showPlanet(selectedPlanet);

    planetButtons.forEach((planet) => {
      planet.setAttribute("aria-pressed", "false");
    });

    button.setAttribute("aria-pressed", "true");
  });
});

pauseButton.addEventListener("click", () => {
  const isPaused = document.body.classList.toggle("paused");

  pauseButton.textContent = isPaused
    ? "Resume Orbit"
    : "Pause Orbit";
});

resetButton.addEventListener("click", () => {
  showPlanet("Earth");

  document.body.classList.remove("paused");
  pauseButton.textContent = "Pause Orbit";

  planetButtons.forEach((button) => {
    button.setAttribute("aria-pressed", "false");
  });

  const earthButton = document.querySelector('[data-planet="Earth"]');

  if (earthButton) {
    earthButton.setAttribute("aria-pressed", "true");
  }
});

showPlanet("Earth");
