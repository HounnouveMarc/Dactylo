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
    let countdown = 180; // Temps en secondes pour le compte à rebours
    let level = 1;
    let countdownInterval;
    let isGameRunning = false;

    // Simuler une base de données de mots
    const words = [
        // Français
        'chat', 'chien', 'maison', 'soleil', 'lune', 'fleur', 'arbre', 'eau', 'feu', 'ciel',
        'terre', 'vent', 'nuit', 'jour', 'rue', 'ville', 'porte', 'fenêtre', 'table', 'chaise',
        'livre', 'stylo', 'crayon', 'papier', 'école', 'enfant', 'parent', 'ami', 'frère', 'sœur',
        'père', 'mère', 'famille', 'animal', 'oiseau', 'poisson', 'fruit', 'légume', 'pain', 'fromage',
        'lait', 'sucre', 'sel', 'poivre', 'riz', 'pâtes', 'viande', 'poisson', 'salade', 'tomate',
        'pomme', 'banane', 'orange', 'raisin', 'fraise', 'cerise', 'citron', 'melon', 'pastèque', 'kiwi',
        'ananas', 'mangue', 'pêche', 'abricot', 'prune', 'framboise', 'myrtille', 'noix', 'amande', 'noisette',
        'chocolat', 'gâteau', 'bonbon', 'glace', 'café', 'thé', 'jus', 'bière', 'vin', 'eau',
        'soda', 'limonade', 'sirop', 'miel', 'confiture', 'beurre', 'huile', 'vinaigre', 'moutarde', 'ketchup',
        'mayonnaise', 'sauce', 'épice', 'herbe', 'fleur', 'plante', 'jardin', 'parc', 'forêt', 'montagne',
        'rivière', 'lac', 'mer', 'océan', 'plage', 'sable', 'pierre', 'roche', 'nuage', 'pluie',
        'neige', 'glace', 'vent', 'tempête', 'éclair', 'tonnerre', 'arc', 'ciel', 'étoile', 'planète',
        'lune', 'soleil', 'terre', 'univers', 'galaxie', 'espace', 'temps', 'heure', 'minute', 'seconde',
        'jour', 'semaine', 'mois', 'année', 'siècle', 'histoire', 'géographie', 'maths', 'science', 'art',
        'musique', 'danse', 'théâtre', 'cinéma', 'photo', 'peinture', 'dessin', 'sculpture', 'livre', 'roman',
        'poésie', 'histoire', 'conte', 'fable', 'proverbe', 'citation', 'phrase', 'mot', 'lettre', 'alphabet',
        'nombre', 'chiffre', 'calcul', 'addition', 'soustraction', 'multiplication', 'division', 'équation', 'problème', 'solution',
    
        // Anglais
        'cat', 'dog', 'house', 'sun', 'moon', 'flower', 'tree', 'water', 'fire', 'sky',
        'earth', 'wind', 'night', 'day', 'street', 'city', 'door', 'window', 'table', 'chair',
        'book', 'pen', 'pencil', 'paper', 'school', 'child', 'parent', 'friend', 'brother', 'sister',
        'father', 'mother', 'family', 'animal', 'bird', 'fish', 'fruit', 'vegetable', 'bread', 'cheese',
        'milk', 'sugar', 'salt', 'pepper', 'rice', 'pasta', 'meat', 'fish', 'salad', 'tomato',
        'apple', 'banana', 'orange', 'grape', 'strawberry', 'cherry', 'lemon', 'melon', 'watermelon', 'kiwi',
        'pineapple', 'mango', 'peach', 'apricot', 'plum', 'raspberry', 'blueberry', 'nut', 'almond', 'hazelnut',
        'chocolate', 'cake', 'candy', 'ice', 'coffee', 'tea', 'juice', 'beer', 'wine', 'water',
        'soda', 'lemonade', 'syrup', 'honey', 'jam', 'butter', 'oil', 'vinegar', 'mustard', 'ketchup',
        'mayonnaise', 'sauce', 'spice', 'herb', 'flower', 'plant', 'garden', 'park', 'forest', 'mountain',
        'river', 'lake', 'sea', 'ocean', 'beach', 'sand', 'stone', 'rock', 'cloud', 'rain',
        'snow', 'ice', 'wind', 'storm', 'lightning', 'thunder', 'bow', 'sky', 'star', 'planet',
        'moon', 'sun', 'earth', 'universe', 'galaxy', 'space', 'time', 'hour', 'minute', 'second',
        'day', 'week', 'month', 'year', 'century', 'history', 'geography', 'math', 'science', 'art',
        'music', 'dance', 'theater', 'cinema', 'photo', 'painting', 'drawing', 'sculpture', 'book', 'novel',
        'poetry', 'story', 'tale', 'fable', 'proverb', 'quote', 'sentence', 'word', 'letter', 'alphabet',
        'number', 'digit', 'calculation', 'addition', 'subtraction', 'multiplication', 'division', 'equation', 'problem', 'solution'
    ];

    // Fonction pour obtenir un mot aléatoire de la base de données
    function getRandomWord() {
        return words[Math.floor(Math.random() * words.length)];
    }

    // Fonction pour ajuster la difficulté
    function adjustDifficulty() {
        level++;
        levelDisplay.textContent = `Level: ${level}`;
        countdown = 180 - (level - 1) * 5; // Réduire le temps par niveau
        if (countdown < 60) {
            countdown = 60; // Limite minimale pour le temps
            const animationDuration = 5 - (level - 1) * 0.0004;  //  Réduire la durée de l'animation
            document.documentElement.style.setProperty('--scroll-duration', `${animationDuration}s`);
        }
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
        countdown = 180; // Réinitialiser le compte à rebours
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
            scoreDisplay.textContent = `Score: ${score}`;
            if (score % 10 === 0) { // Par exemple, chaque 10 mots trouvés, augmenter le niveau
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
    document.getElementById('best-score').textContent = `Meilleur score : ${bestScores.easy}`;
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

    if (currentScore > bestScores.easy) {
        bestScores.easy = currentScore; // Mettre à jour le meilleur score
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
