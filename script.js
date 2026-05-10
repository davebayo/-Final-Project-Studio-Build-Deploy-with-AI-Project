// UI Elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const coverImage = document.getElementById('coverImage');
const songTitle = document.getElementById('songTitle');
const artistName = document.getElementById('artistName');
const audioPlayer = document.getElementById('audioPlayer');
const playBtn = document.getElementById('playBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const progressContainer = document.getElementById('progressContainer');
const progressBar = document.getElementById('progressBar');
const tracksScroll = document.getElementById('tracksScroll');

// State Variables
let currentTracks = [];
let currentTrackIndex = 0;
let isPlaying = false;

// Note on Deezer API: Browsers block direct Deezer API calls due to CORS. 
// We use a free CORS proxy here to make it work seamlessly in the browser.
const CORS_PROXY = "https://corsproxy.io/?";
const DEEZER_API_URL = "https://api.deezer.com/search?q=";

// Fetch Songs
async function fetchSongs(query) {
    try {
        const response = await fetch(`${CORS_PROXY}${encodeURIComponent(DEEZER_API_URL + query)}`);
        const data = await response.json();
        
        if (data.data && data.data.length > 0) {
            currentTracks = data.data;
            renderTopTracks();
            loadTrack(0);
        } else {
            alert("No tracks found!");
        }
    } catch (error) {
        console.error("Error fetching data:", error);
        alert("Failed to load tracks. The CORS proxy might be temporarily down.");
    }
}

// Render the Horizontal Scroll Section
function renderTopTracks() {
    tracksScroll.innerHTML = '';
    
    // Take the top 5 tracks
    const topTracks = currentTracks.slice(0, 5);
    
    topTracks.forEach((track, index) => {
        const card = document.createElement('div');
        card.className = 'track-card';
        card.innerHTML = `
            <img src="${track.album.cover_medium}" alt="${track.title}">
            <h4>${track.title}</h4>
            <p>${track.artist.name}</p>
        `;
        
        // Play track when clicked
        card.addEventListener('click', () => loadTrack(index));
        tracksScroll.appendChild(card);
    });
}

// Load a specific track into the main player
function loadTrack(index) {
    currentTrackIndex = index;
    const track = currentTracks[currentTrackIndex];
    
    songTitle.textContent = track.title;
    artistName.textContent = track.artist.name;
    coverImage.src = track.album.cover_xl;
    audioPlayer.src = track.preview; // Deezer provides 30s previews
    
    // Reset progress bar
    progressBar.style.width = "0%";
    
    if (isPlaying) {
        audioPlayer.play();
    } else {
        // Auto-play when selecting a new track
        togglePlay();
    }
}

// Play / Pause Logic
function togglePlay() {
    if (isPlaying) {
        audioPlayer.pause();
        playBtn.textContent = '▶️';
    } else {
        audioPlayer.play();
        playBtn.textContent = '⏸';
    }
    isPlaying = !isPlaying;
}

// Next / Prev Logic
function prevTrack() {
    let newIndex = currentTrackIndex - 1;
    if (newIndex < 0) newIndex = currentTracks.length - 1;
    loadTrack(newIndex);
}

function nextTrack() {
    let newIndex = currentTrackIndex + 1;
    if (newIndex >= currentTracks.length) newIndex = 0;
    loadTrack(newIndex);
}

// Update Progress Bar
audioPlayer.addEventListener('timeupdate', () => {
    const { currentTime, duration } = audioPlayer;
    if (duration) {
        const progressPercent = (currentTime / duration) * 100;
        progressBar.style.width = `${progressPercent}%`;
    }
});

// Click on Progress Bar to seek
progressContainer.addEventListener('click', (e) => {
    const width = progressContainer.clientWidth;
    const clickX = e.offsetX;
    const duration = audioPlayer.duration;
    
    audioPlayer.currentTime = (clickX / width) * duration;
});

// Auto-play next track when preview ends
audioPlayer.addEventListener('ended', nextTrack);

// Event Listeners for UI
playBtn.addEventListener('click', togglePlay);
prevBtn.addEventListener('click', prevTrack);
nextBtn.addEventListener('click', nextTrack);

searchBtn.addEventListener('click', () => {
    const query = searchInput.value.trim();
    if (query) fetchSongs(query);
});

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const query = searchInput.value.trim();
        if (query) fetchSongs(query);
    }
});

// Load default query on startup
fetchSongs("lofi hip hop");