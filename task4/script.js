const audio = document.getElementById('audio');
const playBtn = document.getElementById('playBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const title = document.getElementById('title');
const artist = document.getElementById('artist');
const coverImg = document.getElementById('coverImg');
const albumArt = document.getElementById('albumArt');
const progressWrapper = document.getElementById('progressWrapper');
const progressBar = document.getElementById('progressBar');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');
const volumeSlider = document.getElementById('volumeSlider');
const muteBtn = document.getElementById('muteBtn');
const shuffleBtn = document.getElementById('shuffleBtn');
const repeatBtn = document.getElementById('repeatBtn');
const playlistEl = document.getElementById('playlist');
const audioUpload = document.getElementById('audioUpload');
const themeToggle = document.getElementById('themeToggle');

let isPlaying = false;
let isShuffle = false;
let isRepeat = false;
let currentSongIndex = 0;

let songs = [
    { title: "Summer Walk", artist: "Olexy", src: "https://cdn.pixabay.com/download/audio/2022/01/21/audio_31743c58be.mp3", cover: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&q=80" },
    { title: "Lofi Study", artist: "FASSounds", src: "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3", cover: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=400&q=80" },
    { title: "Chill Abstract", artist: "Coma-Media", src: "https://cdn.pixabay.com/download/audio/2022/03/15/audio_27edabccf3.mp3", cover: "https://images.unsplash.com/photo-1493225457124-a1a2a5f5f924?w=400&q=80" }
];

function init() { loadSong(songs[currentSongIndex]); renderPlaylist(); }

function loadSong(song) {
    title.innerText = song.title;
    artist.innerText = song.artist;
    audio.src = song.src;
    if(song.cover) coverImg.src = song.cover;
    document.querySelectorAll('.song-item').forEach((item, index) => {
        item.classList.toggle('active', index === currentSongIndex);
    });
}

function renderPlaylist() {
    playlistEl.innerHTML = '';
    songs.forEach((song, index) => {
        const li = document.createElement('li');
        li.classList.add('song-item');
        if (index === currentSongIndex) li.classList.add('active');
        li.innerHTML = `
            <img src="${song.cover || 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=100&q=80'}" alt="cover" class="song-item-img">
            <div class="song-item-info">
                <div class="song-item-title">${song.title}</div>
                <div class="song-item-artist">${song.artist}</div>
            </div>`;
        li.addEventListener('click', () => { currentSongIndex = index; loadSong(songs[currentSongIndex]); playSong(); });
        playlistEl.appendChild(li);
    });
}

function playSong() {
    isPlaying = true; playBtn.innerHTML = '<i class="fas fa-pause"></i>';
    albumArt.classList.add('playing'); audio.play();
}

function pauseSong() {
    isPlaying = false; playBtn.innerHTML = '<i class="fas fa-play"></i>';
    albumArt.classList.remove('playing'); audio.pause();
}

playBtn.addEventListener('click', () => isPlaying ? pauseSong() : playSong());

function prevSong() {
    currentSongIndex = currentSongIndex - 1 < 0 ? songs.length - 1 : currentSongIndex - 1;
    loadSong(songs[currentSongIndex]); if (isPlaying) playSong();
}

function nextSong() {
    if (isShuffle) {
        let newIndex; do { newIndex = Math.floor(Math.random() * songs.length); } while (newIndex === currentSongIndex && songs.length > 1);
        currentSongIndex = newIndex;
    } else {
        currentSongIndex = (currentSongIndex + 1) % songs.length;
    }
    loadSong(songs[currentSongIndex]); if (isPlaying) playSong();
}

prevBtn.addEventListener('click', prevSong);
nextBtn.addEventListener('click', nextSong);

audio.addEventListener('timeupdate', (e) => {
    const { duration, currentTime } = e.srcElement;
    if (duration) progressBar.style.width = `${(currentTime / duration) * 100}%`;
    const formatTime = time => `${Math.floor(time / 60)}:${Math.floor(time % 60).toString().padStart(2, '0')}`;
    if (duration) durationEl.innerText = formatTime(duration);
    currentTimeEl.innerText = formatTime(currentTime);
});

progressWrapper.addEventListener('click', function(e) {
    audio.currentTime = (e.offsetX / this.clientWidth) * audio.duration;
});

audio.addEventListener('ended', () => isRepeat ? (audio.currentTime = 0, playSong()) : nextSong());

volumeSlider.addEventListener('input', (e) => {
    audio.volume = e.target.value;
    muteBtn.innerHTML = audio.volume === 0 ? '<i class="fas fa-volume-mute"></i>' : audio.volume < 0.5 ? '<i class="fas fa-volume-down"></i>' : '<i class="fas fa-volume-up"></i>';
});

muteBtn.addEventListener('click', () => {
    audio.volume = audio.volume > 0 ? 0 : 1;
    volumeSlider.value = audio.volume;
    muteBtn.innerHTML = audio.volume === 0 ? '<i class="fas fa-volume-mute"></i>' : '<i class="fas fa-volume-up"></i>';
});

shuffleBtn.addEventListener('click', () => { isShuffle = !isShuffle; shuffleBtn.classList.toggle('active'); });
repeatBtn.addEventListener('click', () => { isRepeat = !isRepeat; repeatBtn.classList.toggle('active'); });

themeToggle.addEventListener('click', () => {
    const isLight = document.body.getAttribute('data-theme') === 'light';
    document.body.toggleAttribute('data-theme', !isLight);
    document.body.setAttribute('data-theme', isLight ? '' : 'light');
    themeToggle.innerHTML = isLight ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
});

audioUpload.addEventListener('change', (e) => {
    Array.from(e.target.files).filter(f => f.type.startsWith('audio/')).forEach(file => {
        songs.push({ title: file.name.replace(/\.[^/.]+$/, ""), artist: "Local Device", src: URL.createObjectURL(file), cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&q=80" });
    });
    renderPlaylist();
});

init();
