// Mobile navigation
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuToggle.addEventListener('click', () => {
	const isOpen = navLinks.classList.toggle('open');
	menuToggle.setAttribute('aria-expanded', isOpen);
});
document.querySelectorAll('.nav-link').forEach((link) => {
	link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Reveal sections as they enter the viewport
const revealObserver = new IntersectionObserver((entries) => {
	entries.forEach((entry) => {
		if (entry.isIntersecting) {
			entry.target.classList.add('visible');
			revealObserver.unobserve(entry.target);
		}
	});
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

// Keep the navigation state aligned with the current section
const sections = document.querySelectorAll('main section[id]');
const activeObserver = new IntersectionObserver((entries) => {
	entries.forEach((entry) => {
		if (entry.isIntersecting) {
			document.querySelectorAll('.nav-link').forEach((link) => {
				link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
			});
		}
	});
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach((section) => activeObserver.observe(section));

// Static form feedback
document.querySelector('#contact-form').addEventListener('submit', (event) => {
	event.preventDefault();
	const status = document.querySelector('.form-status');
	status.textContent = 'Thanks for reaching out. Your message is ready to be connected.';
	event.target.reset();
});
