// I used the campus map to choose the buildings. Each box is an approximate
// answer area around a building, so the player can aim for more than one point.
const locations = [
  { name: "C.R. Johnson Auditorium", bounds: { north: 34.24155, south: 34.24131, west: -118.52910, east: -118.52878 } },
  { name: "Bayramian Hall", bounds: { north: 34.24047, south: 34.24015, west: -118.53125, east: -118.53035 } },
  { name: "Arbor Grill", bounds: { north: 34.24131, south: 34.24105, west: -118.52982, east: -118.52950 } },
  { name: "Valera Hall", bounds: { north: 34.23996, south: 34.23954, west: -118.53248, east: -118.53178 } },
  { name: "Bookstein Hall", bounds: { north: 34.24224, south: 34.24166, west: -118.53091, east: -118.53023 } }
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
  updateTime();
  timer = setInterval(updateTime, 1000);
  showQuestion();
}

function showQuestion() {
  // I clear the last answer when the player moves on, so they can first see what they missed.
  if (highlight) highlight.setMap(null);
  document.getElementById("round").textContent = "Round " + (round + 1) + " of " + locations.length;
  question.textContent = "Find " + locations[round].name;
  feedback.textContent = "Double-click its building on the map.";
  action.hidden = true;
  acceptingGuess = true;
}

function checkAnswer(event) {
  // I allow one guess per round. Extra double-clicks during feedback cannot change the score.
  if (!acceptingGuess || !event.latLng) return;
  acceptingGuess = false;

  // I turn the four edges of this building into a Google Maps boundary.
  // contains() checks whether the latitude AND longitude of the double-click
  // fall inside that box. A click on its edge counts too.
  const bounds = new google.maps.LatLngBounds(locations[round].bounds);
  const correct = bounds.contains(event.latLng);
  if (correct) score++;
  scoreLabel.textContent = score + "/" + locations.length;

  // I draw the same box I checked so the player sees exactly where a guess counts.
  const color = correct ? "#187442" : "#ba2738";
  highlight = new google.maps.Rectangle({
    map, bounds, clickable: false, strokeColor: color, strokeWeight: 3,
    fillColor: color, fillOpacity: 0.45
  });
  feedback.textContent = correct ? "Correct! The building is outlined in green."
    : "Incorrect. The building is outlined in red.";
  round++;
  action.hidden = false;
  if (round === locations.length) {
    // I stop on the fifth guess and read the clock once more to capture the finish time.
    clearInterval(timer);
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
    center: { lat: 34.2409, lng: -118.5306 }, zoom: 17, tilt: 0,
    mapTypeId: "satellite", gestureHandling: "none", disableDefaultUI: true,
    disableDoubleClickZoom: true, keyboardShortcuts: false, clickableIcons: false
  });
  // I fit all five answer boxes again if the window changes size.
  const campus = new google.maps.LatLngBounds();
  for (const location of locations) campus.union(new google.maps.LatLngBounds(location.bounds));
  function fitCampus() { map.fitBounds(campus, 25); }
  fitCampus();
  window.addEventListener("resize", fitCampus);
  map.addListener("dblclick", checkAnswer);
  feedback.textContent = "Press Start game when you’re ready.";
  action.disabled = false;
  action.onclick = startGame;
}

function mapUnavailable() {
  clearInterval(timer);
  acceptingGuess = false;
  action.disabled = true;
  feedback.textContent = "Google Maps could not load. Check the connection and browser key, then reload.";
}

// I only request Google Maps after a key is set so setup problems have a clear message.
if (MAPS_BROWSER_KEY.trim()) {
  window.gm_authFailure = mapUnavailable;
  const script = document.createElement("script");
  script.src = "https://maps.googleapis.com/maps/api/js?loading=async&callback=initMap&key=" + encodeURIComponent(MAPS_BROWSER_KEY);
  script.async = true;
  script.onerror = mapUnavailable;
  document.head.appendChild(script);
} else {
  feedback.textContent = "Add your Google Maps browser key to config.js, then reload to play.";
}
