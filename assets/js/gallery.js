document.addEventListener('DOMContentLoaded', function () {
  var images = Array.from(document.querySelectorAll('.gallery-grid img'));
  if (!images.length) return;

  var lightbox = document.createElement('div');
  lightbox.className = 'gallery-lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.innerHTML = '<div class="gallery-lightbox__stage"><button class="gallery-lightbox__close" type="button" aria-label="Close gallery">&times;</button><button class="gallery-lightbox__prev" type="button" aria-label="Previous image">&#8249;</button><img class="gallery-lightbox__image" alt=""><button class="gallery-lightbox__next" type="button" aria-label="Next image">&#8250;</button><div class="gallery-lightbox__counter"></div></div>';
  document.body.appendChild(lightbox);

  var shownImage = lightbox.querySelector('.gallery-lightbox__image');
  var counter = lightbox.querySelector('.gallery-lightbox__counter');
  var current = 0;
  var startX = 0;
  var startY = 0;

  function show(index) {
    current = (index + images.length) % images.length;
    shownImage.src = images[current].src;
    shownImage.alt = images[current].alt || 'Gallery image';
    counter.textContent = (current + 1) + ' / ' + images.length;
  }

  function open(index) {
    show(index);
    lightbox.classList.add('open');
    lightbox.style.position = 'fixed';
    lightbox.style.inset = '0';
    lightbox.style.width = '100vw';
    lightbox.style.height = '100dvh';
    lightbox.style.zIndex = '2147483647';
    lightbox.style.display = 'flex';
    lightbox.style.background = '#071f30';
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    lightbox.querySelector('.gallery-lightbox__close').focus();
  }

  function close() {
    lightbox.classList.remove('open');
    lightbox.style.display = 'none';
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
  }

  images.forEach(function (image, index) {
    image.style.cursor = 'zoom-in';
    image.setAttribute('tabindex', '0');
    image.setAttribute('role', 'button');
    image.addEventListener('click', function (event) {
      event.preventDefault();
      open(index);
    });
    image.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') open(index);
    });
  });

  lightbox.querySelector('.gallery-lightbox__close').addEventListener('click', close);
  lightbox.querySelector('.gallery-lightbox__prev').addEventListener('click', function () { show(current - 1); });
  lightbox.querySelector('.gallery-lightbox__next').addEventListener('click', function () { show(current + 1); });
  lightbox.addEventListener('click', function (event) { if (event.target === lightbox) close(); });

  document.addEventListener('keydown', function (event) {
    if (!lightbox.classList.contains('open')) return;
    if (event.key === 'Escape') close();
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });

  lightbox.addEventListener('touchstart', function (event) {
    startX = event.changedTouches[0].clientX;
    startY = event.changedTouches[0].clientY;
  }, { passive: true });

  lightbox.addEventListener('touchend', function (event) {
    var dx = event.changedTouches[0].clientX - startX;
    var dy = event.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) show(current + (dx < 0 ? 1 : -1));
  }, { passive: true });
});
