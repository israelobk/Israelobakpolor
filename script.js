const menu = document.querySelector('.menu');
const nav = document.querySelector('.nav-links');

if (menu && nav) {
  menu.addEventListener('click', () => {
    nav.classList.toggle('open');
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
    });
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.08 }
);

document.querySelectorAll('.fade').forEach((element) => {
  observer.observe(element);
});

document.querySelectorAll('img').forEach((img) => {
  const placeholder = img.parentElement.querySelector(
    '.image-placeholder, .portrait-placeholder'
  );

  img.addEventListener('load', () => {
    if (placeholder) {
      placeholder.style.display = 'none';
    }
  });

  img.addEventListener('error', () => {
    img.style.display = 'none';

    if (placeholder) {
      placeholder.style.display = 'grid';
    }
  });

  if (img.complete && img.naturalWidth > 0 && placeholder) {
    placeholder.style.display = 'none';
  }
});
