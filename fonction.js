// Détecte quand la section apparaît à l'écran
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
    });
}, { threshold: 0.1 });

// Lance l'observation sur l'élément
observer.observe(document.querySelector('.scroll-reveal'));