// Fonction pour gérer la validation d'email et le basculement dynamique d'étape
function nextStep(event, nextStepId) {
    event.preventDefault(); // Stoppe le rechargement de la page

    // Exemple de mini-validation sur l'email demandée sur image_2.png
    const emailInput = document.getElementById('login-email');
    if (emailInput && !emailInput.value.includes('@')) {
        alert('Veuillez entrer un email valide.');
        return;
        // À AJOUTER À L'INTÉRIEUR DE TA FONCTION DE CONNEXION EXISTANTE
    localStorage.setItem("isConnected", "true");
    }

    // Récupère l'élément actuel visible
    const currentActive = document.querySelector('.scroll-reveal.active');
    
    if (currentActive) {
        currentActive.classList.remove('active');
        currentActive.classList.add('hidden');
    }

    // Active l'étape suivante avec l'effet d'apparition
    const nextStepElement = document.getElementById(nextStepId);
    if (nextStepElement) {
        nextStepElement.classList.remove('hidden');
        // Un léger timeout permet au navigateur de capter le retrait du 'hidden' avant de lancer l'animation CSS
        setTimeout(() => {
            nextStepElement.classList.add('active');
        }, 50);
    }
}

// Redirection finale vers le Dashboard de l'image_3.png
function goToDashboard() {
    nextStep({ preventDefault: () => {} }, 'step-dashboard');
}