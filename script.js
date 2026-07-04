document.addEventListener('DOMContentLoaded', () => {
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.view-section');

    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            // 1. Remove active class from all buttons
            navButtons.forEach(btn => btn.classList.remove('active'));
            
            // 2. Add active class to clicked button
            button.classList.add('active');

            // 3. Get target section ID
            const targetId = button.getAttribute('data-target');

            // 4. Hide all sections and show the target
            sections.forEach(section => {
                if (section.id === targetId) {
                    section.classList.add('active');
                } else {
                    section.classList.remove('active');
                }
            });
        });
    });
}); 
