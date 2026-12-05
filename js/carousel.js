document.querySelectorAll('[data-carousel]').forEach((carousel) => {
  const track = carousel.querySelector('[data-track]');

  carousel.querySelectorAll('[data-direction]').forEach((button) => {
    button.addEventListener('click', () => {
      if (button.dataset.direction === 'next') {
        track.append(track.firstElementChild);
      } else {
        track.prepend(track.lastElementChild);
      }

      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        track.animate([{ opacity: 0.55 }, { opacity: 1 }], {
          duration: 300,
          easing: 'ease-out'
        });
      }
    });
  });
});
