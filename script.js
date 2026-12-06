// Reveal hero video immediately if already cached by browser
const heroVideo = document.getElementById('heroVideo');
if (heroVideo && heroVideo.readyState >= 2) {
  heroVideo.classList.add('loaded');
}

// Tap/click toggles the service detail; hover reveals it on pointer devices.
  document.querySelectorAll('.paper-card').forEach((card) => {
    const toggleCard = () => {
      const revealed = card.classList.toggle('is-revealed');
      card.setAttribute('aria-pressed', String(revealed));
    };
    card.addEventListener('click', toggleCard);
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggleCard();
      }
    });
  });
