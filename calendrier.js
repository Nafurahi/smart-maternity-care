document.addEventListener('DOMContentLoaded', function() {
    var calendarEl = document.getElementById('calendar');

    var calendar = new FullCalendar.Calendar(calendarEl, {
        initialView: 'dayGridMonth',
        locale: 'fr', // Traduction française
        firstDay: 1,  // Semaine commence le lundi
        height: 'auto',
        
        // Configuration de la barre d'outils
        headerToolbar: {
            left: 'prev,next today',
            center: 'title',
            right: 'dayGridMonth,timeGridWeek'
        },

        // Base de données fictive des rendez-vous (Année 2026)
        events: [
            {
                title: 'Échographie du 1er Trimestre (T1)',
                start: '2026-06-15T10:00:00',
                end: '2026-06-15T11:00:00',
                backgroundColor: '#ff85a1',
                description: 'Cabinet de radiologie - Venir la vessie pleine.'
            },
            {
                title: 'Consultation 4ème mois',
                start: '2026-06-25T14:30:00',
                backgroundColor: '#6ba4ff',
                description: 'Suivi mensuel chez la sage-femme.'
            },
            {
                title: 'Prise de sang & Analyse',
                start: '2026-07-02T08:00:00',
                backgroundColor: '#ecc94b',
                description: 'À jeun au laboratoire.'
            },
            {
                title: 'Cours de Yoga Prénatal',
                start: '2026-07-08T17:30:00',
                end: '2026-07-08T18:30:00',
                backgroundColor: '#4fd1c5',
                description: 'Apporter un tapis de sol et une tenue confortable.'
            },
            {
                title: 'Échographie Morphologique (T2)',
                start: '2026-08-19T09:30:00',
                backgroundColor: '#ff85a1',
                description: 'Vérification de la croissance de bébé.'
            }
        ],

        // Action déclenchée au clic sur un événement
        eventClick: function(info) {
            alert(
                'RDV : ' + info.event.title + '\n' +
                'Date : ' + info.event.start.toLocaleString('fr-FR') + '\n' +
                'Note : ' + (info.event.extendedProps.description || 'Aucune note.')
            );
        }
    });

    // Rendu final du calendrier
    calendar.render();
});