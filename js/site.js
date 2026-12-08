(() => {
  const searchEntries = [
    { title: 'Home', text: 'VOLTSTEP performance shoes, featured picks, collections, newsletter', url: 'index.html' },
    { title: 'About VOLTSTEP', text: 'brand story engineering values sustainability materials', url: 'about.html' },
    { title: 'Divisions', text: 'running training basketball lifestyle outdoor shoe collections', url: 'divisions.html' },
    { title: 'Gallery', text: 'athletes products visual stories images', url: 'gallery.html' },
    { title: 'Products', text: 'shop footwear performance shoes collection', url: 'products.html' },
    { title: 'Contact', text: 'contact support customer service address business hours', url: 'contact.html' },
    { title: 'Aero X1', text: 'running ultralight responsive cushioning white lime', url: 'products.html' },
    { title: 'Velocity Pro', text: 'running race speed carbon plate black yellow', url: 'products.html' },
    { title: 'Court Edge', text: 'basketball court grip navy orange', url: 'products.html' },
    { title: 'Street Pulse', text: 'lifestyle everyday sneaker white', url: 'products.html' },
    { title: 'Force Trainer', text: 'training stability workout gray red', url: 'products.html' },
    { title: 'Trail Core', text: 'outdoor trail green terrain', url: 'products.html' },
    { title: 'Account Login', text: 'sign in account orders profile', url: 'login.html' },
    { title: 'Create Account', text: 'register join account', url: 'register.html' }
  ];

  const escapeHtml = (value) => value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);

  const themeButton = document.createElement('button');
  themeButton.className = 'theme-toggle';
  themeButton.type = 'button';
  themeButton.setAttribute('aria-label', 'Switch to dark theme');
  themeButton.innerHTML = '<span aria-hidden="true">&#9681;</span><span class="theme-toggle-label">Dark</span>';
  document.body.append(themeButton);

  const savedTheme = localStorage.getItem('voltstep-theme');
  const applyTheme = (theme) => {
    document.body.dataset.theme = theme;
    const dark = theme === 'dark';
    themeButton.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} theme`);
    themeButton.querySelector('.theme-toggle-label').textContent = dark ? 'Light' : 'Dark';
    themeButton.querySelector('[aria-hidden="true"]').innerHTML = dark ? '&#9788;' : '&#9681;';
  };
  applyTheme(savedTheme === 'dark' ? 'dark' : 'light');
  themeButton.addEventListener('click', () => {
    const nextTheme = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('voltstep-theme', nextTheme);
    applyTheme(nextTheme);
  });

  const menuToggle = document.querySelector('.nav-toggle');
  const mainNav = document.querySelector('.main-nav');
  if (menuToggle && mainNav) {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-controls', 'site-navigation');
    menuToggle.setAttribute('role', 'button');
    menuToggle.setAttribute('tabindex', '0');
    mainNav.id = 'site-navigation';
    const mobileSearch = document.createElement('li');
    mobileSearch.innerHTML = '<a href="products.html" class="header-search">Search</a>';
    mainNav.querySelector('.nav-links')?.append(mobileSearch);
    const toggleMenu = () => {
      const isOpen = mainNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    };
    menuToggle.addEventListener('click', toggleMenu);
    menuToggle.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggleMenu();
      }
    });
    mainNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }));
  }

  const searchPanel = document.createElement('section');
  searchPanel.className = 'site-search-panel';
  searchPanel.setAttribute('aria-label', 'Site search');
  searchPanel.hidden = true;
  searchPanel.innerHTML = '<div class="site-search-inner"><form class="site-search-form" role="search"><label for="site-search-input">Search VOLTSTEP</label><div class="site-search-controls"><input id="site-search-input" type="search" placeholder="Try running, support, or Aero X1" autocomplete="off"><button type="submit" class="btn btn-primary">Search</button><button type="button" class="site-search-close" aria-label="Close search">&times;</button></div></form><div class="site-search-results" aria-live="polite"></div></div>';
  document.body.append(searchPanel);
  const searchInput = searchPanel.querySelector('#site-search-input');
  const searchResults = searchPanel.querySelector('.site-search-results');
  const renderResults = (query) => {
    const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!terms.length) {
      searchResults.innerHTML = '<p>Enter a product, collection, or topic to search.</p>';
      return;
    }
    const matches = searchEntries.filter((entry) => terms.every((term) => `${entry.title} ${entry.text}`.toLowerCase().includes(term)));
    searchResults.innerHTML = matches.length
      ? `<ul>${matches.map((entry) => `<li><a href="${entry.url}"><strong>${escapeHtml(entry.title)}</strong><span>${escapeHtml(entry.text)}</span></a></li>`).join('')}</ul>`
      : '<p>No matching pages or products. Try another search.</p>';
  };
  const openSearch = (event) => {
    event.preventDefault();
    searchPanel.hidden = false;
    renderResults(searchInput.value);
    searchInput.focus();
  };
  document.querySelectorAll('.header-search').forEach((button) => button.addEventListener('click', openSearch));
  searchInput.addEventListener('input', () => renderResults(searchInput.value));
  searchPanel.querySelector('.site-search-form').addEventListener('submit', (event) => {
    event.preventDefault();
    renderResults(searchInput.value);
  });
  searchPanel.querySelector('.site-search-close').addEventListener('click', () => { searchPanel.hidden = true; });
  searchPanel.addEventListener('click', (event) => {
    if (event.target === searchPanel) searchPanel.hidden = true;
  });

  const galleryItems = [...document.querySelectorAll('.gallery-item img')];
  const galleryGrid = document.querySelector('.gallery-grid');
  if (galleryItems.length && galleryGrid) {
    const slider = document.createElement('div');
    slider.className = 'gallery-slider';
    slider.setAttribute('aria-label', 'Featured gallery images');
    slider.innerHTML = '<button type="button" class="gallery-slider-arrow" data-step="-1" aria-label="Previous image">&#8592;</button><img class="gallery-slider-image" alt=""><div class="gallery-slider-caption" aria-live="polite"></div><button type="button" class="gallery-slider-arrow" data-step="1" aria-label="Next image">&#8594;</button><div class="gallery-slider-dots" aria-label="Choose an image"></div>';
    galleryGrid.before(slider);
    const sliderImage = slider.querySelector('.gallery-slider-image');
    const sliderCaption = slider.querySelector('.gallery-slider-caption');
    const dots = slider.querySelector('.gallery-slider-dots');
    let activeSlide = 0;
    galleryItems.forEach((image, index) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', `Show image ${index + 1}`);
      dot.addEventListener('click', () => showSlide(index));
      dots.append(dot);
    });
    function showSlide(index) {
      activeSlide = (index + galleryItems.length) % galleryItems.length;
      const image = galleryItems[activeSlide];
      sliderImage.src = image.src;
      sliderImage.alt = image.alt;
      sliderCaption.textContent = image.closest('.gallery-item').querySelector('.gallery-item-caption')?.textContent || image.alt;
      dots.querySelectorAll('button').forEach((dot, dotIndex) => {
        dot.classList.toggle('is-active', dotIndex === activeSlide);
        dot.setAttribute('aria-current', dotIndex === activeSlide ? 'true' : 'false');
      });
    }
    slider.querySelectorAll('.gallery-slider-arrow').forEach((button) => button.addEventListener('click', () => {
      showSlide(activeSlide + Number(button.dataset.step));
    }));
    sliderImage.addEventListener('click', () => openLightbox(activeSlide));

    const lightbox = document.createElement('dialog');
    lightbox.className = 'gallery-lightbox';
    lightbox.innerHTML = '<button type="button" class="lightbox-close" aria-label="Close image preview">&times;</button><button type="button" class="lightbox-arrow" data-step="-1" aria-label="Previous image">&#8592;</button><figure><img alt=""><figcaption></figcaption></figure><button type="button" class="lightbox-arrow" data-step="1" aria-label="Next image">&#8594;</button>';
    document.body.append(lightbox);
    const lightboxImage = lightbox.querySelector('img');
    const lightboxCaption = lightbox.querySelector('figcaption');
    function openLightbox(index) {
      showSlide(index);
      lightboxImage.src = galleryItems[activeSlide].src;
      lightboxImage.alt = galleryItems[activeSlide].alt;
      lightboxCaption.textContent = sliderCaption.textContent;
      if (!lightbox.open) lightbox.showModal();
    }
    function stepLightbox(step) {
      showSlide(activeSlide + step);
      lightboxImage.src = galleryItems[activeSlide].src;
      lightboxImage.alt = galleryItems[activeSlide].alt;
      lightboxCaption.textContent = sliderCaption.textContent;
    }
    galleryItems.forEach((image, index) => image.closest('.gallery-item').addEventListener('click', () => openLightbox(index)));
    lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
    lightbox.querySelectorAll('.lightbox-arrow').forEach((button) => button.addEventListener('click', () => stepLightbox(Number(button.dataset.step))));
    lightbox.addEventListener('click', (event) => { if (event.target === lightbox) lightbox.close(); });
    showSlide(0);
  }

  document.querySelectorAll('form[aria-label="Registration form"], form[aria-label="Login form"], form[aria-label="Contact form"]').forEach((form) => {
    const password = form.querySelector('#reg-password, #login-password');
    const confirmation = form.querySelector('#reg-confirm');
    const phone = form.querySelector('#reg-phone, #contact-phone');
    const validate = () => {
      if (password) {
        const validPassword = password.value.length >= 8 && /[a-z]/.test(password.value) && /[A-Z]/.test(password.value) && /\d/.test(password.value) && /[^A-Za-z0-9]/.test(password.value);
        password.setCustomValidity(validPassword ? '' : 'Use at least 8 characters with uppercase and lowercase letters, a number, and a symbol.');
      }
      if (confirmation) confirmation.setCustomValidity(confirmation.value === password.value ? '' : 'Passwords do not match.');
      if (phone) {
        const validPhone = /^[+\d().\s-]+$/.test(phone.value) && phone.value.replace(/\D/g, '').length >= 10 && phone.value.replace(/\D/g, '').length <= 15;
        phone.setCustomValidity(validPhone ? '' : 'Enter a valid mobile number with 10 to 15 digits.');
      }
    };
    form.addEventListener('input', validate);
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      validate();
      if (!form.reportValidity()) return;
      let status = form.querySelector('.form-status');
      if (!status) {
        status = document.createElement('p');
        status.className = 'form-status';
        status.setAttribute('role', 'status');
        form.append(status);
      }
      status.textContent = 'All fields are valid. This demo form is not connected to a server.';
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') searchPanel.hidden = true;
    if (event.key === 'Escape' && mainNav) {
      mainNav.classList.remove('is-open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    }
    if (event.key === 'Escape') return;
    const lightbox = document.querySelector('.gallery-lightbox[open]');
    if (lightbox && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
      lightbox.querySelector(`.lightbox-arrow[data-step="${event.key === 'ArrowLeft' ? '-1' : '1'}"]`)?.click();
    }
  });
})();
