document.addEventListener('DOMContentLoaded', function() {
    loadBestScore();
    const columns = document.querySelectorAll('.scrolling-notes');
    const song = document.getElementById('song');
    const startButton = document.getElementById('startButton');
    const checkButton = document.getElementById('checkButton');
    const textInput = document.getElementById('textInput');
    const scoreDisplay = document.getElementById('score');
    const countdownDisplay = document.getElementById('countdown');
    const finalScoreDisplay = document.getElementById('final-score');
    const levelDisplay = document.getElementById('level');
    const retryButton = document.getElementById('retryButton');
//    const encoded = encodeURIComponent(nickname);
//    const encodedScore = encodeURIComponent(score);
    let score = 0;
    let countdown = 15; // Temps en secondes pour le compte à rebours
    let level = 1;
    let countdownInterval;
    let isGameRunning = false;

    // Simuler une base de données de mots
    const words = [
        // Français (mots courts et variés)
        "p'tit", "sûr", "déjà", "cœur", "a-t-on", "pâle", "blé", "sucré", "thé", "ça", "où", "là", 
        "tôt", "hélas", "cru", "faux", "cime", "rien", "noël", "côté", "fête", "île", "tâche", "fût", "mur",
        "pont", "sombre", "état", "beau", "sec", "mauve", "osé", "flou", "rouge", "gris", "point", "fort", "soin",
        "rôle", "âge", "vent", "ciel", "pluie", "fruit", "grand", "terre", "glace", "brise", "miel", "chaud",
        "vivre", "coute", "chic", "facile", "ferme", "grève", "bruit", "ennui", "ombre", "fer", "large", "petit",
        "rêve", "clou", "poing", "trou", "gai", "mur", "pile", "voler", "flamme", "juste", "tendre", "creux",
        "chute", "foin", "crier", "forte", "geste", "fermé", "vieux", "fable", "honte", "fou", "tarte", "danse",
        "calme", "beurre", "barre", "bête", "câble", "train", "vague", "faim", "chaîne", "tôt", "clown", "rhum",
        
        // Anglais (mots courts et variés)
        "it's", "can't", "we're", "apple", "grape", "quick", "sugar", "cloud", "faith", "ocean", "storm", "shine",
        "twist", "flame", "white", "brave", "light", "grave", "brick", "smile", "flash", "charm", "sweet", "plant",
        "green", "apple", "peace", "spice", "frost", "chair", "music", "dancer", "judge", "curve", "honor", "plain",
        "force", "chill", "stare", "block", "brick", "short", "creek", "swift", "oasis", "nerve", "chess", "tight",
        "final", "score", "spicy", "charm", "minor", "flock", "trick", "flute", "crown", "smoke", "thrive", "bliss",
        "brisk", "chest", "fancy", "piano", "stock", "truce", "youth", "worth", "spoon", "chase", "risky", "bound",
        "vivid", "raven", "flock", "haste", "flair", "proud", "blush", "spoon", "faint", "sight", "lunar", "cubic"
    ];
    

    // Fonction pour obtenir un mot aléatoire de la base de données
    function getRandomWord() {
        return words[Math.floor(Math.random() * words.length)];
    }

    // Fonction pour ajuster la difficulté
    function adjustDifficulty() {
        level++;
        levelDisplay.textContent = `Niveau : ${level}`;
        const animationDuration = 5 - (level - 1) * 0.004;  // Réduire la durée de l'animation
        document.documentElement.style.setProperty('--scroll-duration', `${animationDuration}s`);
    }


    // Fonction pour créer et ajouter des mots à chaque colonne
    function createWords() {
        columns.forEach(column => {
            column.innerHTML = ''; // Efface les mots précédents
            for (let i = 0; i < 250; i++) { // Ajustez le nombre de mots par niveau si nécessaire
                const wordElement = document.createElement('div');
                wordElement.classList.add('word');
                wordElement.textContent = getRandomWord();
                column.appendChild(wordElement);
            }
        });
    }

    // Fonction pour démarrer le jeu
    function startGame() {
        score = 0; // Réinitialiser le score
        level = 1; // Réinitialiser le niveau
        levelDisplay.textContent = `Level: ${level}`;
        scoreDisplay.textContent = `Score: ${score}`;

        // Créez les mots à chaque démarrage
        createWords();

        // Démarrer le compte à rebours
        countdown = 15; // Réinitialiser le compte à rebours
        countdownDisplay.textContent = `Time Left: ${countdown}s`;
        countdownInterval = setInterval(() => {
            countdown--;
            countdownDisplay.textContent = `Time Left: ${countdown}s`;
            if (countdown <= 0) {
                clearInterval(countdownInterval);
                stopGame(false); // Perdu
            }
        }, 1000);

        // Commencez le défilement des mots immédiatement
        startScrolling();
        
        // 🔥 Démarrer la musique immédiatement
        playMusic();
    }

    // Fonction pour démarrer le défilement des mots
    function startScrolling() {
        columns.forEach((column, colIndex) => {
            const words = column.querySelectorAll('.word');
            const columnDelay = colIndex * 1000; // Délai de 0s, 1s, 2s pour les colonnes

            words.forEach((word, wordIndex) => {
                setTimeout(() => {
                    word.style.animationPlayState = 'running';
                }, columnDelay + wordIndex * 2000); // Départ de chaque mot toutes les 2 secondes avec un décalage pour chaque colonne
            });
        });
    }

    // Fonction pour démarrer le compte à rebours
    function startCountdown() {
        countdownDisplay.textContent = `Time Left: ${countdown}s`;
        countdownInterval = setInterval(() => {
            countdown--;
            countdownDisplay.textContent = `Time Left: ${countdown}s`;
            if (countdown <= 0) {
                clearInterval(countdownInterval);
                stopGame(false); // Perdu
            }
        }, 1000);
    }

        // Fonction pour vérifier les mots
        function checkWord() {
            const inputWord = textInput.value.trim();
            if (!inputWord) return;
    
            let found = false;
    
            columns.forEach(column => {
                const words = column.querySelectorAll('.word');
                words.forEach(word => {
                    if (word.textContent.toLowerCase() === inputWord.toLowerCase() && word.style.animationPlayState === 'running') {
                        found = true;
                        word.style.color = '#ccc'; // Change la couleur du mot trouvé
                        word.style.animationPlayState = 'paused'; // Arrête le défilement du mot trouvé
                    }
                });
            });
    
            if (found) {
                score++;
                countdown += 2; // Ajouter 2 secondes au temps restant
                scoreDisplay.textContent = `Score : ${score}`;
                if (score % 15 === 0) { // Chaque 15 mots trouvés, augmenter le niveau
                    showNewLevel();
                }
            }
    
            textInput.value = ''; // Réinitialiser le champ de saisie
        }

    // Fonction pour afficher le message de nouveau niveau
    function showNewLevel() {
        clearInterval(countdownInterval); // Arrêter le compte à rebours
        columns.forEach(column => {
            const wordElement = document.createElement('div');
            wordElement.classList.add('word');
            wordElement.textContent = 'New Level';
            column.innerHTML = ''; // Efface les mots précédents
            column.appendChild(wordElement);
            wordElement.style.color = 'white'; // Change la couleur du mot trouvé
            wordElement.style.backgroundColor = 'green';
            wordElement.style.animationPlayState = 'running';
            wordElement.style.animationDuration = '10s'; // Animation sur 10 secondes
        });

        setTimeout(() => {
            adjustDifficulty();
            // Continuer le jeu avec le score actuel
            createWords();
            startCountdown();
            startScrolling();
        }, 10000); // Reprendre le jeu après 10 secondes
    }

    // Fonction pour arrêter le jeu
    function stopGame(won) {
        isGameRunning = false;
        columns.forEach(column => {
            const words = column.querySelectorAll('.word');
            words.forEach(word => {
                word.style.animationPlayState = 'paused';
            });
        });
        // 🔥 Arrêter la musique proprement
        stopMusic();

        if (won) {
            finalScoreDisplay.textContent = `Final Score: ${score}`;
        } else {
            columns.forEach(column => {
                const wordElement = document.createElement('div');
                wordElement.classList.add('word');
                wordElement.textContent = 'Lose';
                column.innerHTML = ''; // Efface les mots précédents
                column.appendChild(wordElement);
                wordElement.style.color= 'White';
                wordElement.style.backgroundColor='red'
                wordElement.style.animationPlayState = 'running';
                wordElement.style.animationDuration = '10s'; // Animation sur 10 secondes       
        
            });
        // Sauvegarder le score et vérifier si c'est un nouveau meilleur score
        const isNewBestScore = saveBestScore(score);
        if (isNewBestScore) {
            // Afficher le popup uniquement si c'est un nouveau meilleur score
            showBestScorePopup(score, '../niv.html');
        } 
          
        }
        finalScoreDisplay.style.display = 'block';
        startButton.disabled = true;
        retryButton.style.display = 'block';
        retryButton.disabled = false;
    }

    // Ajouter un écouteur d'événement pour la touche 'ENTRER'
    textInput.addEventListener('keydown', function(event) {
        if (event.key == 'Enter') {
            checkWord();
        }
    });

    // Réinitialiser le jeu quand le joueur appuie sur le bouton "Start"
    startButton.addEventListener('click', function() {
        startGame();
        startButton.disabled = true;
        retryButton.style.display = 'none';
    });

    // Réinitialiser la page quand le joueur appuie sur le bouton "Refaire une Partie"
    retryButton.addEventListener('click', function() {
        location.reload();
    });

    // Vérifiez si le mot saisi correspond à l'un des mots en cours de défilement
    checkButton.addEventListener('click', checkWord);
});

// Focntion du best score
function loadBestScore() {
    const bestScores = JSON.parse(localStorage.getItem('bestScores')) || { easy: 0, normal: 0, hard: 0 };
    document.getElementById('best-score').textContent = `Meilleur score : ${bestScores.hard}`;
}

// se déconnecter et enrégistrer le score
// Écouteur d'événement pour le bouton "Sauvegarder et Quitter"
document.getElementById('save').addEventListener('click', function() {
    // Récupérer le score actuel
    const scoreText = document.getElementById('score').textContent;
    const scoreValue = scoreText.match(/\d+/);
    const currentScore = scoreValue ? parseInt(scoreValue[0], 10) : 0;

    // Sauvegarder et afficher le popup
    saveBestScore(currentScore, 'niv.html'); // Rediriger vers niv.html
});

// Fonction pour afficher le meilleur score en grand
// Fonction pour afficher le meilleur score en grand
function showBestScorePopup(currentScore, redirectUrl) {
    const overlay = document.getElementById('overlay');
    const bestScoreDisplay = document.getElementById('best-score-display');

    // Afficher le meilleur score
    bestScoreDisplay.textContent = currentScore;

    // Afficher l'overlay et le popup
    overlay.style.display = 'block';

    // Gérer la touche "Entrer" pour fermer le popup et rediriger
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Enter') {
            overlay.style.display = 'none'; // Cacher l'overlay
        }
    });
}

// Fonction pour sauvegarder le meilleur score
function saveBestScore(currentScore) {
    const bestScores = JSON.parse(localStorage.getItem('bestScores')) || { easy: 0, normal: 0, hard: 0 };

    if (currentScore > bestScores.hard) {
        bestScores.hard = currentScore; // Mettre à jour le meilleur score
        localStorage.setItem('bestScores', JSON.stringify(bestScores)); // Sauvegarder dans localStorage
        return true; // Indiquer qu'un nouveau meilleur score a été enregistré
    }

    return false; // Indiquer que ce n'est pas un nouveau meilleur score
}
// Appeler cette fonction quand un nouveau meilleur score est enregistré
/**function saveBestScore(currentScore) {
    const bestScores = JSON.parse(localStorage.getItem('bestScores')) || { easy: 0, normal: 0, hard: 0 };

    if (currentScore > bestScores.easy) {
        bestScores.easy = currentScore;
        localStorage.setItem('bestScores', JSON.stringify(bestScores));

       // Afficher le popup
        showBestScorePopup(currentScore);
    }
}**/
