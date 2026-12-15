// I follow each building’s outside walls in order. Maps closes the last edge for me.
// Footprints © OpenStreetMap contributors, ODbL: https://www.openstreetmap.org/copyright
const locations = [
  {
    name: "C.R. Johnson Auditorium",
    path: [
      { lat: 34.2413688, lng: -118.5288360 },
      { lat: 34.2413568, lng: -118.5288709 },
      { lat: 34.2413387, lng: -118.5288774 },
      { lat: 34.2413414, lng: -118.5289415 },
      { lat: 34.2413377, lng: -118.5290063 },
      { lat: 34.2413549, lng: -118.5290112 },
      { lat: 34.2413668, lng: -118.5290459 },
      { lat: 34.2414948, lng: -118.5289980 },
      { lat: 34.2415160, lng: -118.5289866 },
      { lat: 34.2415196, lng: -118.5289014 },
      { lat: 34.2414955, lng: -118.5288869 }
    ]
  },
  {
    name: "Bayramian Hall",
    path: [
      { lat: 34.2406440, lng: -118.5307243 },
      { lat: 34.2406443, lng: -118.5301423 },
      { lat: 34.2405431, lng: -118.5301415 },
      { lat: 34.2405428, lng: -118.5301832 },
      { lat: 34.2403077, lng: -118.5301814 },
      { lat: 34.2403060, lng: -118.5304902 },
      { lat: 34.2402555, lng: -118.5304898 },
      { lat: 34.2402551, lng: -118.5305782 },
      { lat: 34.2402376, lng: -118.5305781 },
      { lat: 34.2402358, lng: -118.5309117 },
      { lat: 34.2401988, lng: -118.5309114 },
      { lat: 34.2401992, lng: -118.5308244 },
      { lat: 34.2400119, lng: -118.5308229 },
      { lat: 34.2400107, lng: -118.5310420 },
      { lat: 34.2399226, lng: -118.5310413 },
      { lat: 34.2399223, lng: -118.5311001 },
      { lat: 34.2399771, lng: -118.5311006 },
      { lat: 34.2399764, lng: -118.5312380 },
      { lat: 34.2402478, lng: -118.5312401 },
      { lat: 34.2402474, lng: -118.5313233 },
      { lat: 34.2403768, lng: -118.5313244 },
      { lat: 34.2403761, lng: -118.5314451 },
      { lat: 34.2406941, lng: -118.5314476 },
      { lat: 34.2406981, lng: -118.5307220 }
    ]
  },
  {
    name: "Arbor Grill",
    path: [
      { lat: 34.2413171, lng: -118.5297650 },
      { lat: 34.2413177, lng: -118.5295959 },
      { lat: 34.2412968, lng: -118.5295960 },
      { lat: 34.2412963, lng: -118.5295615 },
      { lat: 34.2410475, lng: -118.5295638 },
      { lat: 34.2410478, lng: -118.5297653 },
      { lat: 34.2412679, lng: -118.5297652 }
    ]
  },
  {
    name: "Valera Hall",
    path: [
      { lat: 34.2398384, lng: -118.5323208 },
      { lat: 34.2401727, lng: -118.5322458 },
      { lat: 34.2401485, lng: -118.5320888 },
      { lat: 34.2402123, lng: -118.5320748 },
      { lat: 34.2402061, lng: -118.5320348 },
      { lat: 34.2401424, lng: -118.5320488 },
      { lat: 34.2401234, lng: -118.5319248 },
      { lat: 34.2397963, lng: -118.5319978 },
      { lat: 34.2397987, lng: -118.5320138 },
      { lat: 34.2397774, lng: -118.5320138 },
      { lat: 34.2397788, lng: -118.5319738 },
      { lat: 34.2397660, lng: -118.5319738 },
      { lat: 34.2397699, lng: -118.5319555 },
      { lat: 34.2397476, lng: -118.5319563 },
      { lat: 34.2397158, lng: -118.5319566 },
      { lat: 34.2397170, lng: -118.5320158 },
      { lat: 34.2396966, lng: -118.5320158 },
      { lat: 34.2397000, lng: -118.5319998 },
      { lat: 34.2393734, lng: -118.5319268 },
      { lat: 34.2393568, lng: -118.5320368 },
      { lat: 34.2392903, lng: -118.5320228 },
      { lat: 34.2392843, lng: -118.5320628 },
      { lat: 34.2392931, lng: -118.5320648 },
      { lat: 34.2393508, lng: -118.5320768 },
      { lat: 34.2393256, lng: -118.5322448 },
      { lat: 34.2396537, lng: -118.5323168 },
      { lat: 34.2396544, lng: -118.5323118 },
      { lat: 34.2396859, lng: -118.5323188 },
      { lat: 34.2396877, lng: -118.5323068 },
      { lat: 34.2397197, lng: -118.5323088 },
      { lat: 34.2397191, lng: -118.5323258 },
      { lat: 34.2397490, lng: -118.5323261 },
      { lat: 34.2397764, lng: -118.5323268 },
      { lat: 34.2397773, lng: -118.5323058 },
      { lat: 34.2398045, lng: -118.5323078 },
      { lat: 34.2398060, lng: -118.5323168 },
      { lat: 34.2398368, lng: -118.5323098 }
    ]
  },
  {
    name: "Bookstein Hall",
    path: [
      { lat: 34.2421479, lng: -118.5306021 },
      { lat: 34.2421879, lng: -118.5305534 },
      { lat: 34.2421052, lng: -118.5304549 },
      { lat: 34.2420690, lng: -118.5304990 },
      { lat: 34.2417950, lng: -118.5301729 },
      { lat: 34.2417899, lng: -118.5301791 },
      { lat: 34.2417712, lng: -118.5301568 },
      { lat: 34.2417772, lng: -118.5301494 },
      { lat: 34.2417171, lng: -118.5300779 },
      { lat: 34.2416507, lng: -118.5301590 },
      { lat: 34.2416681, lng: -118.5301798 },
      { lat: 34.2416496, lng: -118.5302023 },
      { lat: 34.2416914, lng: -118.5302520 },
      { lat: 34.2416541, lng: -118.5302975 },
      { lat: 34.2415335, lng: -118.5301541 },
      { lat: 34.2414536, lng: -118.5302516 },
      { lat: 34.2414752, lng: -118.5302772 },
      { lat: 34.2414683, lng: -118.5302855 },
      { lat: 34.2418613, lng: -118.5307531 },
      { lat: 34.2418624, lng: -118.5307644 },
      { lat: 34.2418699, lng: -118.5307813 },
      { lat: 34.2418798, lng: -118.5307981 },
      { lat: 34.2418961, lng: -118.5308188 },
      { lat: 34.2419099, lng: -118.5308316 },
      { lat: 34.2419238, lng: -118.5308420 },
      { lat: 34.2419350, lng: -118.5308481 },
      { lat: 34.2419408, lng: -118.5308497 },
      { lat: 34.2420943, lng: -118.5310370 },
      { lat: 34.2421005, lng: -118.5310296 },
      { lat: 34.2421196, lng: -118.5310528 },
      { lat: 34.2422386, lng: -118.5309115 },
      { lat: 34.2423554, lng: -118.5310540 },
      { lat: 34.2424364, lng: -118.5309577 },
      { lat: 34.2424158, lng: -118.5309326 },
      { lat: 34.2424207, lng: -118.5309267 }
    ]
  }
];

const action = document.getElementById("action");
const feedback = document.getElementById("feedback");
const question = document.getElementById("prompt");
const clock = document.getElementById("time");
const scoreLabel = document.getElementById("score");
let map, highlight, timer, startTime;
let round = 0;
let score = 0;
let acceptingGuess = false;

function updateTime() {
  // I subtract the start time from the current time because the browser can
  // delay an interval when someone switches tabs. The elapsed time still counts.
  const seconds = Math.floor((Date.now() - startTime) / 1000);
  const minutes = Math.floor(seconds / 60);
  clock.textContent = minutes + ":" + String(seconds % 60).padStart(2, "0");
}

function startGame() {
  round = 0;
  score = 0;
  scoreLabel.textContent = "0/" + locations.length;
  // I start timing when the player presses Start so map loading time is excluded.
  startTime = Date.now();
  clock.classList.add("running");
  updateTime();
  timer = setInterval(updateTime, 1000);
  showQuestion();
}

function showQuestion() {
  // I clear the last answer when the player moves on, so they can first see what they missed.
  if (highlight) highlight.setMap(null);
  scoreLabel.classList.remove("earned");
  document.getElementById("round").textContent = "Round " + (round + 1) + " of " + locations.length;
  // I keep "Find" small so the building name is the first thing the player sees.
  const building = document.createElement("strong");
  building.className = "target-name";
  building.textContent = locations[round].name;
  question.replaceChildren("Find ", building);
  feedback.textContent = "Double-click its building on the map.";
  action.hidden = true;
  acceptingGuess = true;
}

function checkAnswer(event) {
  // I allow one guess per round. Extra double-clicks during feedback cannot change the score.
  if (!acceptingGuess || !event.latLng) return;
  acceptingGuess = false;

  // I make the building's outline first, so angled wings and corners count correctly.
  highlight = new google.maps.Polygon({ paths: locations[round].path, clickable: false });
  // I test the actual double-click against that outline. I also count a click
  // directly on a wall, so the player can aim anywhere inside or on the edge.
  const polygon = google.maps.geometry.poly;
  const correct = polygon.containsLocation(event.latLng, highlight)
    || polygon.isLocationOnEdge(event.latLng, highlight);
  if (correct) {
    score++;
    // I give the score a quick pop when the player earns a point.
    scoreLabel.classList.add("earned");
  }
  scoreLabel.textContent = score + "/" + locations.length;

  // I draw the same outline I checked so the player sees exactly where a guess counts.
  // I use bright green and red with a thick edge so both results stand out over rooftops.
  const color = correct ? "#39ff14" : "#ff3030";
  highlight.setOptions({
    strokeColor: color,
    strokeWeight: 4,
    fillColor: color,
    fillOpacity: 0.35
  });
  highlight.setMap(map);
  feedback.textContent = correct ? "Correct! The building is outlined in green."
    : "Incorrect. The building is outlined in red.";
  round++;
  action.hidden = false;
  if (round === locations.length) {
    // I stop on the fifth guess and read the clock once more to capture the finish time.
    clearInterval(timer);
    clock.classList.remove("running");
    updateTime();
    question.textContent = "You found " + score + " of " + locations.length + " in " + clock.textContent + ".";
    action.textContent = "Play again";
    action.onclick = startGame;
  } else {
    action.textContent = "Next location";
    action.onclick = showQuestion;
  }
}

function initMap() {
  // I use satellite view to show rooftops. I turn off gestures, shortcuts and
  // controls so a double-click guesses a location without moving the map.
  map = new google.maps.Map(document.getElementById("map"), {
    center: { lat: 34.23995, lng: -118.52755 }, zoom: 17, tilt: 0,
    isFractionalZoomEnabled: true,
    mapTypeId: "satellite", gestureHandling: "none", disableDefaultUI: true,
    disableDoubleClickZoom: true, keyboardShortcuts: false, clickableIcons: false
  });
  // I use the marked campus area, from Nordhoff up to the playing fields.
  // The west edge includes both wings of Valera Hall so every answer is playable.
  const campus = { south: 34.2353, north: 34.2446, west: -118.53255, east: -118.52255 };
  function fitCampus() { map.fitBounds(campus, 0); }
  fitCampus();
  window.addEventListener("resize", fitCampus);
  map.addListener("dblclick", checkAnswer);
  feedback.textContent = "Press Start game when you're ready.";
  action.disabled = false;
  action.onclick = startGame;
}

function mapUnavailable() {
  clearInterval(timer);
  clock.classList.remove("running");
  acceptingGuess = false;
  action.disabled = true;
  feedback.textContent = "Google Maps could not load. Check the connection and browser key, then reload.";
}

// I only request Google Maps after a key is set so setup problems have a clear message.
if (MAPS_BROWSER_KEY.trim()) {
  window.gm_authFailure = mapUnavailable;
  const script = document.createElement("script");
  script.src = "https://maps.googleapis.com/maps/api/js?libraries=geometry&loading=async&callback=initMap&key=" + encodeURIComponent(MAPS_BROWSER_KEY);
  script.async = true;
  script.onerror = mapUnavailable;
  document.head.appendChild(script);
} else {
  feedback.textContent = "Add your Google Maps browser key to config.js, then reload to play.";
}
