function initCantawear() {
  // --- Global State ---
  let selectedProductSizes = {}; // Maps product ID to chosen size

  // --- Mobile Navigation Toggle ---
  const mobileToggle = document.getElementById('mobileNavToggle');
  const navMenu = document.getElementById('navMenu');
  
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        if (navMenu.classList.contains('active')) {
          icon.className = 'fas fa-times';
        } else {
          icon.className = 'fas fa-bars';
        }
      }
    });

    // Close menu when clicking nav links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = mobileToggle.querySelector('i');
        if (icon) icon.className = 'fas fa-bars';
      });
    });
  }

  // --- Sticky Header Scroll Effect ---
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --- Expandable Header Search Bar ---
  const searchToggle = document.getElementById('searchToggle');
  const searchDropdown = document.getElementById('searchDropdown');
  const headerSearchInput = document.getElementById('headerSearchInput');

  if (searchToggle && searchDropdown) {
    searchToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      searchDropdown.classList.toggle('active');
      if (searchDropdown.classList.contains('active') && headerSearchInput) {
        headerSearchInput.focus();
      }
    });

    // Close search dropdown on click outside
    document.addEventListener('click', (e) => {
      if (!searchDropdown.contains(e.target) && !searchToggle.contains(e.target)) {
        searchDropdown.classList.remove('active');
      }
    });
  }

  // Handle header search form submission
  const headerSearchForm = document.querySelector('.search-bar-dropdown form');
  if (headerSearchForm && headerSearchInput) {
    headerSearchForm.addEventListener('submit', (e) => {
      const query = headerSearchInput.value.trim();
      const isCollectionPage = window.location.pathname.includes('collection.html');

      if (isCollectionPage) {
        e.preventDefault();
        if (searchDropdown) {
          searchDropdown.classList.remove('active');
        }
        const mainSearchInput = document.getElementById('productSearchInput');
        if (mainSearchInput) {
          mainSearchInput.value = query;
        }
        activeFilters.search = query;
        filterProducts();
      }
      // If not on collection.html, let it submit normally (redirects to collection.html?search=...)
    });
  }

  // --- Render Products Catalog ---
  const productsGrid = document.getElementById('productsGrid');
  const activeFilters = {
    category: 'all',
    search: ''
  };

  function renderProducts(productsToRender) {
    if (!productsGrid) return;
    
    if (productsToRender.length === 0) {
      productsGrid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 60px 0; color: var(--text-muted);">
          <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 20px; color: var(--luxury-gold); opacity: 0.5;"></i>
          <h3 style="font-family: var(--font-serif); font-size: 1.8rem; margin-bottom: 10px; color: var(--white);">No Designs Found</h3>
          <p>Try adjustments to your search terms or select another ethnic category.</p>
        </div>
      `;
      return;
    }

    productsGrid.innerHTML = productsToRender.map(product => {
      const selectedSize = selectedProductSizes[product.id] || product.sizes[0];
      
      return `
        <div class="product-card" data-id="${product.id}">
          <div class="product-img-container">
            <span class="product-badge">Exclusive</span>
            <img src="${product.image}" alt="${product.name}" loading="lazy">
            <div class="product-quick-view" onclick="openProductLightbox('${product.id}')">
              <span><i class="far fa-eye"></i> Quick View</span>
            </div>
          </div>
          <div class="product-info">
            <span class="product-category">${product.category}</span>
            <h3 class="product-name">${product.name}</h3>
            <p style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 15px; line-height: 1.5; flex-grow: 1;">
              ${product.description}
            </p>
            <div class="product-footer">
              <div class="product-sizes" data-product-id="${product.id}" style="width: 100%; justify-content: flex-start;">
                ${product.sizes.map(size => `
                  <span class="size-pill ${size === selectedSize ? 'selected' : ''}" data-size="${size}">${size}</span>
                `).join('')}
              </div>
            </div>
            <div class="product-action-box">
              <button class="btn btn-whatsapp" onclick="orderOnWhatsApp('${product.id}')">
                <svg viewBox="0 0 24 24">
                  <path d="M12.012 2c-5.506 0-9.988 4.47-9.988 9.95 0 2.017.593 3.902 1.62 5.49L2 22l4.74-1.517c1.516.92 3.28 1.447 5.148 1.447 5.506 0 10.012-4.47 10.012-9.95S17.518 2 12.012 2zm0 1.637c4.61 0 8.358 3.73 8.358 8.313 0 4.582-3.748 8.313-8.358 8.313-1.745 0-3.37-.53-4.737-1.425l-.34-.22-2.825.905.924-2.73-.243-.377c-.96-1.493-1.51-3.266-1.51-5.14 0-4.583 3.748-8.313 8.358-8.313zm-3.627 3.322c-.2 0-.394.045-.568.136-.33.173-.597.48-.752.863-.44 1.09-.074 2.443.834 3.712.784 1.1 1.93 2.14 3.195 2.91.956.58 2.008.973 2.923.865.736-.088 1.258-.6 1.433-1.12.113-.342.062-.647-.024-.783-.07-.11-.237-.183-.5-.316-.264-.132-1.55-.762-1.793-.85-.24-.087-.417-.13-.592.134-.176.264-.683.85-.838 1.028-.154.177-.308.2-.572.067-.265-.133-1.118-.413-2.13-1.314-.787-.7-1.318-1.565-1.472-1.83-.154-.265-.017-.408.116-.54.12-.12.264-.31.396-.46.13-.153.176-.263.264-.44.088-.176.044-.33-.022-.464-.066-.133-.592-1.43-.812-1.957-.214-.52-.43-.44-.59-.448z"/>
                </svg>
                Order on WhatsApp
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Trigger IntersectionObserver update on newly rendered items
    observeScrollElements();
    
    // Bind size pill actions
    const cardElements = productsGrid.querySelectorAll('.product-card');
    cardElements.forEach(card => {
      const pId = card.getAttribute('data-id');
      const pills = card.querySelectorAll('.size-pill');
      pills.forEach(pill => {
        pill.addEventListener('click', (e) => {
          e.stopPropagation();
          pills.forEach(p => p.classList.remove('selected'));
          pill.classList.add('selected');
          selectedProductSizes[pId] = pill.getAttribute('data-size');
        });
      });
    });
  }

  // Set default selected sizes
  if (typeof products !== 'undefined') {
    products.forEach(p => {
      selectedProductSizes[p.id] = p.sizes[0];
    });
    renderProducts(products);
  }

  // --- Filtering & Searching Logic ---
  const productSearchInput = document.getElementById('productSearchInput');
  const filterButtons = document.querySelectorAll('.filter-btn');

  // Parse URL search parameters for pre-filtering
  const urlParams = new URLSearchParams(window.location.search);
  const catParam = urlParams.get('category');
  const searchParam = urlParams.get('search');

  if (catParam) {
    activeFilters.category = catParam;
    // Activate corresponding filter button
    filterButtons.forEach(btn => {
      if (btn.getAttribute('data-filter') === catParam) {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      }
    });
  }

  if (searchParam) {
    activeFilters.search = searchParam;
    if (productSearchInput) {
      productSearchInput.value = searchParam;
    }
  }

  if (catParam || searchParam) {
    filterProducts();
  }


  function filterProducts() {
    if (typeof products === 'undefined') return;

    let filtered = products;

    // Apply category filter
    if (activeFilters.category !== 'all') {
      filtered = filtered.filter(p => p.categoryKey === activeFilters.category);
    }

    // Apply search query filter
    if (activeFilters.search) {
      const query = activeFilters.search.toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.category.toLowerCase().includes(query) || 
        p.description.toLowerCase().includes(query)
      );
    }

    renderProducts(filtered);
  }

  if (productSearchInput) {
    productSearchInput.addEventListener('input', (e) => {
      activeFilters.search = e.target.value.trim();
      filterProducts();
    });
  }

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilters.category = btn.getAttribute('data-filter');
      filterProducts();
    });
  });

  // --- WhatsApp Order Integration ---
  window.orderOnWhatsApp = function(productId) {
    if (typeof products === 'undefined') return;
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const chosenSize = selectedProductSizes[productId] || product.sizes[0];
    const waNumber = "+919654445871".replace(/[^0-9]/g, '');
    const message = `Hello CANTAWEAR, I want to order ${product.name} (Size: ${chosenSize}).`;
    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
    
    window.open(waUrl, '_blank');
  };

  // --- Reviews Slider Carousel ---
  const slidesContainer = document.getElementById('reviewSlides');
  const slides = document.querySelectorAll('.review-slide');
  const prevBtn = document.getElementById('reviewPrev');
  const nextBtn = document.getElementById('reviewNext');
  const dotsContainer = document.getElementById('reviewDots');
  
  let currentReviewIndex = 0;
  let autoplayTimer;

  function updateReviewSlider() {
    if (!slidesContainer || slides.length === 0) return;
    
    slidesContainer.style.transform = `translateX(-${currentReviewIndex * 100}%)`;
    
    // Update dots
    const dots = dotsContainer.querySelectorAll('.carousel-dot');
    dots.forEach((dot, index) => {
      if (index === currentReviewIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  }

  function nextReview() {
    if (slides.length === 0) return;
    currentReviewIndex = (currentReviewIndex + 1) % slides.length;
    updateReviewSlider();
  }

  function prevReview() {
    if (slides.length === 0) return;
    currentReviewIndex = (currentReviewIndex - 1 + slides.length) % slides.length;
    updateReviewSlider();
  }

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(nextReview, 6000); // Rotate review slides every 6 seconds
  }

  function stopAutoplay() {
    if (autoplayTimer) clearInterval(autoplayTimer);
  }

  if (slidesContainer && slides.length > 0) {
    // Generate navigation dots
    dotsContainer.innerHTML = Array.from({ length: slides.length }).map((_, idx) => `
      <button class="carousel-dot ${idx === 0 ? 'active' : ''}" data-index="${idx}"></button>
    `).join('');

    const dots = dotsContainer.querySelectorAll('.carousel-dot');
    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        currentReviewIndex = parseInt(dot.getAttribute('data-index'));
        updateReviewSlider();
        startAutoplay();
      });
    });

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        nextReview();
        startAutoplay();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        prevReview();
        startAutoplay();
      });
    }

    // Touch support (swipe)
    let touchStartX = 0;
    let touchEndX = 0;
    
    slidesContainer.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
      stopAutoplay();
    }, { passive: true });

    slidesContainer.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      if (touchStartX - touchEndX > 50) {
        nextReview();
      } else if (touchEndX - touchStartX > 50) {
        prevReview();
      }
      startAutoplay();
    }, { passive: true });

    startAutoplay();
  }

  // --- Lightbox Gallery Viewer ---
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let lightboxItems = []; // Array of {src, caption}
  let currentLightboxIndex = 0;

  // Gather all items that support lightbox
  function initLightboxItems() {
    lightboxItems = [];
    
    // Gallery grid items
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach((item, index) => {
      const img = item.querySelector('img');
      const title = item.querySelector('.gallery-item-title');
      if (img) {
        lightboxItems.push({
          src: img.getAttribute('src'),
          caption: title ? title.textContent : 'CANTAWEAR Collection'
        });
        item.setAttribute('data-lightbox-index', lightboxItems.length - 1);
        item.onclick = () => {
          openLightbox(parseInt(item.getAttribute('data-lightbox-index')));
        };
      }
    });
  }

  function openLightbox(index) {
    if (!lightbox || lightboxItems.length === 0) return;
    currentLightboxIndex = index;
    updateLightbox();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden'; // Stop page scrolling
  }

  function updateLightbox() {
    const item = lightboxItems[currentLightboxIndex];
    if (!item || !lightboxImg) return;
    
    lightboxImg.src = item.src;
    if (lightboxCaption) {
      lightboxCaption.textContent = item.caption;
    }
  }

  window.openProductLightbox = function(productId) {
    if (typeof products === 'undefined') return;
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Temporarily append product to lightbox items if not present
    const existingIndex = lightboxItems.findIndex(item => item.src === product.image);
    if (existingIndex !== -1) {
      openLightbox(existingIndex);
    } else {
      lightboxItems.push({
        src: product.image,
        caption: product.name
      });
      openLightbox(lightboxItems.length - 1);
    }
  };

  if (lightbox) {
    initLightboxItems();

    if (lightboxClose) {
      lightboxClose.onclick = () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = ''; // Resume scrolling
      };
    }

    if (lightboxNext) {
      lightboxNext.onclick = () => {
        currentLightboxIndex = (currentLightboxIndex + 1) % lightboxItems.length;
        updateLightbox();
      };
    }

    if (lightboxPrev) {
      lightboxPrev.onclick = () => {
        currentLightboxIndex = (currentLightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
        updateLightbox();
      };
    }

    // Close on overlay click
    lightbox.onclick = (e) => {
      if (e.target === lightbox) {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
      }
    };

    // Keyboard support
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') lightbox.classList.remove('active');
      if (e.key === 'ArrowRight') lightboxNext.click();
      if (e.key === 'ArrowLeft') lightboxPrev.click();
    });
  }

  // --- Scroll-Triggered Fade-In Animations ---
  let observer;
  function observeScrollElements() {
    const animatedElements = document.querySelectorAll('.scroll-animate');
    
    if ('IntersectionObserver' in window) {
      if (observer) observer.disconnect();
      
      observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Once visible, we can unobserve if we only want it to run once
            observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      });

      animatedElements.forEach(el => {
        observer.observe(el);
      });
    } else {
      // Fallback for older browsers
      animatedElements.forEach(el => el.classList.add('visible'));
    }
  }

  observeScrollElements();

  // --- Contact Form Submission handling ---
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('formName').value.trim();
      const phone = document.getElementById('formPhone').value.trim();
      const email = document.getElementById('formEmail').value.trim();
      const message = document.getElementById('formMessage').value.trim();

      if (!name || !phone || !message) {
        alert("Please fill in all required fields (Name, Phone, Message).");
        return;
      }

      // Format WhatsApp lead message
      const textMessage = `Hello CANTAWEAR,\n\nI want to contact you regarding a website inquiry.\n\n*Name:* ${name}\n*Phone:* ${phone}\n*Email:* ${email || 'Not provided'}\n\n*Inquiry:* ${message}`;
      const waNumber = "+919654445871".replace(/[^0-9]/g, '');
      const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(textMessage)}`;

      // Clear the form
      contactForm.reset();
      
      // Open WhatsApp
      window.open(waUrl, '_blank');
    });
  }

  // --- Trigger category filtering on Category Card clicks ---
  window.filterByCategory = function(categoryKey) {
    const filterBtn = document.querySelector(`.filter-btn[data-filter="${categoryKey}"]`);
    if (filterBtn) {
      filterBtn.click();
      const productsSection = document.getElementById('collection');
      if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCantawear);
} else {
  initCantawear();
}
