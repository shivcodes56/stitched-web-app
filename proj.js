document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileMenuOverlay = document.createElement('div');
    mobileMenuOverlay.classList.add('mobile-menu-overlay');
    document.body.appendChild(mobileMenuOverlay);
    
    mobileMenuBtn.addEventListener('click', function() {
        mobileMenu.classList.toggle('active');
        mobileMenuOverlay.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    });
    
    mobileMenuOverlay.addEventListener('click', function() {
        mobileMenu.classList.remove('active');
        mobileMenuOverlay.classList.remove('active');
        document.body.classList.remove('no-scroll');
    });
    
    // Close mobile menu when clicking a link
    const mobileMenuLinks = document.querySelectorAll('.mobile-menu a');
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            mobileMenuOverlay.classList.remove('active');
            document.body.classList.remove('no-scroll');
        });
    });
    
    // Header scroll effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Back to top button
    const backToTopBtn = document.getElementById('backToTop');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('active');
        } else {
            backToTopBtn.classList.remove('active');
        }
    });
    
    // Service modal
    const serviceCards = document.querySelectorAll('.service-card a[data-service]');
    const serviceModal = document.getElementById('serviceModal');
    const closeModal = document.querySelector('.close-modal');
    
    // Service data
    const servicesData = {
        'custom-stitching': {
            title: 'Custom Stitching',
            description: 'Our custom stitching service creates garments tailored specifically to your measurements and style preferences. We work with a wide range of fabrics and styles to bring your vision to life.',
            process: [
                'Initial consultation and measurement',
                'Fabric selection',
                'Design finalization',
                'First fitting',
                'Final adjustments',
                'Delivery'
            ],
            pricing: 'Starting from $50 for basic items',
            image: 'https://images.unsplash.com/photo-1596704017256-9a8a8b0b0b0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=880&q=80'
        },
        'alterations': {
            title: 'Alterations',
            description: 'Perfect the fit of your existing garments with our expert alteration services. We can adjust sleeves, hems, waistlines, and more to ensure your clothes fit you perfectly.',
            process: [
                'Garment assessment',
                'Measurement and pinning',
                'Alteration execution',
                'Final fitting (if needed)',
                'Quality check',
                'Ready for pickup/delivery'
            ],
            pricing: 'Starting from $15 for basic alterations',
            image: 'https://images.unsplash.com/photo-1595959183082-7b570b7e08e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=880&q=80'
        },
        'bridal-formal': {
            title: 'Bridal & Formal',
            description: 'Specialized services for wedding dresses, suits, and formal wear. Our experienced tailors understand the importance of these special occasion garments.',
            process: [
                'Detailed consultation',
                'Multiple fitting sessions',
                'Precise adjustments',
                'Final detailing',
                'Steam and press',
                'Ready for your big day'
            ],
            pricing: 'Starting from $100 for bridal alterations',
            image: 'https://images.unsplash.com/photo-1595959183082-7b570b7e08e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=880&q=80'
        },
        'repairs': {
            title: 'Repairs',
            description: 'Fix tears, replace zippers, and restore your favorite garments. We can breathe new life into damaged clothing items.',
            process: [
                'Damage assessment',
                'Repair plan',
                'Fabric matching (if needed)',
                'Repair execution',
                'Quality check',
                'Ready for pickup'
            ],
            pricing: 'Starting from $10 for simple repairs',
            image: 'https://images.unsplash.com/photo-1595959183082-7b570b7e08e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=880&q=80'
        },
        'home-textiles': {
            title: 'Home Textiles',
            description: 'Custom curtains, cushions, and other home textile services. We can create or alter home decor items to match your style and measurements.',
            process: [
                'Consultation and measurement',
                'Fabric selection',
                'Design approval',
                'Creation/alteration',
                'Final inspection',
                'Delivery/installation'
            ],
            pricing: 'Starting from $40 for basic items',
            image: 'https://images.unsplash.com/photo-1595959183082-7b570b7e08e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=880&q=80'
        },
        'other': {
            title: 'Other Services',
            description: 'Special requests? We can handle unique tailoring needs too. Contact us to discuss your specific requirements.',
            process: [
                'Consultation',
                'Custom solution design',
                'Price quote',
                'Service execution',
                'Final approval',
                'Completion'
            ],
            pricing: 'Varies by project - contact for quote',
            image: 'https://images.unsplash.com/photo-1595959183082-7b570b7e08e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=880&q=80'
        }
    };
    
    serviceCards.forEach(card => {
        card.addEventListener('click', function(e) {
            e.preventDefault();
            const serviceType = this.getAttribute('data-service');
            const service = servicesData[serviceType];
            
            document.getElementById('modalServiceTitle').textContent = service.title;
            document.getElementById('modalServiceDescription').textContent = service.description;
            document.getElementById('modalServicePricing').textContent = service.pricing;
            document.getElementById('modalServiceImage').src = service.image;
            
            const processList = document.getElementById('modalServiceProcess');
            processList.innerHTML = '';
            service.process.forEach(step => {
                const li = document.createElement('li');
                li.textContent = step;
                processList.appendChild(li);
            });
            
            serviceModal.classList.add('active');
            document.body.classList.add('no-scroll');
        });
    });
    
    closeModal.addEventListener('click', function() {
        serviceModal.classList.remove('active');
        document.body.classList.remove('no-scroll');
    });
    
    // Close modal when clicking outside
    serviceModal.addEventListener('click', function(e) {
        if (e.target === serviceModal) {
            serviceModal.classList.remove('active');
            document.body.classList.remove('no-scroll');
        }
    });
    
    // Gallery thumbnail click
    const thumbnails = document.querySelectorAll('.gallery-thumbs img');
    const mainImage = document.querySelector('.gallery-main img');
    
    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', function() {
            mainImage.src = this.src;
            
            thumbnails.forEach(t => t.style.borderColor = 'transparent');
            this.style.borderColor = '#e74c3c';
        });
    });
    
    // Design Studio functionality
    const garmentType = document.getElementById('garment-type');
    const fabricSamples = document.querySelectorAll('.fabric-sample');
    const colorOptions = document.querySelectorAll('.color-option');
    const styleCheckboxes = document.querySelectorAll('.style-options input');
    const measurementInputs = document.querySelectorAll('.measurement-inputs input');
    const garmentPreview = document.getElementById('garment-preview');
    const designSummaryList = document.getElementById('design-summary-list');
    const estimatedPrice = document.getElementById('estimated-price');
    const addToCartBtn = document.getElementById('add-to-cart');
    
    // Garment type change
    garmentType.addEventListener('change', function() {
        updateDesignSummary();
        updateEstimatedPrice();
    });
    
    // Fabric selection
    fabricSamples.forEach(sample => {
        sample.addEventListener('click', function() {
            fabricSamples.forEach(s => s.classList.remove('active'));
            this.classList.add('active');
            updateDesignSummary();
            updateEstimatedPrice();
        });
    });
    
    // Color selection
    colorOptions.forEach(option => {
        option.addEventListener('click', function() {
            colorOptions.forEach(o => o.classList.remove('active'));
            this.classList.add('active');
            updateDesignSummary();
        });
    });
    
    // Style options
    styleCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            updateDesignSummary();
            updateEstimatedPrice();
        });
    });
    
    // Measurement inputs
    measurementInputs.forEach(input => {
        input.addEventListener('input', function() {
            updateDesignSummary();
            updateEstimatedPrice();
        });
    });
    
    // Update design summary
    function updateDesignSummary() {
        const selectedGarment = garmentType.options[garmentType.selectedIndex].text;
        const selectedFabric = document.querySelector('.fabric-sample.active')?.querySelector('span').textContent || 'Cotton';
        const selectedColor = document.querySelector('.color-option.active')?.getAttribute('data-color') || '#2c3e50';
        const colorName = getColorName(selectedColor);
        
        const selectedStyles = [];
        styleCheckboxes.forEach(checkbox => {
            if (checkbox.checked) {
                selectedStyles.push(checkbox.value);
            }
        });
        
        const styleText = selectedStyles.length > 0 ? 
            selectedStyles.map(s => s.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(', ') : 
            'Standard';
        
        designSummaryList.innerHTML = `
            <li>Garment: ${selectedGarment}</li>
            <li>Fabric: ${selectedFabric}</li>
            <li>Color: ${colorName}</li>
            <li>Style: ${styleText}</li>
            <li>Chest: ${document.getElementById('chest').value}"</li>
            <li>Waist: ${document.getElementById('waist').value}"</li>
            <li>Hips: ${document.getElementById('hips').value}"</li>
            <li>Length: ${document.getElementById('length').value}"</li>
        `;
    }
    
    // Get color name from hex
    function getColorName(hex) {
        const colors = {
            '#2c3e50': 'Navy Blue',
            '#e74c3c': 'Red',
            '#3498db': 'Blue',
            '#f1c40f': 'Yellow',
            '#2ecc71': 'Green',
            '#9b59b6': 'Purple',
            '#ffffff': 'White',
            '#000000': 'Black'
        };
        return colors[hex] || hex;
    }
    
    // Update estimated price
    function updateEstimatedPrice() {
        const garment = garmentType.value;
        const hasCuffed = document.querySelector('input[value="cuffed"]').checked;
        const hasPleated = document.querySelector('input[value="pleated"]').checked;
        const hasHighWaist = document.querySelector('input[value="high-waist"]').checked;
        const hasVNeck = document.querySelector('input[value="v-neck"]').checked;
        
        let basePrice = 50; // Default base price
        
        // Adjust base price based on garment type
        switch(garment) {
            case 'shirt':
                basePrice = 45;
                break;
            case 'pants':
                basePrice = 55;
                break;
            case 'dress':
                basePrice = 80;
                break;
            case 'suit':
                basePrice = 120;
                break;
            case 'skirt':
                basePrice = 40;
                break;
        }
        
        // Add options cost
        if (hasCuffed) basePrice += 5;
        if (hasPleated) basePrice += 10;
        if (hasHighWaist) basePrice += 8;
        if (hasVNeck) basePrice += 5;
        
        estimatedPrice.textContent = `$${basePrice.toFixed(2)}`;
    }
    
    // Add to cart functionality
    addToCartBtn.addEventListener('click', function() {
        const successModal = document.getElementById('successModal');
        const successTitle = document.getElementById('successModalTitle');
        const successMessage = document.getElementById('successModalMessage');
        
        successTitle.textContent = 'Design Added to Cart';
        successMessage.textContent = 'Your custom garment design has been added to your cart. Proceed to checkout or continue browsing.';
        
        successModal.classList.add('active');
        document.body.classList.add('no-scroll');
    });
    
    // Close success modal
    const closeSuccessModal = document.querySelector('.close-success-modal');
    closeSuccessModal.addEventListener('click', function() {
        document.getElementById('successModal').classList.remove('active');
        document.body.classList.remove('no-scroll');
    });
    
    // Booking form calendar
    const prevMonthBtn = document.getElementById('prev-month');
    const nextMonthBtn = document.getElementById('next-month');
    const currentMonthEl = document.getElementById('current-month');
    const calendarDays = document.getElementById('calendar-days');
    
    let currentDate = new Date();
    
    function renderCalendar() {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        
        currentMonthEl.textContent = new Intl.DateTimeFormat('en-US', { 
            month: 'long', 
            year: 'numeric' 
        }).format(currentDate);
        
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDay = firstDay.getDay();
        
        calendarDays.innerHTML = '';
        
        // Previous month days
        for (let i = 0; i < startingDay; i++) {
            const dayElement = document.createElement('div');
            dayElement.classList.add('calendar-day', 'unavailable');
            calendarDays.appendChild(dayElement);
        }
        
        // Current month days
        const today = new Date();
        const currentDay = today.getDate();
        const currentMonth = today.getMonth();
        const currentYear = today.getFullYear();
        
        for (let i = 1; i <= daysInMonth; i++) {
            const dayElement = document.createElement('div');
            dayElement.classList.add('calendar-day');
            dayElement.textContent = i;
            
            // Mark today
            if (i === currentDay && month === currentMonth && year === currentYear) {
                dayElement.classList.add('today');
            }
            
            // Randomly mark some days as available (for demo)
            if (Math.random() > 0.3) {
                dayElement.classList.add('available');
            } else {
                dayElement.classList.add('unavailable');
            }
            
            calendarDays.appendChild(dayElement);
        }
    }
    
    prevMonthBtn.addEventListener('click', function() {
        currentDate.setMonth(currentDate.getMonth() - 1);
        renderCalendar();
    });
    
    nextMonthBtn.addEventListener('click', function() {
        currentDate.setMonth(currentDate.getMonth() + 1);
        renderCalendar();
    });
    
    renderCalendar();
    
    // Booking form submission
    const bookingForm = document.getElementById('booking-form');
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const successModal = document.getElementById('successModal');
        const successTitle = document.getElementById('successModalTitle');
        const successMessage = document.getElementById('successModalMessage');
        
        successTitle.textContent = 'Appointment Booked!';
        successMessage.textContent = 'Your appointment has been booked successfully. We\'ll contact you shortly to confirm the details.';
        
        successModal.classList.add('active');
        document.body.classList.add('no-scroll');
        
        // Reset form
        bookingForm.reset();
    });
    
    // Contact form submission
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const successModal = document.getElementById('successModal');
        const successTitle = document.getElementById('successModalTitle');
        const successMessage = document.getElementById('successModalMessage');
        
        successTitle.textContent = 'Message Sent!';
        successMessage.textContent = 'Thank you for your message. We\'ll get back to you as soon as possible.';
        
        successModal.classList.add('active');
        document.body.classList.add('no-scroll');
        
        // Reset form
        contactForm.reset();
    });
    
    // Newsletter form submission
    const newsletterForm = document.getElementById('newsletter-form');
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const successModal = document.getElementById('successModal');
        const successTitle = document.getElementById('successModalTitle');
        const successMessage = document.getElementById('successModalMessage');
        
        successTitle.textContent = 'Subscribed!';
        successMessage.textContent = 'Thank you for subscribing to our newsletter. You\'ll receive our next update soon.';
        
        successModal.classList.add('active');
        document.body.classList.add('no-scroll');
        
        // Reset form
        newsletterForm.reset();
    });
    
    // Testimonial slider
    document.addEventListener('DOMContentLoaded', function() {
        const slides = document.querySelectorAll('.testimonial-slide');
        const dots = document.querySelectorAll('.dot');
        const prevBtn = document.querySelector('.slider-prev');
        const nextBtn = document.querySelector('.slider-next');
        let currentSlide = 0;
        let slideInterval;
    
        // Initialize slider
        function initSlider() {
            showSlide(currentSlide);
            startAutoSlide();
            
            // Pause on hover
            const slider = document.querySelector('.testimonial-slider');
            if (slider) {
                slider.addEventListener('mouseenter', pauseAutoSlide);
                slider.addEventListener('mouseleave', startAutoSlide);
            }
        }
    
        // Show specific slide
        function showSlide(n) {
            // Loop slides
            currentSlide = (n + slides.length) % slides.length;
            
            // Update slides
            slides.forEach(slide => slide.classList.remove('active'));
            slides[currentSlide].classList.add('active');
            
            // Update dots (if they exist)
            if (dots.length > 0) {
                dots.forEach(dot => dot.classList.remove('active'));
                dots[currentSlide].classList.add('active');
            }
        }
    
        // Next slide
        function nextSlide() {
            showSlide(currentSlide + 1);
        }
    
        // Previous slide
        function prevSlide() {
            showSlide(currentSlide - 1);
        }
    
        // Auto-slide
        function startAutoSlide(interval = 5000) {
            clearInterval(slideInterval); // Clear existing interval
            slideInterval = setInterval(nextSlide, interval);
        }
    
        function pauseAutoSlide() {
            clearInterval(slideInterval);
        }
    
        // Event listeners
        nextBtn?.addEventListener('click', () => {
            nextSlide();
            pauseAutoSlide();
            startAutoSlide(); // Reset timer on manual navigation
        });
    
        prevBtn?.addEventListener('click', () => {
            prevSlide();
            pauseAutoSlide();
            startAutoSlide();
        });
    
        // Dot navigation
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                showSlide(index);
                pauseAutoSlide();
                startAutoSlide();
            });
        });
    
        // Initialize
        initSlider();
    });
    
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
        });
    });
    
    // Auto-advance slides
    setInterval(nextSlide, 5000);
    
    // Initialize first slide
    showSlide(0);
});