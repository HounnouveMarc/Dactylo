// Charger la playlist
const playlist = [
    '../Zik/track1.m4a',
    '../Zik/track2.mp3',
    '../Zik/track3.mp3',
    '../Zik/track4.mp3',
    '../Zik/track5.mp3'

];

let currentSongIndex = 0;
let audio = new Audio(playlist[currentSongIndex]);

// Fonction pour jouer la musique
function playMusic() {
    if (!audio) return;
    
    audio.play().catch(error => console.error("Erreur lecture musique :", error));

    // Jouer la musique suivante à la fin de la chanson actuelle
    audio.addEventListener('ended', () => {
        currentSongIndex = (currentSongIndex + 1) % playlist.length;
        audio.src = playlist[currentSongIndex];
        audio.play();
    });
}

// Fonction pour arrêter la musique
function stopMusic() {
    if (audio) {
        audio.pause();
        audio.currentTime = 0; // Remettre à zéro
    }
}
