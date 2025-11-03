
// Countdown Timer
function countdownTimer() {
    const launchDate = new Date("2025-05-03T00:00:00").getTime();
    const now = new Date().getTime();
    const timeLeft = launchDate - now;
    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

    document.getElementById("countdown").innerHTML = `Next Launch in: ${days}d ${hours}h ${minutes}m ${seconds}s`;
}
setInterval(countdownTimer, 1000);

// Interactive Solar System
const planetsContainer = document.getElementById("planets");
// const planets = ["Mercury", "Venus", "Earth", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune"];

planets.forEach(planet => {
    let div = document.createElement("div");
    div.classList.add("planet");
    div.innerText = planet;
    planetsContainer.appendChild(div);
});

// Deep Space Communication Simulation
console.log(" Establishing Interplanetary Communication Link...");

const LIGHT_SPEED = 299792.458; // km/s
const EARTH_MARS_AVG_DISTANCE = 225000000; // km
const MARS_ATMOSPHERIC_LOSS = 0.04; // signal loss
const EARTH_TO_PROBE_DISTANCE = 14700000000; // Voyager 1 Distance in km
const RELATIVITY_FACTOR = 1.00000003; // time dilation effect
const SIGNAL_FREQUENCY = 8.4; // GHz (Deep space frequency)

// Mars Orbiter Data
function getMarsOrbiterData() {
    let timestamp = new Date().toISOString();
    let distance = EARTH_MARS_AVG_DISTANCE + (Math.sin(Date.now() / 5000000) * 5000000);
    let signalTime = (distance / LIGHT_SPEED).toFixed(6);
    let signalStrength = (100 - (distance * MARS_ATMOSPHERIC_LOSS / 10000000)).toFixed(2);
    let interference = (Math.random() * 10).toFixed(2);
    let frequencyShift = (SIGNAL_FREQUENCY * (Math.random() * 0.0001)).toFixed(6);
    let receivedFrequency = (SIGNAL_FREQUENCY - frequencyShift).toFixed(6);
    
    console.log(`
    MARS ORBITER TRANSMISSION
    --------------------------------------
    Timestamp: ${timestamp}
    Distance: ${distance.toFixed(2)} km
    Signal Delay: ${signalTime} sec
    Signal Strength: ${signalStrength} %
    Signal Interference: ${interference} dB
    Frequency Shift: -${frequencyShift} GHz
    Received Frequency: ${receivedFrequency} GHz
    `);
}



// Planetary Signal Delay Simulator
const simulateSignalDelay = (planetName, distanceKM, qFactor) => {
    const DSC = 299792.458;
    
    // Advanced signal delay calculation
    const noise = Math.sin(distanceKM % 360) * 0.0001; 
    const gravityDistortion = 1 + (qFactor - 1) * 0.1;
  
    const delay = ((distanceKM * qFactor * gravityDistortion) / DSC) + noise;
    return delay.toFixed(3);
  };
  
  const signalPlanets = [
    { name: "Mercury", distance: 91918469, qFactor: 1.0001 },
    { name: "Venus", distance: 41400000, qFactor: 1.0001 },
    { name: "Earth", distance: 0, qFactor: 1 },
    { name: "Mars", distance: 225000000, qFactor: 1.0002 },
    { name: "Jupiter", distance: 778500000, qFactor: 1.0003 },
    { name: "Saturn", distance: 1429000000, qFactor: 1.0004 },
    { name: "Uranus", distance: 2871000000, qFactor: 1.0005 },
    { name: "Neptune", distance: 4498000000, qFactor: 1.0006 },
    { name: "Pluto", distance: 5900000000, qFactor: 1.0007 }
  ];
  
  // Log delay values
  planets.forEach(planet => {
    const delay = simulateSignalDelay(planet.name, planet.distance, planet.qFactor);
    console.log(`Signal Delay to ${planet.name}: ${delay} sec`);
  });
  


// Deep Space Probe Communication (Voyager-1)
function deepSpaceProbeData() {
    let timestamp = new Date().toISOString();
    let signalTime = (EARTH_TO_PROBE_DISTANCE / LIGHT_SPEED).toFixed(6);
    let quantumLoss = (Math.random() * 0.0001).toFixed(6);
    let relativityDelay = (signalTime * RELATIVITY_FACTOR).toFixed(6);
    
    console.log(`
    🚀 DEEP SPACE PROBE TRANSMISSION
    --------------------------------------
    🕒 Timestamp: ${timestamp}
    📏 Distance: ${EARTH_TO_PROBE_DISTANCE.toFixed(2)} km
    ⏳ Signal Delay: ${signalTime} sec
    ⏳ Time Dilation Delay: ${relativityDelay} sec
    🔬 Quantum Signal Loss: ${quantumLoss} 
    `);
}

// Run every 5 seconds (Mars Orbiter Data)
setInterval(getMarsOrbiterData, 5000);

// Run every 15 seconds (Deep Space Probe)
setInterval(deepSpaceProbeData, 15000);

// 
// 
// Real-Time Light Time Delay Module
// const C = 299792.458;
// const MI_TO_KM = 1.60934;

  const allplanets = [
    { name: "Mercury", distance: 35983789 },
    { name: "Venus", distance: 67241235 },
    { name: "Earth", distance: 92955807 },
    { name: "Mars", distance: 141635300 },
    { name: "Jupiter", distance: 475816587 },
    { name: "Saturn", distance: 891645127 },
    { name: "Uranus", distance: 1783344000 },
    { name: "Neptune", distance: 2793957000 },
    { name: "Pluto", distance: 3669999878 }
  ];

  function createModule(planet) {
    let dist = planet.distance;

    const container = document.createElement('div');
    container.className = 'module';

    const title = document.createElement('div');
    title.className = 'planet-title';
    title.textContent = planet.name + " Module";
    container.appendChild(title);

    const createLine = (label, id) => {
      const line = document.createElement('div');
      line.className = 'line';
      const labelEl = document.createElement('span');
      labelEl.className = 'label';
      labelEl.textContent = label;
      const valEl = document.createElement('span');
      valEl.id = id;
      valEl.textContent = 'Loading...';
      line.appendChild(labelEl);
      line.appendChild(valEl);
      container.appendChild(line);
    };

    const idBase = planet.name.toLowerCase();

    createLine("Distance from Sun:", `${idBase}-distance`);
    createLine("One Way Light Time:", `${idBase}-light`);
    createLine("Length of Year:", `${idBase}-year`);
    createLine("Planet Type:", `${idBase}-type`);

    const footer = document.createElement('div');
    footer.className = 'footer';
    footer.textContent = "*Based on Jet Propulsion Laboratory light-time models (simulated)";
    container.appendChild(footer);

    document.body.appendChild(container);

    function update() {
      dist += Math.random() * 20 - 10;
      const km = dist * MI_TO_KM;
      const time = (km / C / 60).toFixed(6);
      document.getElementById(`${idBase}-distance`).textContent = `${Math.floor(dist).toLocaleString()} mi`;
      document.getElementById(`${idBase}-light`).textContent = `${time} mins`;
      document.getElementById(`${idBase}-year`).textContent = getYear(planet.name);
      document.getElementById(`${idBase}-type`).textContent = getType(planet.name);
    }

    update();
    setInterval(update, 1000);
  }

  function getYear(planet) {
    const years = {
      Mercury: "88 Earth Days",
      Venus: "225 Earth Days",
      Earth: "365 Days",
      Mars: "687 Earth Days",
      Jupiter: "4,333 Earth Days",
      Saturn: "10,759 Earth Days",
      Uranus: "30,687 Earth Days",
      Neptune: "60,190 Earth Days",
      pluto: "90,653 Earth Days"
    };
    return years[planet] || "Unknown";
  }

  function getType(planet) {
    const types = {
      Mercury: "Rocky",
      Venus: "Rocky",
      Earth: "Terrestrial",
      Mars: "Rocky",
      Jupiter: "Gas Giant",
      Saturn: "Gas Giant",
      Uranus: "Ice Giant",
      Neptune: "Ice Giant",
      Pluto: "Dwarf Planet"
    };
    return types[planet] || "Unknown";
  }

planets.forEach(createModule);



// 
// Ensure script runs after DOM is fully loaded
document.addEventListener("DOMContentLoaded", function () {
    let openBtn = document.getElementById("openBtn");
    let closeBtn = document.getElementById("closeBtn");
    let popup = document.getElementById("popup");

    // Open Popup
    openBtn.addEventListener("click", function () {
        console.log("Opening Popup..."); // Debugging
        popup.style.display = "flex";
    });

    // Close Popup
    closeBtn.addEventListener("click", function () {
        console.log("Closing Popup..."); // Debugging
        popup.style.display = "none";
    });

    // Close when clicking outside
    window.addEventListener("click", function (event) {
        if (event.target === popup) {
            console.log("Clicked Outside - Closing Popup...");
            popup.style.display = "none";
        }
    });
});

// SCROLL DOWN 
document.querySelector('.scroll-down').addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector('#home-content').scrollIntoView({
        behavior: 'smooth'
    });
});


