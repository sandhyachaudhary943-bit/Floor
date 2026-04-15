const navButtons = document.querySelectorAll('.nav-btn');

navButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        // Prevent default anchor behavior
        e.preventDefault();

        // Remove active class from everyone else
        navButtons.forEach(b => b.classList.remove('active'));

        // Add active class to the one we clicked
        btn.classList.add('active');
    });
});