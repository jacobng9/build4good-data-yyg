// Game Constants
const MAX_ROUNDS = 5;
const MAX_SCORE_PER_ROUND = 5000;
const SCORE_FALLOFF_DISTANCE = 4000; // miles

// Game State
let currentRound = 1;
let totalScore = 0;
let currentMeteorite = null;

// Maps
let satelliteMap = null;
let guessMap = null;
let playerGuessMarker = null;
let actualLocationMarker = null;
let guessLine = null;

// Initialize on DOM Load
document.addEventListener("DOMContentLoaded", () => {
    initGameMaps();
});

function initGameMaps() {
    // 1. Initialize the big fullscreen Satellite Map (Restricted zoom range)
    satelliteMap = L.map('satellite-map', {
        zoomControl: false,
        attributionControl: false, // Cleaner UI
        scrollWheelZoom: true, // Allow mouse scroll
        doubleClickZoom: true,
        touchZoom: true,
        boxZoom: true,
        minZoom: 12, // Prevents zooming out too far to see full countries/continents
        maxZoom: 18  // Prevents zooming in past the satellite imagery resolution
    }).setView([0, 0], 4);

    // Add Esri World Imagery (High Res Satellite, Free, No API Key)
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 19
    }).addTo(satelliteMap);

    // 2. Initialize the mini-map for guessing
    guessMap = L.map('guess-map', {
        zoomControl: true,
        attributionControl: false,
        scrollWheelZoom: true
    }).setView([20, 0], 1);

    // Add a dark map baselayer to fit the space theme
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}{r}.png', {
        subdomains: 'abcd',
        maxZoom: 20
    }).addTo(guessMap);

    // Handle clicks on guess map
    guessMap.on('click', (e) => {
        placePlayerGuess(e.latlng);
    });

    startRound();
}

function startRound() {
    document.getElementById('round-display').innerText = `${currentRound}/${MAX_ROUNDS}`;
    document.getElementById('btn-guess').disabled = true;

    // Pick a random meteorite from the curated_meteorites.js payload
    const randomIndex = Math.floor(Math.random() * curatedMeteorites.length);
    currentMeteorite = curatedMeteorites[randomIndex];

    // Set the satellite map to the meteorite location
    // Zoom levels 15-16 bring you much closer to the ground
    const randomZoom = Math.floor(Math.random() * 2) + 15; // 15 or 16
    satelliteMap.setView([currentMeteorite.lat, currentMeteorite.lng], randomZoom);

    // Reset Guess Map
    if (playerGuessMarker) guessMap.removeLayer(playerGuessMarker);
    if (actualLocationMarker) guessMap.removeLayer(actualLocationMarker);
    if (guessLine) guessMap.removeLayer(guessLine);
    playerGuessMarker = null;

    guessMap.setView([20, 0], 1);
}

// Leaflet icon configs
const guessIcon = L.divIcon({
    className: 'custom-div-icon',
    html: "<div style='background-color:#00f0ff; width:12px; height:12px; border-radius:50%; border:2px solid white;'></div>",
    iconSize: [12, 12],
    iconAnchor: [6, 6]
});

const actualIcon = L.divIcon({
    className: 'custom-div-icon',
    html: "<div style='background-color:#ff3366; width:12px; height:12px; border-radius:50%; border:2px solid white;'></div>",
    iconSize: [12, 12],
    iconAnchor: [6, 6]
});

function placePlayerGuess(latLng) {
    if (!playerGuessMarker) {
        playerGuessMarker = L.marker(latLng, { icon: guessIcon }).addTo(guessMap);
    } else {
        playerGuessMarker.setLatLng(latLng);
    }

    document.getElementById('btn-guess').disabled = false;
}

// Haversine formula
function getDistanceMiles(lat1, lon1, lat2, lon2) {
    const R = 3958.8; // Radius of the earth in miles
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const d = R * c;
    return d;
}

function deg2rad(deg) {
    return deg * (Math.PI / 180);
}

function calculateScore(distanceMiles) {
    if (distanceMiles > SCORE_FALLOFF_DISTANCE) return 0;
    const score = MAX_SCORE_PER_ROUND * Math.exp(- (distanceMiles * 5) / SCORE_FALLOFF_DISTANCE);
    return Math.floor(score);
}

document.getElementById('btn-guess').addEventListener('click', () => {
    if (!playerGuessMarker || !currentMeteorite) return;

    const guessPos = playerGuessMarker.getLatLng();
    const actualLat = currentMeteorite.lat;
    const actualLng = currentMeteorite.lng;

    // Draw the actual location
    actualLocationMarker = L.marker([actualLat, actualLng], { icon: actualIcon }).addTo(guessMap);

    // Draw line
    guessLine = L.polyline([[guessPos.lat, guessPos.lng], [actualLat, actualLng]], {
        color: '#ffffff',
        weight: 2,
        opacity: 0.5,
        dashArray: '5, 5'
    }).addTo(guessMap);

    // Auto-zoom map to fit both guess and actual
    guessMap.fitBounds(guessLine.getBounds(), { padding: [30, 30] });

    // Calculate Score
    const distanceMiles = getDistanceMiles(guessPos.lat, guessPos.lng, actualLat, actualLng);
    const score = calculateScore(distanceMiles);
    totalScore += score;

    // Update Score UI
    document.getElementById('score-display').innerText = totalScore.toLocaleString();

    // Populate Modals
    document.getElementById('result-distance-value').innerText = Math.round(distanceMiles).toLocaleString();
    document.getElementById('result-score-value').innerText = score.toLocaleString();

    if (score > 4000) document.getElementById('result-title').innerText = "Perfect Drop!";
    else if (score > 2000) document.getElementById('result-title').innerText = "Solid Estimate";
    else if (score > 500) document.getElementById('result-title').innerText = "Far Off";
    else document.getElementById('result-title').innerText = "Lost in Space";

    // Populate Facts
    document.getElementById('fact-name').innerText = currentMeteorite.name;
    document.getElementById('fact-mass').innerText = currentMeteorite.mass.toLocaleString();
    document.getElementById('fact-year').innerText = currentMeteorite.year;
    document.getElementById('fact-class').innerText = currentMeteorite.type;
    
    // Populate Fun Facts
    document.getElementById('fact-rank').innerText = currentMeteorite.rank;
    
    // Add logic to make "Fell" or "Found" sound natural in the sentence
    let statusText = currentMeteorite.status === "Fell" ? "Observed Falling" : "Found Later";
    document.getElementById('fact-status').innerText = statusText;
    
    document.getElementById('fact-year-count').innerText = currentMeteorite.yearCount.toLocaleString();
    document.getElementById('fact-nearby-count').innerText = currentMeteorite.nearbyCount.toLocaleString();

    document.getElementById('modal-result').classList.remove('hidden');
    document.getElementById('guess-widget').style.pointerEvents = 'none';
});

document.getElementById('btn-next').addEventListener('click', () => {
    document.getElementById('modal-result').classList.add('hidden');
    document.getElementById('guess-widget').style.pointerEvents = 'auto';

    currentRound++;
    if (currentRound > MAX_ROUNDS) {
        showGameOver();
    } else {
        startRound();
    }
});

function showGameOver() {
    document.getElementById('final-score-value').innerText = totalScore.toLocaleString();

    let msg = "";
    if (totalScore > 20000) msg = "Astounding effort, Commander!";
    else if (totalScore > 10000) msg = "Not bad for a terrestrial.";
    else msg = "You clearly need a better astrolabe.";

    document.getElementById('gameover-message').innerText = msg;
    document.getElementById('modal-gameover').classList.remove('hidden');
}

document.getElementById('btn-restart').addEventListener('click', () => {
    document.getElementById('modal-gameover').classList.add('hidden');
    currentRound = 1;
    totalScore = 0;
    document.getElementById('score-display').innerText = "0";
    startRound();
});
