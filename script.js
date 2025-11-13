// Navbar scroll effect
const navbar = document.getElementById('navbar');
const scrollToTopBtn = document.getElementById('scrollToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Show/hide scroll to top button
    if (window.scrollY > 300) {
        scrollToTopBtn.classList.add('visible');
    } else {
        scrollToTopBtn.classList.remove('visible');
    }
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 70; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            const navMenu = document.getElementById('navMenu');
            navMenu.classList.remove('active');
        }
    });
});

// Scroll to top button
scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Fade-in animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all sections and menu items
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.about, .menu, .contact');
    const menuItems = document.querySelectorAll('.menu-item');
    
    sections.forEach(section => {
        section.classList.add('fade-in');
        observer.observe(section);
    });
    
    menuItems.forEach((item, index) => {
        item.classList.add('fade-in');
        // Add slight delay for staggered animation
        item.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(item);
    });
});

// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// Form submission handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        // Formspree will handle the submission
        // You can add custom success message here if needed
        console.log('Form submitted');
    });
}

// Add active class to current nav link based on scroll position
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ============================================
// ONLINE ORDER SYSTEM - CART FUNCTIONALITY
// ============================================

// Cart state management
let cart = [];

// DOM elements for cart
const cartIcon = document.getElementById('cartIcon');
const cartCount = document.getElementById('cartCount');
const cartModal = document.getElementById('cartModal');
const cartClose = document.getElementById('cartClose');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const deliveryModal = document.getElementById('deliveryModal');
const deliveryClose = document.getElementById('deliveryClose');
const deliveryForm = document.getElementById('deliveryForm');
const confirmationModal = document.getElementById('confirmationModal');
const confirmationClose = document.getElementById('confirmationClose');

// Add to cart functionality
document.querySelectorAll('.btn-add-cart').forEach(button => {
    button.addEventListener('click', (e) => {
        const name = button.getAttribute('data-name');
        const price = parseFloat(button.getAttribute('data-price'));
        
        // Check if item already exists in cart
        const existingItem = cart.find(item => item.name === name);
        
        if (existingItem) {
            // Increase quantity if item exists
            existingItem.quantity += 1;
        } else {
            // Add new item to cart
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }
        
        // Update cart display
        updateCartDisplay();
        
        // Show success feedback
        button.textContent = 'Added!';
        button.style.background = '#27ae60';
        setTimeout(() => {
            button.textContent = 'Add to Cart';
            button.style.background = '';
        }, 1000);
    });
});

// Update cart display
function updateCartDisplay() {
    // Update cart count badge
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items list
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        checkoutBtn.disabled = true;
    } else {
        cartItems.innerHTML = cart.map((item, index) => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>$${item.price.toFixed(2)} each</p>
                </div>
                <div class="cart-item-controls">
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="decreaseQuantity(${index})">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn" onclick="increaseQuantity(${index})">+</button>
                    </div>
                    <span class="item-total">$${(item.price * item.quantity).toFixed(2)}</span>
                    <button class="remove-item" onclick="removeFromCart(${index})" aria-label="Remove item">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');
        checkoutBtn.disabled = false;
    }
    
    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toFixed(2);
}

// Quantity control functions (made global for onclick handlers)
window.increaseQuantity = function(index) {
    cart[index].quantity += 1;
    updateCartDisplay();
};

window.decreaseQuantity = function(index) {
    if (cart[index].quantity > 1) {
        cart[index].quantity -= 1;
    } else {
        removeFromCart(index);
    }
    updateCartDisplay();
};

window.removeFromCart = function(index) {
    cart.splice(index, 1);
    updateCartDisplay();
};

// Open cart modal
cartIcon.addEventListener('click', () => {
    cartModal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
});

// Close cart modal
cartClose.addEventListener('click', () => {
    cartModal.classList.remove('active');
    document.body.style.overflow = '';
});

// Close cart modal when clicking outside
cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        cartModal.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Checkout button - opens delivery form
checkoutBtn.addEventListener('click', () => {
    cartModal.classList.remove('active');
    deliveryModal.classList.add('active');
    document.body.style.overflow = 'hidden';
});

// Close delivery modal
deliveryClose.addEventListener('click', () => {
    deliveryModal.classList.remove('active');
    document.body.style.overflow = '';
});

// Close delivery modal when clicking outside
deliveryModal.addEventListener('click', (e) => {
    if (e.target === deliveryModal) {
        deliveryModal.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Delivery form submission
deliveryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = {
        name: document.getElementById('deliveryName').value,
        address: document.getElementById('deliveryAddress').value,
        phone: document.getElementById('deliveryPhone').value,
        notes: document.getElementById('orderNotes').value,
        items: cart,
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    };
    
    // Log order (in production, this would be sent to a server)
    console.log('Order placed:', formData);
    
    // Close delivery modal
    deliveryModal.classList.remove('active');
    
    // Show confirmation modal
    confirmationModal.classList.add('active');
    
    // Clear cart
    cart = [];
    updateCartDisplay();
    
    // Reset form
    deliveryForm.reset();
});

// Close confirmation modal
confirmationClose.addEventListener('click', () => {
    confirmationModal.classList.remove('active');
    document.body.style.overflow = '';
});

// Close confirmation modal when clicking outside
confirmationModal.addEventListener('click', (e) => {
    if (e.target === confirmationModal) {
        confirmationModal.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// ============================================
// PREMIUM PRODUCTS - CATEGORY FILTER
// ============================================

// Filter buttons functionality
document.querySelectorAll('.filter-btn').forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        // Add active class to clicked button
        button.classList.add('active');
        
        // Get filter value
        const filter = button.getAttribute('data-filter');
        
        // Filter products
        document.querySelectorAll('.product-item').forEach(item => {
            if (filter === 'all' || item.getAttribute('data-category') === filter) {
                item.classList.remove('hide');
            } else {
                item.classList.add('hide');
            }
        });
    });
});

// ============================================
// NEWSLETTER SIGNUP FORM
// ============================================

const newsletterForm = document.getElementById('newsletterForm');

newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = newsletterForm.querySelector('input[type="email"]').value;
    
    // Log subscription (in production, this would be sent to a server)
    console.log('Newsletter subscription:', email);
    
    // Show success message
    const submitBtn = newsletterForm.querySelector('button');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Subscribed!';
    submitBtn.style.background = '#27ae60';
    
    // Reset form
    newsletterForm.reset();
    
    // Reset button after 2 seconds
    setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.style.background = '';
    }, 2000);
});

// ============================================
// VIDEO HANDLING - PROMOTIONAL VIDEO
// ============================================

// Ensure video plays correctly
document.addEventListener('DOMContentLoaded', () => {
    const promoVideo = document.querySelector('.promo-video video');
    
    if (promoVideo) {
        // Try to play the video
        promoVideo.play().catch(error => {
            console.log('Video autoplay prevented:', error);
            // Video will still show background image fallback
        });
        
        // Handle video loading errors
        promoVideo.addEventListener('error', () => {
            console.log('Video failed to load, showing background image fallback');
            // Background image is already set in CSS as fallback
        });
        
        // Ensure video loops properly
        promoVideo.addEventListener('ended', () => {
            promoVideo.currentTime = 0;
            promoVideo.play();
        });
    }
});

// ============================================
// FADE-IN ANIMATIONS FOR NEW SECTIONS
// ============================================

// Observe new sections for fade-in animation
document.addEventListener('DOMContentLoaded', () => {
    // Add fade-in class to new sections
    const newSections = document.querySelectorAll('.promo-video, .premium-products, .testimonials, .newsletter');
    const productItems = document.querySelectorAll('.product-item');
    const testimonialItems = document.querySelectorAll('.testimonial-item');
    
    newSections.forEach(section => {
        section.classList.add('fade-in');
        observer.observe(section);
    });
    
    productItems.forEach((item, index) => {
        item.classList.add('fade-in');
        item.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(item);
    });
    
    testimonialItems.forEach((item, index) => {
        item.classList.add('fade-in');
        item.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(item);
    });
});

