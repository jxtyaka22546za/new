document.addEventListener('DOMContentLoaded', () => {
    const sidebar = document.querySelector('.sidebar');
    const toggleBtn = document.querySelector('.hamburger-toggle');
    const closeBtn = document.querySelector('.close-sidebar');

    if (toggleBtn && sidebar && closeBtn) {
        toggleBtn.addEventListener('click', () => {
            sidebar.classList.add('is-open');
        });

        closeBtn.addEventListener('click', () => {
            sidebar.classList.remove('is-open');
        });
        
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
             link.addEventListener('click', () => {
                 sidebar.classList.remove('is-open');
             });
        });
    }
});