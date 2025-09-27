onload = () => {
  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");

    // Handle element with id 'title'
    const titles = ('I LOVE U').split('');
    const titleElement = document.getElementById('title');
    let index = 0;

    function appendTitle() {
      if (index < titles.length) {
        titleElement.innerHTML += titles[index];
        index++;
        setTimeout(appendTitle, 300);
      }
    }

    if (titleElement) {
      appendTitle();
    }

    // Handle element with class 'title'
    const title = document.querySelector('.title');
    if (title) {
      const text = `I Have Something`.split('');

      // Create container for better responsive layout
      title.style.display = 'flex';
      title.style.flexWrap = 'wrap';
      title.style.justifyContent = 'center';
      title.style.gap = '0.5rem';

      for (let index = 0; index < text.length; index++) {
        if (text[index] !== ' ') {
          title.innerHTML += `<span>${text[index]}</span>`;
        } else {
          title.innerHTML += `<span style='width: 1rem'></span>`;
        }
      }

      const textElements = document.querySelectorAll('.title span');
      textElements.forEach((element) => {
        const randomDelay = Math.random() * 3;
        element.style.animationDelay = `${randomDelay}s`;
      });
    }

    clearTimeout(c);
  }, 1000);
};