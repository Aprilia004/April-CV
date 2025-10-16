// Smooth scroll
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(e.target.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

// Skill bar animation on scroll
const skillSection = document.querySelector('.skills');
const skillBars = document.querySelectorAll('.meter span');

window.addEventListener('scroll', () => {
  const top = skillSection.getBoundingClientRect().top;
  if (top < window.innerHeight - 150) {
    skillBars.forEach(bar => {
      bar.style.width = bar.getAttribute('data-skill') + '%';
    });
  }
});
