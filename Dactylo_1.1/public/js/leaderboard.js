document.getElementById('load-leaderboard').addEventListener('click', () => {
    const level = document.getElementById('level-select').value;

    // Récupération des données
    fetch(`/leaderboard?level=${level}`)
        .then(response => response.json())
        .then(data => {
            const list = document.getElementById('leaderboard-list');
            list.innerHTML = '';
            data.forEach(player => {
                const li = document.createElement('li');
                li.textContent = `${player.pseudo}: ${player.max_score}`;
                list.appendChild(li);
            });
        })
        .catch(error => {
            console.error('Error loading leaderboard:', error);
        });
});