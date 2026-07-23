document.addEventListener('DOMContentLoaded', () => {
  const carousel = document.querySelector('.works-carousel');
  const prevBtn = document.querySelector('.prev-btn');
  const nextBtn = document.querySelector('.next-btn');

  if (carousel && prevBtn && nextBtn) {
    const cardStepWidth = 374; // Accommodates element framework dimensions + item gap spacing

    nextBtn.addEventListener('click', () => {
      carousel.scrollBy({ left: cardStepWidth, behavior: 'smooth' });
    });

    prevBtn.addEventListener('click', () => {
      carousel.scrollBy({ left: -cardStepWidth, behavior: 'smooth' });
    });
  }

  // Smooth scroll logic framework for navigation links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetElement = document.querySelector(this.getAttribute('href'));
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});
