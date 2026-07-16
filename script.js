/* -------------------------------------------------------------
   Organic Food Brand - Premium Script
   Implements interactive frontend functionalities.
------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
    // ---------------------------------------------------------
    // 1. Core State & Data
    // ---------------------------------------------------------
    let cart = JSON.parse(localStorage.getItem('organic_food_brand_cart')) || [];

    // Fictional test database for testimonials
    const testimonials = [
        {
            stars: 5,
            quote: "“The quality of the fresh produce box is unlike anything else we've tried. Everything is soil-grown, clean, and holds its freshness for twice as long. A true daily staple for our home.”",
            author: "A.M.",
            role: "Monthly Subscriber"
        },
        {
            stars: 5,
            quote: "“Their ingredient philosophy is incredibly honest. The stone-pressed pantry essentials have transformed my cooking. I appreciate the transparency of their direct farm sourcing.”",
            author: "T.K.",
            role: "Culinary Enthusiast"
        },
        {
            stars: 5,
            quote: "“The weekly family subscription has simplified our routine completely. Nourishing, vibrant, and beautifully packed in plastic-free boxes. Highly recommend Organic Food Brand!”",
            author: "L.D.",
            role: "Family Box Subscriber"
        }
    ];

    // ---------------------------------------------------------
    // 2. Navigation Scroll & Mobile Toggle
    // ---------------------------------------------------------
    const header = document.querySelector('.header');
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky glassmorphism header on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('open');
            // Update menu icon (hamburger to cross)
            menuToggle.innerHTML = isOpen 
                ? `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>`
                : `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>`;
        });
    }

    // Close mobile menu when nav links are clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('open')) {
                navMenu.classList.remove('open');
                menuToggle.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>`;
            }
        });
    });

    // ---------------------------------------------------------
    // 3. Products Category Filter
    // ---------------------------------------------------------
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active to clicked button
            button.classList.add('active');

            const category = button.getAttribute('data-filter');

            productCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                // Animate filter change
                card.style.opacity = '0';
                card.style.transform = 'scale(0.95) translateY(10px)';
                
                setTimeout(() => {
                    if (category === 'all' || cardCategory === category) {
                        card.style.display = 'flex';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'none';
                        }, 50);
                    } else {
                        card.style.display = 'none';
                    }
                }, 200);
            });
        });
    });

    // ---------------------------------------------------------
    // 4. FAQ Accordion Toggle
    // ---------------------------------------------------------
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const trigger = item.querySelector('.faq-trigger');
        trigger.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all active items (Accordion style)
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
            });
            
            // Toggle clicked item
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // ---------------------------------------------------------
    // 5. Testimonial Carousel
    // ---------------------------------------------------------
    const testimonialTrack = document.querySelector('.testimonial-track');
    const prevBtn = document.querySelector('.carousel-nav-btn.prev');
    const nextBtn = document.querySelector('.carousel-nav-btn.next');
    const dotsContainer = document.querySelector('.carousel-dots');
    let currentSlide = 0;
    let autoPlayTimer;

    // Render testimonial slides dynamically if DOM element is present
    if (testimonialTrack) {
        testimonialTrack.innerHTML = '';
        testimonials.forEach((item, index) => {
            const slide = document.createElement('div');
            slide.className = 'testimonial-slide';
            
            // Stars SVG markup
            let starsHTML = '';
            for (let i = 0; i < item.stars; i++) {
                starsHTML += `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>`;
            }

            slide.innerHTML = `
                <div class="testimonial-stars">${starsHTML}</div>
                <blockquote class="testimonial-quote">${item.quote}</blockquote>
                <div class="testimonial-author">${item.author}</div>
                <div class="testimonial-role">${item.role}</div>
            `;
            testimonialTrack.appendChild(slide);

            // Generate dots
            const dot = document.createElement('button');
            dot.className = `carousel-dot ${index === 0 ? 'active' : ''}`;
            dot.setAttribute('aria-label', `Go to testimonial slide ${index + 1}`);
            dot.addEventListener('click', () => {
                goToSlide(index);
                resetAutoplay();
            });
            dotsContainer.appendChild(dot);
        });

        const dots = document.querySelectorAll('.carousel-dot');

        function goToSlide(index) {
            currentSlide = index;
            testimonialTrack.style.transform = `translateX(-${index * 100}%)`;
            dots.forEach(dot => dot.classList.remove('active'));
            dots[index].classList.add('active');
        }

        function nextSlide() {
            let next = currentSlide + 1;
            if (next >= testimonials.length) {
                next = 0;
            }
            goToSlide(next);
        }

        function prevSlide() {
            let prev = currentSlide - 1;
            if (prev < 0) {
                prev = testimonials.length - 1;
            }
            goToSlide(prev);
        }

        if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetAutoplay(); });
        if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetAutoplay(); });

        // Autoplay
        function startAutoplay() {
            autoPlayTimer = setInterval(nextSlide, 6000);
        }

        function resetAutoplay() {
            clearInterval(autoPlayTimer);
            startAutoplay();
        }

        startAutoplay();
    }

    // ---------------------------------------------------------
    // 6. Dynamic Cart & Slide-out Drawer
    // ---------------------------------------------------------
    const cartOverlay = document.getElementById('cartOverlay');
    const cartCloseBtn = document.getElementById('cartCloseBtn');
    const cartIconBtn = document.getElementById('cartIconBtn');
    const cartBadge = document.querySelector('.cart-badge');
    const cartItemsList = document.querySelector('.cart-items-list');
    const cartSummaryTotal = document.querySelector('.cart-summary-total');
    const checkoutBtn = document.getElementById('checkoutBtn');

    // UI Toast Creator
    function showToast(message) {
        let toastContainer = document.querySelector('.toast-container');
        if (!toastContainer) {
            toastContainer = document.createElement('div');
            toastContainer.className = 'toast-container';
            document.body.appendChild(toastContainer);
        }

        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
            <span>${message}</span>
        `;
        toastContainer.appendChild(toast);

        // Slide out and remove toast after 3 seconds
        setTimeout(() => {
            toast.classList.add('removing');
            toast.addEventListener('transitionend', () => {
                toast.remove();
            });
        }, 3000);
    }

    // Open/Close Cart Drawer
    function openCart() {
        cartOverlay.classList.add('open');
        document.body.style.overflow = 'hidden'; // Lock background scroll
    }

    function closeCart() {
        cartOverlay.classList.remove('open');
        document.body.style.overflow = ''; // Unlock background scroll
    }

    if (cartIconBtn) cartIconBtn.addEventListener('click', openCart);
    if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
    if (cartOverlay) {
        cartOverlay.addEventListener('click', (e) => {
            if (e.target === cartOverlay) closeCart();
        });
    }

    // Save cart state
    function saveCart() {
        localStorage.setItem('organic_food_brand_cart', JSON.stringify(cart));
        updateCartUI();
    }

    // Add item to cart
    function addToCart(id, name, price, image, type = 'product') {
        const existingItem = cart.find(item => item.id === id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id,
                name,
                price: parseFloat(price),
                image,
                quantity: 1,
                type
            });
        }
        saveCart();
        showToast(`Added ${name} to your cart`);
        openCart();
    }

    // Remove or Decrement item quantity
    function updateQty(id, change) {
        const item = cart.find(item => item.id === id);
        if (!item) return;

        item.quantity += change;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== id);
        }
        saveCart();
    }

    // Remove item entirely
    function removeItem(id) {
        const item = cart.find(item => item.id === id);
        const name = item ? item.name : 'Item';
        cart = cart.filter(item => item.id !== id);
        saveCart();
        showToast(`Removed ${name} from your cart`);
    }

    // Update Cart HTML and Counts
    function updateCartUI() {
        // Calculate total count
        const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);
        
        // Update badge count
        if (cartBadge) {
            cartBadge.textContent = totalItemsCount;
            // Hide badge if empty
            cartBadge.style.opacity = totalItemsCount === 0 ? '0' : '1';
        }

        // Render item list
        if (cartItemsList) {
            cartItemsList.innerHTML = '';
            
            if (cart.length === 0) {
                cartItemsList.innerHTML = `<div class="cart-empty-message">Your cart is currently empty.<br><br>Choose from our organic catalog to get started.</div>`;
                if (checkoutBtn) checkoutBtn.setAttribute('disabled', 'true');
            } else {
                if (checkoutBtn) checkoutBtn.removeAttribute('disabled');
                
                cart.forEach(item => {
                    const cartItemEl = document.createElement('div');
                    cartItemEl.className = 'cart-item';
                    
                    cartItemEl.innerHTML = `
                        <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                        <div class="cart-item-details">
                            <div>
                                <h4 class="cart-item-title">${item.name}</h4>
                                <span class="cart-item-price">$${item.price.toFixed(2)} ${item.type === 'subscription' ? '/ wk' : ''}</span>
                            </div>
                            <div class="cart-item-qty">
                                <button class="qty-btn dec-btn" data-id="${item.id}">-</button>
                                <span class="qty-val">${item.quantity}</span>
                                <button class="qty-btn inc-btn" data-id="${item.id}">+</button>
                            </div>
                        </div>
                        <button class="cart-item-remove" data-id="${item.id}" aria-label="Remove item">
                            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>
                        </button>
                    `;
                    cartItemsList.appendChild(cartItemEl);
                });
            }
        }

        // Calculate Subtotal
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        if (cartSummaryTotal) {
            cartSummaryTotal.textContent = `$${subtotal.toFixed(2)}`;
        }
    }

    // Attach click listeners to static "Add to Cart" and "Subscribe" buttons
    document.body.addEventListener('click', (e) => {
        // Target buttons with add-to-cart class
        const targetBtn = e.target.closest('[data-action="add-to-cart"]');
        if (targetBtn) {
            const id = targetBtn.getAttribute('data-id');
            const name = targetBtn.getAttribute('data-name');
            const price = targetBtn.getAttribute('data-price');
            const image = targetBtn.getAttribute('data-image');
            const type = targetBtn.getAttribute('data-type') || 'product';
            
            addToCart(id, name, price, image, type);
        }

        // Increment quantity in drawer
        if (e.target.classList.contains('inc-btn')) {
            const id = e.target.getAttribute('data-id');
            updateQty(id, 1);
        }

        // Decrement quantity in drawer
        if (e.target.classList.contains('dec-btn')) {
            const id = e.target.getAttribute('data-id');
            updateQty(id, -1);
        }

        // Remove item entirely in drawer
        const removeBtn = e.target.closest('.cart-item-remove');
        if (removeBtn) {
            const id = removeBtn.getAttribute('data-id');
            removeItem(id);
        }
    });

    // Initialize Cart rendering
    updateCartUI();

    // ---------------------------------------------------------
    // 7. Modals (Success, Contact, Checkout)
    // ---------------------------------------------------------
    const modalOverlay = document.getElementById('modalOverlay');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalTitle = document.querySelector('.modal-title');
    const modalText = document.querySelector('.modal-text');

    function openModal(title, text) {
        if (modalOverlay) {
            modalTitle.textContent = title;
            modalText.textContent = text;
            modalOverlay.classList.add('open');
            document.body.style.overflow = 'hidden';
        }
    }

    function closeModal() {
        if (modalOverlay) {
            modalOverlay.classList.remove('open');
            document.body.style.overflow = '';
        }
    }

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) closeModal();
        });
    }

    // Checkout button handler
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            closeCart();
            openModal(
                "Order Placed Successfully",
                `Thank you for support. Your mock order of $${subtotal.toFixed(2)} has been accepted. We will gather fresh, organic supplies and dispatch them immediately!`
            );
            
            // Clear cart
            cart = [];
            saveCart();
        });
    }

    // Contact Form Handler
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Simple validation check
            const name = document.getElementById('contactName').value.trim();
            const email = document.getElementById('contactEmail').value.trim();
            
            if (name === "" || email === "") {
                alert("Please fill in your name and email address.");
                return;
            }

            // Success feedback
            openModal(
                "Inquiry Received",
                `Warm greetings, ${name}! Thank you for reaching out to Organic Food Brand. We have received your delivery preferences and order inquiry, and our sustainability team will get back to you within 24 hours.`
            );

            contactForm.reset();
        });
    }

    // Newsletter footer form handler
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('.newsletter-input');
            const email = emailInput.value.trim();
            
            if (email) {
                openModal(
                    "Welcome to Our Circle",
                    `You've successfully subscribed. We look forward to sending you seasonal updates, harvest recipes, and clean eating guides from Organic Food Brand.`
                );
                emailInput.value = '';
            }
        });
    }
});
