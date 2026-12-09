window.addEventListener('DOMContentLoaded', () => {
  const folder = document.querySelector('.folder');

  setTimeout(() => {
    folder.classList.add('pop-up');
  }, 300);

  setTimeout(() => {
    folder.classList.add('open-folder');
  }, 1000);
}); 

const sections = document.querySelectorAll('section');

const observerOptions = {
  root: null, 
  threshold: 0.2
};

const observerCallback = (entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
};

const sectionObserver = new IntersectionObserver(observerCallback, observerOptions);

sections.forEach(section => {
  sectionObserver.observe(section);
});