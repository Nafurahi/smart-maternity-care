// Détection du scroll pour afficher les recommandations (le bloc du bas)
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.05 });

// Lance l'observation sur la zone de texte
observer.observe(document.querySelector('.scroll-reveal'));