/* ==========================================================================
   FoodShop Modern Food Ordering Website - Logic Engine
   Founder & CEO: Dharani M
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // Safe Storage helper to prevent file:/// browser sandboxing SecurityErrors
  const storage = {
    getItem: (key) => {
      try {
        return localStorage.getItem(key);
      } catch (e) {
        console.warn("Storage access restricted. Using memory fallback.", e);
        return null;
      }
    },
    setItem: (key, value) => {
      try {
        localStorage.setItem(key, value);
      } catch (e) {
        console.warn("Storage access restricted. Progress won't be saved.", e);
      }
    }
  };

  // --------------------------------------------------------------------------
  // 1. Food Items Data Store
  // --------------------------------------------------------------------------
  const FOOD_ITEMS = [
    {
      id: 1,
      name: "Chicken Biryani",
      category: "biryani",
      price: 249,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
      description: "Richly aromatic basmati rice cooked with succulent chicken, fresh mint, saffron, and authentic spices.",
      badge: "Best Seller"
    },
    {
      id: 2,
      name: "Mutton Biryani",
      category: "biryani",
      price: 349,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80",
      description: "Traditional Hyderabadi mutton biryani layered with long-grain rice, tender slow-cooked mutton, and direct-sourced aromatics.",
      badge: "Chef Special"
    },
    {
      id: 3,
      name: "Chicken 65",
      category: "chicken",
      price: 189,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=600&q=80",
      description: "Crispy, deep-fried spicy chicken bites tempered with fresh curry leaves, chopped green chilies, and yogurt.",
      badge: "Popular"
    },
    {
      id: 4,
      name: "Mutton Curry",
      category: "mutton",
      price: 329,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80",
      description: "Tender chunks of premium mutton simmered in a robust, spiced onion-tomato gravy with local cardamom and bay leaves.",
      badge: "Classic"
    },
    {
      id: 5,
      name: "Fried Chicken",
      category: "chicken",
      price: 229,
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80",
      description: "Golden-brown, extra-crunchy double-breaded chicken tenders served with a tangy signature dipping sauce.",
      badge: "Crispy"
    },
    {
      id: 6,
      name: "Grilled Chicken",
      category: "chicken",
      price: 239,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=600&q=80",
      description: "Flame-grilled chicken breasts marinated in fresh olive oil, lemon zest, garlic, and Mediterranean herbs.",
      badge: "Healthy Choice"
    },
    {
      id: 7,
      name: "Tandoori Chicken",
      category: "chicken",
      price: 259,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80",
      description: "Juicy bone-in chicken segments roasted in a traditional clay tandoor oven, coated in spiced yogurt red marinade.",
      badge: "Tandoor Hot"
    },
    {
      id: 8,
      name: "Shawarma",
      category: "fast-food",
      price: 149,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=600&q=80",
      description: "Finely sliced rotisserie chicken wrapped in warm, fluffy Lebanese pita bread with crisp pickled cucumbers and garlic toum.",
      badge: "Trending"
    },
    {
      id: 9,
      name: "Veggie Pizza",
      category: "fast-food",
      price: 299,
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80",
      description: "Hand-stretched standard thin crust pizza layered with tangy tomato sauce, fresh mozzarella, bell peppers, black olives, and sweet corn.",
      badge: "Classic Cheesy"
    },
    {
      id: 10,
      name: "Classic Cheeseburger",
      category: "fast-food",
      price: 129,
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
      description: "Juicy, flame-seared patty loaded with cheddar cheese, fresh iceberg lettuce, sliced tomatoes, pickles, and house special sauce in a toasted bun.",
      badge: "Value Pack"
    }
  ];

  // --------------------------------------------------------------------------
  // 2. State Variables
  // --------------------------------------------------------------------------
  let cart = [];
  try {
    const savedCart = storage.getItem('foodshop_cart');
    if (savedCart) {
      cart = JSON.parse(savedCart);
    }
  } catch (e) {
    console.error("Error loading cart data:", e);
  }
  let currentCategory = 'all';
  let searchQuery = '';

  // DOM Elements
  const preloader = document.getElementById('preloader');
  const menuGrid = document.getElementById('menu-grid');
  const searchInput = document.getElementById('menu-search');
  const searchClearBtn = document.getElementById('search-clear-btn');
  const categoryFilters = document.getElementById('category-filters');
  const cartSidebar = document.getElementById('cart-sidebar');
  const cartOverlay = document.getElementById('cart-overlay');

  const cartToggleDesktop = document.getElementById('cart-toggle-desktop');
  const cartToggleMobile = document.getElementById('cart-toggle-mobile');
  const cartCloseBtn = document.getElementById('cart-close');

  const cartCountElements = document.querySelectorAll('.cart-count');
  const cartItemsContainer = document.getElementById('cart-items-container');
  const cartEmptyState = document.getElementById('cart-empty-state');
  const cartContentWrapper = document.getElementById('cart-content-wrapper');

  const cartSubtotal = document.getElementById('cart-subtotal');
  const cartDelivery = document.getElementById('cart-delivery');
  const cartTax = document.getElementById('cart-tax');
  const cartTotal = document.getElementById('cart-total');
  const checkoutBtn = document.getElementById('checkout-btn');

  const themeToggleDesktop = document.getElementById('theme-toggle-desktop');
  const themeToggleMobile = document.getElementById('theme-toggle-mobile');

  const hamburgerMenu = document.getElementById('hamburger-menu');
  const sidebar = document.getElementById('sidebar');

  const backToTopBtn = document.getElementById('back-to-top');
  const contactForm = document.getElementById('contact-form');
  const toastContainer = document.getElementById('toast-container');

  // --------------------------------------------------------------------------
  // 3. Preloader Handlers
  // --------------------------------------------------------------------------
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('fade-out');
      setTimeout(() => {
        preloader.style.display = 'none';
      }, 500);
    }, 400);
  });

  // --------------------------------------------------------------------------
  // 4. Dark / Light Theme Logic
  // --------------------------------------------------------------------------
  const initTheme = () => {
    const savedTheme = storage.getItem('foodshop_theme') || 'light';
    if (savedTheme === 'dark') {
      document.body.classList.add('dark-mode');
      updateThemeUI(true);
    } else {
      document.body.classList.remove('dark-mode');
      updateThemeUI(false);
    }
  };

  const updateThemeUI = (isDark) => {
    const iconClass = isDark ? 'fa-sun' : 'fa-moon';
    const textValue = isDark ? 'Light Mode' : 'Dark Mode';

    [themeToggleDesktop, themeToggleMobile].forEach(btn => {
      if (btn) {
        const icon = btn.querySelector('i');
        const text = btn.querySelector('span');
        if (icon) icon.className = `fa-solid ${iconClass}`;
        if (text) text.textContent = textValue;
      }
    });
  };

  const toggleTheme = () => {
    const isDark = document.body.classList.toggle('dark-mode');
    storage.setItem('foodshop_theme', isDark ? 'dark' : 'light');
    updateThemeUI(isDark);
    showToast(isDark ? 'Dark theme enabled' : 'Light theme enabled', false);
  };

  themeToggleDesktop.addEventListener('click', toggleTheme);
  themeToggleMobile.addEventListener('click', toggleTheme);
  initTheme();

  // --------------------------------------------------------------------------
  // 5. Sidebar & Mobile Drawer Toggles
  // --------------------------------------------------------------------------
  const openSidebar = () => {
    sidebar.classList.add('active');
  };

  const closeSidebar = () => {
    sidebar.classList.remove('active');
  };

  hamburgerMenu.addEventListener('click', (e) => {
    e.stopPropagation();
    sidebar.classList.toggle('active');
  });

  // Close sidebar drawer clicking outside on mobile
  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768 && sidebar.classList.contains('active') && !sidebar.contains(e.target) && e.target !== hamburgerMenu) {
      closeSidebar();
    }
  });

  // --------------------------------------------------------------------------
  // 6. Navigation Link Highlighting (Scroll Spy)
  // --------------------------------------------------------------------------
  const navLinks = document.querySelectorAll('.sidebar-nav .nav-link, .footer-links a');

  // Smooth scroll logic for custom page navigations
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      closeSidebar();
      const targetId = link.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Intersection Observer Scroll Spy
  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -40% 0px',
    threshold: 0
  };

  const observerCallback = (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        // Update navigation links
        document.querySelectorAll('.sidebar-nav .nav-link').forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  };

  const spyObserver = new IntersectionObserver(observerCallback, observerOptions);
  document.querySelectorAll('section').forEach(sec => spyObserver.observe(sec));

  // Animate on scroll reveal effects
  const revealOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-active');
      }
    });
  }, revealOptions);

  document.querySelectorAll('.scroll-reveal').forEach(el => revealObserver.observe(el));

  // --------------------------------------------------------------------------
  // 7. Dynamic Food Menu Rendering
  // --------------------------------------------------------------------------
  const renderFoodItems = () => {
    menuGrid.innerHTML = '';

    // Filter items based on active states
    const filteredItems = FOOD_ITEMS.filter(item => {
      const categoryMatch = currentCategory === 'all' || item.category === currentCategory;
      const searchMatch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return categoryMatch && searchMatch;
    });

    if (filteredItems.length === 0) {
      menuGrid.innerHTML = `
        <div class="menu-empty-state" style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--color-text-muted);">
          <i class="fa-solid fa-face-frown" style="font-size: 3rem; margin-bottom: 15px; color: var(--color-border);"></i>
          <h3>No items match your criteria</h3>
          <p>Try correcting the spelling or selecting another category.</p>
        </div>
      `;
      return;
    }

    filteredItems.forEach(item => {
      const isItemInCart = cart.some(cItem => cItem.id === item.id);
      const btnText = isItemInCart ? '<i class="fa-solid fa-circle-check"></i> Added' : '<i class="fa-solid fa-plus"></i> Add to Cart';
      const btnClass = isItemInCart ? 'btn-add-to-cart added' : 'btn-add-to-cart';

      const card = document.createElement('div');
      card.className = 'food-card scroll-reveal';
      card.innerHTML = `
        <div class="food-card-img-wrapper">
          <img src="${item.image}" alt="${item.name}" class="food-card-img" loading="lazy">
          ${item.badge ? `<span class="food-card-badge">${item.badge}</span>` : ''}
          <span class="food-card-rating"><i class="fa-solid fa-star"></i> ${item.rating}</span>
        </div>
        <div class="food-card-body">
          <h3 class="food-card-title">${item.name}</h3>
          <p class="food-card-desc">${item.description}</p>
          <div class="food-card-footer">
            <span class="food-card-price"><small>₹</small>${item.price}</span>
            <button class="${btnClass}" data-id="${item.id}">${btnText}</button>
          </div>
        </div>
      `;
      menuGrid.appendChild(card);
      if (typeof revealObserver !== 'undefined') {
        revealObserver.observe(card);
      }
    });

    // Wire up Add to Cart buttons
    document.querySelectorAll('.btn-add-to-cart').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt(e.currentTarget.getAttribute('data-id'));
        addToCart(id);
      });
    });
  };

  // Search logic
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    if (searchQuery.length > 0) {
      searchClearBtn.style.display = 'block';
    } else {
      searchClearBtn.style.display = 'none';
    }
    renderFoodItems();
  });

  searchClearBtn.addEventListener('click', () => {
    searchInput.value = '';
    searchQuery = '';
    searchClearBtn.style.display = 'none';
    renderFoodItems();
  });

  // Category filter logic
  categoryFilters.addEventListener('click', (e) => {
    if (e.target.classList.contains('filter-chip')) {
      // Toggle chips classes
      document.querySelectorAll('.filter-chip').forEach(chip => chip.classList.remove('active'));
      e.target.classList.add('active');

      currentCategory = e.target.getAttribute('data-category');
      renderFoodItems();
    }
  });

  // Initial menu render
  renderFoodItems();

  // --------------------------------------------------------------------------
  // 8. Shopping Cart Drawer Engine
  // --------------------------------------------------------------------------
  const openCart = () => {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
  };

  const closeCart = () => {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
  };

  [cartToggleDesktop, cartToggleMobile].forEach(btn => {
    if (btn) btn.addEventListener('click', openCart);
  });
  cartCloseBtn.addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', closeCart);
  document.getElementById('cart-shop-now').addEventListener('click', closeCart);

  const saveCart = () => {
    storage.setItem('foodshop_cart', JSON.stringify(cart));
  };

  const updateCartCounts = () => {
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElements.forEach(el => el.textContent = totalCount);
  };

  const renderCart = () => {
    updateCartCounts();
    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
      cartEmptyState.style.display = 'flex';
      cartContentWrapper.style.display = 'none';
      return;
    }

    cartEmptyState.style.display = 'none';
    cartContentWrapper.style.display = 'flex';

    let subTotal = 0;

    cart.forEach(cartItem => {
      const itemPrice = cartItem.price * cartItem.quantity;
      subTotal += itemPrice;

      const itemRow = document.createElement('div');
      itemRow.className = 'cart-item';
      itemRow.innerHTML = `
        <img src="${cartItem.image}" alt="${cartItem.name}">
        <div class="cart-item-details">
          <h4>${cartItem.name}</h4>
          <span class="cart-item-price">₹${itemPrice}</span>
        </div>
        <div class="cart-item-controls">
          <button class="qty-btn qty-minus" data-id="${cartItem.id}"><i class="fa-solid fa-minus"></i></button>
          <span class="cart-item-qty">${cartItem.quantity}</span>
          <button class="qty-btn qty-plus" data-id="${cartItem.id}"><i class="fa-solid fa-plus"></i></button>
        </div>
        <button class="cart-item-remove" data-id="${cartItem.id}"><i class="fa-solid fa-trash-can"></i></button>
      `;
      cartItemsContainer.appendChild(itemRow);
    });

    // Pricing calculation
    const deliveryFee = subTotal > 500 ? 0 : 40;
    const tax = Math.round(subTotal * 0.05); // 5% GST
    const grandTotal = subTotal + deliveryFee + tax;

    cartSubtotal.textContent = `₹${subTotal}`;
    cartDelivery.textContent = deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`;
    cartTax.textContent = `₹${tax}`;
    cartTotal.textContent = `₹${grandTotal}`;

    // Rebind cart list event listeners
    document.querySelectorAll('.qty-minus').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt(e.currentTarget.getAttribute('data-id'));
        changeQuantity(id, -1);
      });
    });

    document.querySelectorAll('.qty-plus').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt(e.currentTarget.getAttribute('data-id'));
        changeQuantity(id, 1);
      });
    });

    document.querySelectorAll('.cart-item-remove').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt(e.currentTarget.getAttribute('data-id'));
        removeFromCart(id);
      });
    });
  };

  const addToCart = (id) => {
    const existingIndex = cart.findIndex(item => item.id === id);
    const itemData = FOOD_ITEMS.find(item => item.id === id);

    if (existingIndex > -1) {
      cart[existingIndex].quantity += 1;
    } else {
      cart.push({
        id: itemData.id,
        name: itemData.name,
        price: itemData.price,
        image: itemData.image,
        quantity: 1
      });
    }

    saveCart();
    renderCart();
    renderFoodItems(); // Refresh menu grid added-state badges
    showToast(`${itemData.name} added to cart`, false);
  };

  const changeQuantity = (id, delta) => {
    const index = cart.findIndex(item => item.id === id);
    if (index > -1) {
      cart[index].quantity += delta;
      if (cart[index].quantity <= 0) {
        const name = cart[index].name;
        cart.splice(index, 1);
        showToast(`${name} removed from cart`, true);
      }
      saveCart();
      renderCart();
      renderFoodItems();
    }
  };

  const removeFromCart = (id) => {
    const index = cart.findIndex(item => item.id === id);
    if (index > -1) {
      const name = cart[index].name;
      cart.splice(index, 1);
      saveCart();
      renderCart();
      renderFoodItems();
      showToast(`${name} removed from cart`, true);
    }
  };

  checkoutBtn.addEventListener('click', () => {
    showToast('Success! Processing checkout...', false);
    setTimeout(() => {
      cart = [];
      saveCart();
      renderCart();
      renderFoodItems();
      closeCart();
      showToast('Order placed! Thank you from CEO Dharani M', false);
    }, 1500);
  });

  // Initial cart render
  renderCart();

  // --------------------------------------------------------------------------
  // 9. Toast System Notifications
  // --------------------------------------------------------------------------
  const showToast = (message, isError) => {
    const toast = document.createElement('div');
    toast.className = `toast ${isError ? 'toast-error' : ''}`;
    toast.innerHTML = `<i class="fa-solid ${isError ? 'fa-circle-xmark' : 'fa-circle-check'}"></i> <span>${message}</span>`;

    toastContainer.appendChild(toast);

    // Auto remove after 3s
    setTimeout(() => {
      toast.style.animation = 'none'; // reset
      toast.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(-20px)';
      setTimeout(() => {
        toast.remove();
      }, 400);
    }, 2800);
  };

  // --------------------------------------------------------------------------
  // 10. Special Claim Offers Handler
  // --------------------------------------------------------------------------
  document.querySelectorAll('.btn-offer-claim').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const applyTarget = e.currentTarget.getAttribute('data-apply');

      // Auto-filter category or pre-fill search box based on claimed offer
      if (applyTarget.includes('Biryani')) {
        currentCategory = 'biryani';
        // Set active chip
        document.querySelectorAll('.filter-chip').forEach(chip => {
          if (chip.getAttribute('data-category') === 'biryani') {
            chip.classList.add('active');
          } else {
            chip.classList.remove('active');
          }
        });
      } else if (applyTarget.includes('Burger')) {
        currentCategory = 'fast-food';
        document.querySelectorAll('.filter-chip').forEach(chip => {
          if (chip.getAttribute('data-category') === 'fast-food') {
            chip.classList.add('active');
          } else {
            chip.classList.remove('active');
          }
        });
      } else if (applyTarget.includes('Mutton')) {
        currentCategory = 'mutton';
        document.querySelectorAll('.filter-chip').forEach(chip => {
          if (chip.getAttribute('data-category') === 'mutton') {
            chip.classList.add('active');
          } else {
            chip.classList.remove('active');
          }
        });
      }

      renderFoodItems();
      showToast(`Discount applied for ${applyTarget}!`, false);
    });
  });

  // --------------------------------------------------------------------------
  // 11. Scroll Stats Counter Animations
  // --------------------------------------------------------------------------
  const statsSection = document.getElementById('statistics');
  let statsTriggered = false;

  const countUp = () => {
    document.querySelectorAll('.stat-number').forEach(stat => {
      const target = parseFloat(stat.getAttribute('data-target'));
      const isDecimal = stat.getAttribute('data-decimal') === 'true';
      const duration = 2000; // 2 seconds
      const startTime = performance.now();

      const updateNumber = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Easing function out-quad
        const easeProgress = progress * (2 - progress);
        const currentVal = easeProgress * target;

        if (isDecimal) {
          stat.textContent = currentVal.toFixed(1);
        } else {
          stat.textContent = Math.floor(currentVal).toLocaleString() + (target >= 1000 ? '+' : '');
        }

        if (progress < 1) {
          requestAnimationFrame(updateNumber);
        } else {
          if (isDecimal) {
            stat.textContent = target.toFixed(1);
          } else {
            stat.textContent = target.toLocaleString() + (target >= 100 ? '+' : '');
          }
        }
      };

      requestAnimationFrame(updateNumber);
    });
  };

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !statsTriggered) {
        statsTriggered = true;
        countUp();
      }
    });
  }, { threshold: 0.3 });

  if (statsSection) {
    statsObserver.observe(statsSection);
  }

  // --------------------------------------------------------------------------
  // 12. Contact Form Submission mock
  // --------------------------------------------------------------------------
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('form-name').value;
      const email = document.getElementById('form-email').value;
      const phone = document.getElementById('form-phone').value;
      const message = document.getElementById('form-message').value;

      // Phone validation (simple length test)
      if (phone.replace(/\D/g, '').length < 8) {
        showToast('Please enter a valid phone number', true);
        return;
      }

      showToast('Sending message...', false);

      setTimeout(() => {
        showToast(`Message Sent! Thank you ${name}`, false);
        contactForm.reset();
      }, 1200);
    });
  }

  // --------------------------------------------------------------------------
  // 13. Back to Top Button
  // --------------------------------------------------------------------------
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('active');
    } else {
      backToTopBtn.classList.remove('active');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

});
