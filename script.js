// Smooth scrolling
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();

        let target = document.querySelector(this.getAttribute('href'));

        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});


// Current year automatically update
let footer = document.querySelector('footer p:last-child');

if (footer) {
    footer.innerHTML = `&copy; ${new Date().getFullYear()} Kishan Yadav | All Rights Reserved`;
}


// Contact email
let email = document.querySelector('#Contacts a');

if (email) {
    email.href = 'mailto:kishanyadav75039@gmail.com';
}