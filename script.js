(function () {
  const viewport = document.querySelector('.services__viewport');
  const prevBtn  = document.querySelector('.services__arrow--prev');
  const nextBtn  = document.querySelector('.services__arrow--next');
  if (!viewport || !prevBtn || !nextBtn) return;

  const slides = viewport.querySelectorAll('.service-slide');
  const track  = viewport.querySelector('.services__track');

  function slideStep() {
    if (!slides.length) return viewport.clientWidth;
    const gap = parseFloat(getComputedStyle(track).gap) || 0;
    return slides[0].getBoundingClientRect().width + gap;
  }

  function updateButtons() {
    const max = viewport.scrollWidth - viewport.clientWidth;
    prevBtn.disabled = viewport.scrollLeft <= 5;
    nextBtn.disabled = viewport.scrollLeft >= max - 5;
  }

  prevBtn.addEventListener('click', () => {
    viewport.scrollBy({ left: -slideStep(), behavior: 'smooth' });
  });

  nextBtn.addEventListener('click', () => {
    viewport.scrollBy({ left:  slideStep(), behavior: 'smooth' });
  });

  viewport.addEventListener('scroll', updateButtons, { passive: true });
  window.addEventListener('resize', updateButtons);

  updateButtons();
})();

(function () {
  const marquee = document.querySelector('.gallery__marquee');
  const track   = document.getElementById('galleryTrack');
  if (!marquee || !track) return;

  const files = [
    '1.jpg',
    '2.jpg',
    '3.jpg',
    '4.jpg',
    '5.jpg',
    '6.jpg',
    '7.png',
    '8.jpg',
    '9.png',
    '10.jpg',
    '11.jpg'
  ];

  files.forEach(function (name) {
    const item = document.createElement('div');
    item.className = 'gallery__item';

    const img = document.createElement('img');
    img.src = 'fotos/' + name;
    img.alt = '';
    img.loading = 'lazy';

    item.appendChild(img);
    track.appendChild(item);
  });

  const originals = Array.from(track.children);
  originals.forEach(function (node) {
    track.appendChild(node.cloneNode(true));
  });

  let offset = 0;
  const speed = 0.8;          
  let paused = false;
  let halfWidth = 0;

  function measure() {
    halfWidth = track.scrollWidth / 2;
  }
  measure();
  window.addEventListener('resize', measure);

  marquee.addEventListener('mouseenter', function () { paused = true; });
  marquee.addEventListener('mouseleave', function () { paused = false; });

  marquee.addEventListener('touchstart', function () { paused = true; }, { passive: true });
  marquee.addEventListener('touchend',   function () { paused = false; }, { passive: true });

  function tick() {
    if (!paused && halfWidth > 0) {
      offset += speed;
      if (offset >= halfWidth) offset -= halfWidth;
      track.style.transform = 'translateX(' + (-offset) + 'px)';
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();