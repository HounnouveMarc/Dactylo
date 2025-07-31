document.addEventListener('DOMContentLoaded', () => {
    const signInForm = document.getElementById('sign-in-form');
    const loginForm = document.getElementById('login-form');
    const toggleButton = document.getElementById('toggle-form');

    // Basculer entre les formulaires
    toggleButton.addEventListener('click', (e) => {
        e.preventDefault();
        const isLoginVisible = loginForm.classList.contains('hidden');
        
        if (isLoginVisible) {
            signInForm.classList.add('hidden');
            loginForm.classList.remove('hidden');
            toggleButton.textContent = 'Basculer vers l\'inscription';
        } else {
            signInForm.classList.remove('hidden');
            loginForm.classList.add('hidden');
            toggleButton.textContent = 'Basculer vers la connexion';
        }
    });

    // Gestion de l'authentification
    const handleAuth = async (url, pseudo, age) => {
        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ pseudo, age })
            });

            const data = await response.json();
            
            if (!response.ok) throw new Error(data.error || 'Erreur inconnue');
            
            localStorage.setItem('pseudo', pseudo);
            localStorage.setItem('age', age);
            
            window.location.href = '/home.html';
            
        } catch (error) {
            alert(`Erreur : ${error.message}`);
            console.error('Erreur d\'authentification:', error);
        }
    };

    // Soumission du formulaire d'inscription
    signInForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const pseudo = document.getElementById('sign-in-pseudo').value.trim();
        const age = parseInt(document.getElementById('sign-in-age').value, 10);
        
        if (!pseudo || isNaN(age) || age < 1) {
            return alert('Veuillez entrer des informations valides (âge > 0)');
        }
        
        handleAuth('/players/sign-in', pseudo, age);
    });

    // Soumission du formulaire de connexion
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const pseudo = document.getElementById('login-pseudo').value.trim();
        const age = parseInt(document.getElementById('login-age').value, 10);
        
        if (!pseudo || isNaN(age)) {
            return alert('Veuillez entrer des informations valides');
        }
        
        handleAuth('/players/login', pseudo, age);
    });
});
