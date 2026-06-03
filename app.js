/**
 * BIZCRAFT LANDING PAGE CORE APPLICATION LOGIC
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    /* ==========================================================================
       Mobile Navigation Drawer
       ========================================================================== */
    const mobileToggle = document.querySelector('.mobile-nav-toggle');
    const mobileClose = document.querySelector('.mobile-nav-close');
    const mobileDrawer = document.querySelector('.mobile-drawer');
    const drawerLinks = document.querySelectorAll('.drawer-link');

    if (mobileToggle && mobileClose && mobileDrawer) {
        mobileToggle.addEventListener('click', () => {
            mobileDrawer.classList.add('open');
        });

        mobileClose.addEventListener('click', () => {
            mobileDrawer.classList.remove('open');
        });

        // Close drawer when link clicked
        drawerLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileDrawer.classList.remove('open');
            });
        });
    }

    /* ==========================================================================
       Interactive Preview Builder (Demo Widget)
       ========================================================================== */
    
    // Industry Database Configs
    const industryConfigs = {
        cafe: {
            theme: 'cafe',
            logo: '☕ The Daily Grind',
            phone: '(555) 123-4567',
            heroTitle: 'Fresh Brewed Coffee & Artisan Pastries',
            heroDesc: 'Your cozy neighborhood spot for organic drinks, custom bakery items, and fresh workspace vibes.',
            heroBg: 'linear-gradient(rgba(45, 27, 10, 0.75), rgba(0, 0, 0, 0.75)), url("https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80")',
            ctaMain: 'Reserve a Table',
            ctaSecondary: 'View Menu',
            bookLbl1: 'Date',
            bookLbl2: 'Guests & Time',
            bookBtn: 'Confirm Reservation',
            reviews: [
                { author: 'Marcus K.', stars: 5, text: '"The best atmosphere and cold brew in the city. Staff is incredibly friendly and welcoming!"' },
                { author: 'Elena R.', stars: 5, text: '"Super fast service and their fresh croissants are to die for. Highly recommended!"' }
            ],
            addressTitle: 'Main Street Cafe',
            addressText: '101 Gourmet Ave, Downtown'
        },
        plumber: {
            theme: 'plumber',
            logo: '🔧 Apex Plumbing & Drain',
            phone: '(800) 555-8900',
            heroTitle: '24/7 Professional Plumbing & Repair',
            heroDesc: 'Fast, reliable local plumbing dispatch. From burst pipes to water heaters, we get it fixed right the first time.',
            heroBg: 'linear-gradient(rgba(10, 30, 80, 0.75), rgba(0, 0, 0, 0.75)), url("https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80")',
            ctaMain: 'Request Emergency Dispatch',
            ctaSecondary: 'See Services',
            bookLbl1: 'Service Date',
            bookLbl2: 'Urgency Level',
            bookBtn: 'Request Dispatch Now',
            reviews: [
                { author: 'John D.', stars: 5, text: '"Came out at 2 AM to fix a busted basement valve. Incredibly clean, professional, and fair pricing."' },
                { author: 'Sarah M.', stars: 5, text: '"The only plumbers I trust. Explains everything clearly and doesn\'t charge hidden fees."' }
            ],
            addressTitle: 'Apex Plumbing HQ',
            addressText: '404 Pipe Crossing, Industrial District'
        },
        salon: {
            theme: 'salon',
            logo: '✨ Glow Hair Salon & Spa',
            phone: '(555) 909-3210',
            heroTitle: 'Unveil Your Natural Radiance',
            heroDesc: 'Award-winning boutique hair salon, coloring specialists, and luxury facial treatments in a relaxing sanctuary.',
            heroBg: 'linear-gradient(rgba(80, 10, 50, 0.75), rgba(0, 0, 0, 0.75)), url("https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80")',
            ctaMain: 'Book Appointment',
            ctaSecondary: 'Meet Stylists',
            bookLbl1: 'Preferred Date',
            bookLbl2: 'Select Stylist',
            bookBtn: 'Reserve Styling Slot',
            reviews: [
                { author: 'Rebecca L.', stars: 5, text: '"Best balayage I\'ve ever had. Jenny is an absolute genius and the salon environment is gorgeous!"' },
                { author: 'Chloe V.', stars: 5, text: '"So relaxing. The head massage during the wash is worth it alone. A solid 10/10 recommendation."' }
            ],
            addressTitle: 'Glow Hair & Spa',
            addressText: '88 Aesthetic Way, Fashion Precinct'
        },
        retail: {
            theme: 'retail',
            logo: '👜 Velvet & Vine Boutique',
            phone: '(555) 606-4488',
            heroTitle: 'Curated Fashion for the Modern Soul',
            heroDesc: 'Discover unique seasonal clothing, artisanal accessories, and bespoke home decor items you won\'t find anywhere else.',
            heroBg: 'linear-gradient(rgba(60, 40, 10, 0.75), rgba(0, 0, 0, 0.75)), url("https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80")',
            ctaMain: 'Get Store Pass',
            ctaSecondary: 'Browse Catalog',
            bookLbl1: 'Visit Date',
            bookLbl2: 'Personal Shopper?',
            bookBtn: 'Confirm Store Visit',
            reviews: [
                { author: 'Taylor S.', stars: 5, text: '"Such a cute shop! Picked up three vintage dresses and some gorgeous local jewelry. Lovely staff!"' },
                { author: 'Morgan P.', stars: 5, text: '"Love their curated accessories selection. They support local makers, which is wonderful!"' }
            ],
            addressTitle: 'Velvet & Vine Store',
            addressText: '12 Creative Court, Arts District'
        }
    };

    // DOM Elements for Demo Preview
    const industryTabs = document.querySelectorAll('.industry-tab');
    const simWeb = document.getElementById('simulated-web');
    const simLogo = document.getElementById('sim-logo');
    const simPhoneHeader = document.querySelector('#sim-phone-header span');
    const simHeroBg = document.getElementById('sim-hero-bg');
    const simHeroTitle = document.getElementById('sim-hero-title');
    const simHeroDesc = document.getElementById('sim-hero-desc');
    const simCtaMain = document.getElementById('sim-cta-main');
    const simCtaSecondary = document.getElementById('sim-cta-secondary');
    
    // Form Booking
    const simBookLbl1 = document.getElementById('sim-book-lbl-1');
    const simBookLbl2 = document.getElementById('sim-book-lbl-2');
    const simBookBtn = document.getElementById('sim-book-btn');
    
    // Reviews
    const simReview1Author = document.querySelector('#sim-widget-reviews .review-item:nth-child(1) strong');
    const simReview1Text = document.getElementById('sim-review-1');
    const simReview2Author = document.querySelector('#sim-widget-reviews .review-item:nth-child(2) strong');
    const simReview2Text = document.getElementById('sim-review-2');
    
    // Address
    const simAddressTitle = document.getElementById('sim-address-title');
    const simAddressText = document.getElementById('sim-address-text');
    const simMobileCallBtn = document.querySelector('.mobile-call-button');

    // Industry Switch Logic
    function updateIndustryDemo(industryKey) {
        const data = industryConfigs[industryKey];
        if (!data) return;

        // Apply industry specific theme attributes
        simWeb.setAttribute('data-theme', data.theme);
        
        // Update header & text content
        simLogo.textContent = data.logo;
        simPhoneHeader.textContent = data.phone;
        
        // Background and Hero
        simHeroBg.style.backgroundImage = data.heroBg;
        simHeroTitle.textContent = data.heroTitle;
        simHeroDesc.textContent = data.heroDesc;
        simCtaMain.textContent = data.ctaMain;
        simCtaSecondary.textContent = data.ctaSecondary;
        
        // Booking Widget
        simBookLbl1.textContent = data.bookLbl1;
        simBookLbl2.textContent = data.bookLbl2;
        simBookBtn.textContent = data.bookBtn;
        
        // Reviews Widget
        if (data.reviews && data.reviews.length >= 2) {
            simReview1Author.textContent = data.reviews[0].author;
            simReview1Text.textContent = data.reviews[0].text;
            simReview2Author.textContent = data.reviews[1].author;
            simReview2Text.textContent = data.reviews[1].text;
        }
        
        // Map Widget
        simAddressTitle.textContent = data.addressTitle;
        simAddressText.textContent = data.addressText;
        
        // Mobile sticky call
        if (simMobileCallBtn) {
            simMobileCallBtn.innerHTML = `<i data-lucide="phone"></i> Call to Inquire ${data.phone}`;
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        }
    }

    // Bind Industry Click Listeners
    industryTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Toggle tabs active class
            industryTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Re-render simulated layout
            const industry = tab.getAttribute('data-industry');
            updateIndustryDemo(industry);
        });
    });

    // Features Checkboxes Toggling
    const toggleBooking = document.getElementById('toggle-booking');
    const toggleReviews = document.getElementById('toggle-reviews');
    const toggleMaps = document.getElementById('toggle-maps');
    const toggleCall = document.getElementById('toggle-call');

    const widgetBooking = document.getElementById('sim-widget-booking');
    const widgetReviews = document.getElementById('sim-widget-reviews');
    const widgetMaps = document.getElementById('sim-widget-maps');
    const widgetCall = document.getElementById('sim-widget-call');

    function updateWidgetVisibilities() {
        if (toggleBooking && widgetBooking) {
            widgetBooking.classList.toggle('hide-widget', !toggleBooking.checked);
        }
        if (toggleReviews && widgetReviews) {
            widgetReviews.classList.toggle('hide-widget', !toggleReviews.checked);
        }
        if (toggleMaps && widgetMaps) {
            widgetMaps.classList.toggle('hide-widget', !toggleMaps.checked);
        }
        if (toggleCall && widgetCall) {
            const isMobileViewport = document.getElementById('preview-viewport').classList.contains('mobile');
            widgetCall.style.display = (toggleCall.checked && isMobileViewport) ? 'block' : 'none';
        }
    }

    [toggleBooking, toggleReviews, toggleMaps, toggleCall].forEach(checkbox => {
        if (checkbox) {
            checkbox.addEventListener('change', updateWidgetVisibilities);
        }
    });

    // Device Switcher
    const deviceIndicators = document.querySelectorAll('.frame-indicators .indicator');
    const previewViewport = document.getElementById('preview-viewport');

    deviceIndicators.forEach(indicator => {
        indicator.addEventListener('click', () => {
            deviceIndicators.forEach(i => i.classList.remove('active'));
            indicator.classList.add('active');

            const device = indicator.getAttribute('data-device');
            if (device === 'mobile') {
                previewViewport.classList.remove('desktop');
                previewViewport.classList.add('mobile');
            } else {
                previewViewport.classList.remove('mobile');
                previewViewport.classList.add('desktop');
            }
            updateWidgetVisibilities();
        });
    });

    // Initialize with Cafe Theme
    updateIndustryDemo('cafe');
    updateWidgetVisibilities();


    /* ==========================================================================
       Pricing Estimator Calculator
       ========================================================================== */
    const billingPeriod = document.getElementById('billing-period-checkbox');
    const labelMonthly = document.getElementById('label-monthly');
    const labelAnnual = document.getElementById('label-annual');
    const calculatedPrice = document.getElementById('calculated-price');
    const calculatedPeriod = document.getElementById('calculated-period');
    const discountNote = document.getElementById('discount-note');

    // Addons
    const addOnBooking = document.getElementById('addon-booking');
    const addOnReviews = document.getElementById('addon-reviews');
    const addOnSMS = document.getElementById('addon-sms');
    const addOnEcommerce = document.getElementById('addon-ecommerce');

    function calculateTotalPrice() {
        let baseCost = 19; // Base platform price per month
        
        // Add additional feature prices if checked
        if (addOnBooking && addOnBooking.checked) baseCost += 10;
        if (addOnReviews && addOnReviews.checked) baseCost += 5;
        if (addOnSMS && addOnSMS.checked) baseCost += 5;
        if (addOnEcommerce && addOnEcommerce.checked) baseCost += 15;

        const isAnnual = billingPeriod && billingPeriod.checked;
        
        if (isAnnual) {
            // Apply 20% discount for annual subscription
            const annualCostPerMonth = Math.round(baseCost * 0.8);
            const totalYearlyCost = Math.round(annualCostPerMonth * 12);
            
            calculatedPrice.textContent = annualCostPerMonth;
            calculatedPeriod.textContent = '/mo';
            if (discountNote) {
                discountNote.textContent = `Billed annually ($${totalYearlyCost}/yr)`;
                discountNote.classList.remove('hidden');
            }
            if (labelAnnual) labelAnnual.classList.add('active');
            if (labelMonthly) labelMonthly.classList.remove('active');
        } else {
            calculatedPrice.textContent = baseCost;
            calculatedPeriod.textContent = '/mo';
            if (discountNote) {
                discountNote.classList.add('hidden');
            }
            if (labelMonthly) labelMonthly.classList.add('active');
            if (labelAnnual) labelAnnual.classList.remove('active');
        }
        
        // Add entry transition effect on price changing
        calculatedPrice.classList.remove('price-pop');
        void calculatedPrice.offsetWidth; // Trigger reflow
        calculatedPrice.classList.add('price-pop');
    }

    // Attach listeners
    [billingPeriod, addOnBooking, addOnReviews, addOnSMS, addOnEcommerce].forEach(elem => {
        if (elem) {
            elem.addEventListener('change', calculateTotalPrice);
        }
    });

    // CSS styling addition for price popping
    const styleElem = document.createElement('style');
    styleElem.innerHTML = `
        @keyframes pricePop {
            0% { transform: scale(0.9); opacity: 0.5; }
            100% { transform: scale(1); opacity: 1; }
        }
        .price-pop {
            animation: pricePop 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
    `;
    document.head.appendChild(styleElem);

    // Initial pricing call
    calculateTotalPrice();


    /* ==========================================================================
       Testimonials Carousel
       ========================================================================== */
    const testimonialSlides = document.querySelectorAll('.testimonial-slide');
    const testimonialDots = document.querySelectorAll('#slider-dots .dot');
    const sliderPrev = document.getElementById('slider-prev');
    const sliderNext = document.getElementById('slider-next');
    
    let currentSlideIdx = 0;
    let autoRotationTimer = null;

    function showSlide(idx) {
        if (testimonialSlides.length === 0) return;
        
        // Wrap indexes
        if (idx >= testimonialSlides.length) currentSlideIdx = 0;
        else if (idx < 0) currentSlideIdx = testimonialSlides.length - 1;
        else currentSlideIdx = idx;

        // Toggle active states
        testimonialSlides.forEach((slide, i) => {
            slide.classList.toggle('active', i === currentSlideIdx);
        });

        testimonialDots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentSlideIdx);
        });
    }

    function startAutoRotation() {
        stopAutoRotation(); // Prevent duplicates
        autoRotationTimer = setInterval(() => {
            showSlide(currentSlideIdx + 1);
        }, 6000);
    }

    function stopAutoRotation() {
        if (autoRotationTimer) {
            clearInterval(autoRotationTimer);
        }
    }

    // Set Slider Clicks
    if (sliderPrev && sliderNext) {
        sliderPrev.addEventListener('click', () => {
            stopAutoRotation();
            showSlide(currentSlideIdx - 1);
            startAutoRotation();
        });

        sliderNext.addEventListener('click', () => {
            stopAutoRotation();
            showSlide(currentSlideIdx + 1);
            startAutoRotation();
        });
    }

    testimonialDots.forEach(dot => {
        dot.addEventListener('click', () => {
            const index = parseInt(dot.getAttribute('data-index'), 10);
            stopAutoRotation();
            showSlide(index);
            startAutoRotation();
        });
    });

    // Start auto rotation
    startAutoRotation();


    /* ==========================================================================
       FAQ Accordion
       ========================================================================== */
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(btn => {
        btn.addEventListener('click', () => {
            const faqItem = btn.parentElement;
            const faqAnswer = faqItem.querySelector('.faq-answer');
            const isActive = faqItem.classList.contains('active');

            // Collapse other items
            document.querySelectorAll('.faq-item').forEach(item => {
                if (item !== faqItem) {
                    item.classList.remove('active');
                    item.querySelector('.faq-answer').style.maxHeight = null;
                }
            });

            // Toggle current item
            if (isActive) {
                faqItem.classList.remove('active');
                faqAnswer.style.maxHeight = null;
            } else {
                faqItem.classList.add('active');
                faqAnswer.style.maxHeight = faqAnswer.scrollHeight + 'px';
            }
        });
    });


    /* ==========================================================================
       Forms Mockups & Notifications
       ========================================================================== */
    const instantBuilderForm = document.getElementById('instant-builder-form');
    const newsletterForm = document.getElementById('newsletter-form');

    function showNotification(message, type = 'success') {
        // Create custom premium notification toast
        const toast = document.createElement('div');
        toast.className = `toast-notice ${type}`;
        toast.innerHTML = `
            <div class="toast-content">
                <i data-lucide="${type === 'success' ? 'check-circle' : 'info'}"></i>
                <span>${message}</span>
            </div>
        `;
        document.body.appendChild(toast);

        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }

        // Styles for toast notices
        const styleNotice = document.createElement('style');
        styleNotice.innerHTML = `
            .toast-notice {
                position: fixed;
                bottom: 30px;
                right: 30px;
                background: var(--bg-panel);
                backdrop-filter: blur(12px);
                border: 1px solid var(--border-color-glow);
                box-shadow: 0 10px 30px rgba(0,0,0,0.5);
                border-radius: var(--radius-sm);
                padding: 16px 24px;
                z-index: 10000;
                transform: translateY(100px);
                opacity: 0;
                transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.4s ease;
            }
            .toast-notice.show {
                transform: translateY(0);
                opacity: 1;
            }
            .toast-content {
                display: flex;
                align-items: center;
                gap: 12px;
                color: white;
                font-weight: 600;
                font-size: 14px;
            }
            .toast-notice.success i { color: var(--color-teal); }
            .toast-notice.error i { color: #f87171; }
        `;
        document.head.appendChild(styleNotice);

        // Animate
        setTimeout(() => toast.classList.add('show'), 50);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400);
        }, 4000);
    }

    if (instantBuilderForm) {
        instantBuilderForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const location = document.getElementById('form-location').value;
            const industry = document.getElementById('form-industry').value;
            
            showNotification(`Generating your ${industry} website in ${location}... Standby!`);
            
            // Redirect simulation after a short delay
            setTimeout(() => {
                showNotification(`Website ready! Loading dashboard.`, 'success');
            }, 2500);
        });
    }

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = newsletterForm.querySelector('input').value;
            showNotification(`Thank you! Subscription confirmed for ${email}.`, 'success');
            newsletterForm.reset();
        });
    }
});
